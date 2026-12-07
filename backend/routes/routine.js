const { withTransaction } = require('../db/connection');
const { generateOpaqueToken, readJsonBody, sendJson } = require('../security');
const { requireAuth } = require('../middleware/auth');
const { compareIngredients } = require('../services/catalogService');

async function loadUserRoutines(db, userId) {
  const fetchPeriod = async (period) => {
    const routine = await db.prepare('SELECT * FROM routines WHERE user_id = ? AND period = ?').get(userId, period);
    if (!routine) return [];
    const rows = await db.prepare(`
      SELECT ri.*, p.name AS product_name, p.image_url, p.price_cents, p.routine_step, p.how_to_use,
             b.name AS brand_name, c.name AS category_name
      FROM routine_items ri
      JOIN products p ON p.id = ri.product_id
      JOIN brands b ON b.id = p.brand_id
      JOIN categories c ON c.id = p.category_id
      WHERE ri.routine_id = ?
      ORDER BY ri.step_order ASC
    `).all(routine.id);

    return rows.map(r => ({
      id: r.id,
      prodId: r.product_id,
      step: r.step_label || r.product_name,
      category: r.routine_step || r.category_name,
      duration: r.duration,
      purpose: r.purpose,
      usageNote: r.usage_note || r.how_to_use,
      productName: r.product_name,
      brandName: r.brand_name,
      image: r.image_url,
      price: Number((r.price_cents / 100).toFixed(2)),
      stepOrder: r.step_order
    }));
  };

  const am = await fetchPeriod('am');
  const pm = await fetchPeriod('pm');

  const analyzePeriod = async (items) => {
    const pids = items.map(i => i.prodId);
    if (pids.length === 0) return { cautions: [] };
    const placeholders = pids.map(() => '?').join(',');
    const ingIds = await db.prepare(`SELECT DISTINCT ingredient_id FROM product_ingredients WHERE product_id IN (${placeholders})`)
      .all(...pids).map(r => r.ingredient_id);
    if (ingIds.length < 2) return { cautions: [] };
    const comp = await compareIngredients(db, ingIds);
    return { cautions: comp.pairResults.filter(p => p.level === 'caution') };
  };

  return {
    am,
    pm,
    compatibility: {
      am: analyzePeriod(am),
      pm: analyzePeriod(pm)
    }
  };
}

async function getTrackingForDate(db, userId, trackDate) {
  const { am, pm } = await loadUserRoutines(db, userId);
  const rows = await db.prepare(`
    SELECT period, product_id, completed, completed_at
    FROM routine_tracking
    WHERE user_id = ? AND track_date = ?
  `).all(userId, trackDate);

  const map = new Map(rows.map(r => [`${r.period}:${r.product_id}`, r]));
  const amTracked = am.map(item => {
    const t = map.get(`am:${item.prodId}`);
    return { ...item, completed: Boolean(t && t.completed), completedAt: t ? t.completed_at : null };
  });
  const pmTracked = pm.map(item => {
    const t = map.get(`pm:${item.prodId}`);
    return { ...item, completed: Boolean(t && t.completed), completedAt: t ? t.completed_at : null };
  });

  const history = await db.prepare(`
    SELECT track_date,
           SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) AS completed_steps,
           COUNT(*) AS total_logged
    FROM routine_tracking
    WHERE user_id = ?
    GROUP BY track_date
    ORDER BY track_date DESC
    LIMIT 14
  `).all(userId);

  return { date: trackDate, am: amTracked, pm: pmTracked, history };
}

async function handleRoutineRoutes(req, res, pathname, urlObj, db) {
  if (!pathname.startsWith('/api/routines') && !pathname.startsWith('/api/routine-tracking')) {
    return false;
  }
  if (!requireAuth(req, res)) return true;

  // GET /api/routines
  if (req.method === 'GET' && pathname === '/api/routines') {
    return sendJson(res, 200, await loadUserRoutines(db, req.user.id));
  }

  // PUT /api/routines/:period (replace/reorder list)
  if (req.method === 'PUT' && /^\/api\/routines\/(am|pm)$/.test(pathname)) {
    const period = pathname.endsWith('/am') ? 'am' : 'pm';
    const body = await readJsonBody(req);
    const items = Array.isArray(body.items) ? body.items : [];
    const now = new Date().toISOString();

    await withTransaction(db, async (tx) => {
      let routine = await tx.prepare('SELECT id FROM routines WHERE user_id = ? AND period = ?').get(req.user.id, period);
      if (!routine) {
        const rid = 'rtn-' + generateOpaqueToken(8);
        await tx.prepare('INSERT INTO routines (id, user_id, period, title, updated_at) VALUES (?, ?, ?, ?, ?)')
          .run(rid, req.user.id, period, period === 'am' ? 'Morning Routine' : 'Evening Routine', now);
        routine = { id: rid };
      } else {
        await tx.prepare('UPDATE routines SET updated_at = ? WHERE id = ?').run(now, routine.id);
      }

      await tx.prepare('DELETE FROM routine_items WHERE routine_id = ?').run(routine.id);

      const insertItem = tx.prepare(`
        INSERT INTO routine_items (id, routine_id, product_id, step_order, step_label, duration, purpose, usage_note)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      let order = 1;
      for (const item of items) {
        const pid = item.prodId || item.productId;
        const prod = await tx.prepare('SELECT id, name, subtitle, how_to_use, routine_step FROM products WHERE id = ?').get(pid);
        if (!prod) continue;
        await insertItem.run(
          'rit-' + generateOpaqueToken(8),
          routine.id,
          prod.id,
          order++,
          String(item.step || prod.routine_step || prod.name),
          String(item.duration || '45s'),
          String(item.purpose || prod.subtitle || ''),
          String(item.usageNote || prod.how_to_use || '')
        );
      }
    });

    return sendJson(res, 200, {
      message: `${period.toUpperCase()} routine saved.`,
      ...await loadUserRoutines(db, req.user.id)
    });
  }

  // POST /api/routines/:period/items
  if (req.method === 'POST' && /^\/api\/routines\/(am|pm)\/items$/.test(pathname)) {
    const period = pathname.includes('/am/') ? 'am' : 'pm';
    const body = await readJsonBody(req);
    const prodId = String(body.productId || body.prodId || '');
    const prod = await db.prepare('SELECT * FROM products WHERE id = ?').get(prodId);
    if (!prod) return sendJson(res, 404, { error: 'Product not found.' });

    const now = new Date().toISOString();
    await withTransaction(db, async (tx) => {
      let routine = await tx.prepare('SELECT id FROM routines WHERE user_id = ? AND period = ?').get(req.user.id, period);
      if (!routine) {
        const rid = 'rtn-' + generateOpaqueToken(8);
        await tx.prepare('INSERT INTO routines (id, user_id, period, title, updated_at) VALUES (?, ?, ?, ?, ?)')
          .run(rid, req.user.id, period, period === 'am' ? 'Morning Routine' : 'Evening Routine', now);
        routine = { id: rid };
      }
      const exists = await tx.prepare('SELECT id FROM routine_items WHERE routine_id = ? AND product_id = ?').get(routine.id, prod.id);
      if (exists) return;

      const maxOrder = (await tx.prepare('SELECT COALESCE(MAX(step_order), 0) AS mx FROM routine_items WHERE routine_id = ?').get(routine.id)).mx;
      await tx.prepare(`
        INSERT INTO routine_items (id, routine_id, product_id, step_order, step_label, duration, purpose, usage_note)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        'rit-' + generateOpaqueToken(8),
        routine.id,
        prod.id,
        maxOrder + 1,
        prod.routine_step || prod.name,
        '45s',
        prod.subtitle || prod.description,
        prod.how_to_use
      );
      await tx.prepare('UPDATE routines SET updated_at = ? WHERE id = ?').run(now, routine.id);
    });

    return sendJson(res, 200, {
      message: `Added ${prod.name} to ${period.toUpperCase()} routine.`,
      ...await loadUserRoutines(db, req.user.id)
    });
  }

  // DELETE /api/routines/:period/items/:productId
  if (req.method === 'DELETE' && /^\/api\/routines\/(am|pm)\/items\/[^/]+$/.test(pathname)) {
    const parts = pathname.split('/');
    const period = parts[3];
    const prodId = decodeURIComponent(parts[5]);
    const routine = await db.prepare('SELECT id FROM routines WHERE user_id = ? AND period = ?').get(req.user.id, period);
    if (routine) {
      await db.prepare('DELETE FROM routine_items WHERE routine_id = ? AND product_id = ?').run(routine.id, prodId);
    }
    return sendJson(res, 200, {
      message: 'Step removed.',
      ...await loadUserRoutines(db, req.user.id)
    });
  }

  // GET /api/routine-tracking?date=YYYY-MM-DD
  if (req.method === 'GET' && pathname === '/api/routine-tracking') {
    const trackDate = (urlObj.searchParams.get('date') || new Date().toISOString().slice(0, 10)).slice(0, 10);
    return sendJson(res, 200, await getTrackingForDate(db, req.user.id, trackDate));
  }

  // PUT /api/routine-tracking
  if (req.method === 'PUT' && pathname === '/api/routine-tracking') {
    const body = await readJsonBody(req);
    const trackDate = String(body.date || new Date().toISOString().slice(0, 10)).slice(0, 10);

    if (body.resetAll) {
      await db.prepare('DELETE FROM routine_tracking WHERE user_id = ? AND track_date = ?').run(req.user.id, trackDate);
      return sendJson(res, 200, await getTrackingForDate(db, req.user.id, trackDate));
    }

    const period = body.period === 'pm' ? 'pm' : 'am';
    const prodId = String(body.productId || body.prodId || '');
    const completed = body.completed ? 1 : 0;
    const completedAt = completed ? new Date().toISOString() : null;

    if (!prodId) return sendJson(res, 400, { error: 'productId is required.' });

    await db.prepare(`
      INSERT INTO routine_tracking (id, user_id, track_date, period, product_id, completed, completed_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, track_date, period, product_id) DO UPDATE SET
        completed = excluded.completed,
        completed_at = excluded.completed_at
    `).run('trk-' + generateOpaqueToken(8), req.user.id, trackDate, period, prodId, completed, completedAt);

    return sendJson(res, 200, await getTrackingForDate(db, req.user.id, trackDate));
  }

  return false;
}

module.exports = { handleRoutineRoutes, loadUserRoutines };
