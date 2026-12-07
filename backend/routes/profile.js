const { withTransaction } = require('../db/connection');
const { readJsonBody, sendJson, sanitizeUserRow } = require('../security');
const { requireAuth } = require('../middleware/auth');
const { recommendProducts } = require('../services/catalogService');

const QUIZ_CONCERN_MAP = {
  'target-acne': 'Acne & Breakouts',
  'target-dryness': 'Dryness & Dehydration',
  'target-spots': 'Pigmentation & Dark Spots',
  'target-glow': 'Dullness & Lack of Glow',
  'target-redness': 'Sensitive & Reactive Skin',
  'target-aging': 'Fine Lines & Firmness'
};

function computeSkinDiagnosis(answers = {}) {
  const votes = { Dry: 0, Oily: 0, Sensitive: 0, Combination: 0, Normal: 0 };
  if (answers.feelAfterCleansing === 'tight') votes.Dry += 2;
  if (answers.feelAfterCleansing === 'comfortable') votes.Normal += 2;
  if (answers.feelAfterCleansing === 'tzone') votes.Combination += 2;
  if (answers.feelAfterCleansing === 'oilyslick') votes.Oily += 2;
  if (answers.feelAfterCleansing === 'stinging') votes.Sensitive += 3;

  if (answers.middayShine === 'drymatte') votes.Dry += 2;
  if (answers.middayShine === 'tzoneonly') votes.Combination += 2;
  if (answers.middayShine === 'oilover') votes.Oily += 2;
  if (answers.middayShine === 'flushing') votes.Sensitive += 2;

  if (answers.poreTexture === 'invisible') votes.Dry += 1;
  if (answers.poreTexture === 'mediumt') votes.Combination += 1;
  if (answers.poreTexture === 'enlarged') votes.Oily += 1;
  if (answers.poreTexture === 'sensitivepores') votes.Sensitive += 1;

  if (answers.reactivity === 'reactive') votes.Sensitive += 3;
  if (answers.reactivity === 'weatherdry') votes.Dry += 1;
  if (answers.reactivity === 'breakout') votes.Oily += 1;
  if (answers.reactivity === 'resilient') votes.Normal += 1;

  const sorted = Object.entries(votes).sort((a, b) => b[1] - a[1]);
  const winner = sorted[0][0];
  const typeLabels = { Dry: 'Dry Skin', Oily: 'Oily Skin', Sensitive: 'Sensitive Skin', Combination: 'Combination', Normal: 'Normal Skin' };
  const scores = { Dry: 74, Oily: 84, Sensitive: 66, Combination: 82, Normal: 90 };

  const selectedIds = Array.isArray(answers.selectedConcerns) ? answers.selectedConcerns : [];
  const concerns = selectedIds.map(id => QUIZ_CONCERN_MAP[id] || id).filter(Boolean);

  return {
    skinType: typeLabels[winner] || 'Combination',
    barrierScore: scores[winner] || 82,
    concerns: concerns.length ? concerns : ['Dryness & Dehydration']
  };
}

async function loadFullUser(db, userId) {
  const userRow = await db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  const profileRow = await db.prepare('SELECT * FROM user_profiles WHERE user_id = ?').get(userId);
  const skinRow = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(userId);
  return sanitizeUserRow(userRow, profileRow, skinRow);
}

async function handleProfileRoutes(req, res, pathname, db) {
  // GET /api/profile
  if (req.method === 'GET' && pathname === '/api/profile') {
    if (!requireAuth(req, res)) return true;
    return sendJson(res, 200, { profile: await loadFullUser(db, req.user.id) });
  }

  // PUT /api/profile
  if (req.method === 'PUT' && pathname === '/api/profile') {
    if (!requireAuth(req, res)) return true;
    const body = await readJsonBody(req);
    const name = body.name !== undefined ? String(body.name).trim() : req.user.name;
    const shippingAddress = body.shippingAddress !== undefined ? String(body.shippingAddress).trim() : req.user.shippingAddress;
    const phone = body.phone !== undefined ? String(body.phone).trim() : req.user.phone;
    const newsletterOptIn = body.newsletterOptIn !== undefined ? (body.newsletterOptIn ? 1 : 0) : (req.user.newsletterOptIn ? 1 : 0);

    if (name.length < 2) {
      return sendJson(res, 400, { error: 'Name must be at least 2 characters.' });
    }

    const now = new Date().toISOString();
    await withTransaction(db, async (tx) => {
      await tx.prepare('UPDATE users SET name = ?, updated_at = ? WHERE id = ?').run(name, now, req.user.id);
      await tx.prepare(`
        INSERT INTO user_profiles (user_id, shipping_address, phone, newsletter_opt_in, updated_at)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET
          shipping_address = excluded.shipping_address,
          phone = excluded.phone,
          newsletter_opt_in = excluded.newsletter_opt_in,
          updated_at = excluded.updated_at
      `).run(req.user.id, shippingAddress, phone, newsletterOptIn, now);
    });

    return sendJson(res, 200, {
      message: 'Profile updated successfully.',
      profile: await loadFullUser(db, req.user.id)
    });
  }

  // GET /api/skin-preferences
  if (req.method === 'GET' && pathname === '/api/skin-preferences') {
    if (!requireAuth(req, res)) return true;
    const row = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(req.user.id);
    return sendJson(res, 200, {
      skinPreferences: row ? {
        skinType: row.skin_type,
        barrierScore: row.barrier_score,
        concerns: JSON.parse(row.concerns_json || '[]'),
        ingredientPreferences: JSON.parse(row.ingredient_prefs_json || '[]'),
        avoidIngredients: JSON.parse(row.avoid_ingredients_json || '[]'),
        quizAnswers: row.quiz_answers_json ? JSON.parse(row.quiz_answers_json) : null,
        quizCompletedAt: row.quiz_completed_at
      } : null
    });
  }

  // PUT /api/skin-preferences
  if (req.method === 'PUT' && pathname === '/api/skin-preferences') {
    if (!requireAuth(req, res)) return true;
    const body = await readJsonBody(req);
    const existing = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(req.user.id);

    const skinType = body.skinType ? String(body.skinType).trim() : (existing ? existing.skin_type : 'Combination');
    const barrierScore = body.barrierScore !== undefined ? Math.min(100, Math.max(0, parseInt(body.barrierScore, 10) || 80)) : (existing ? existing.barrier_score : 80);
    const concerns = Array.isArray(body.concerns) ? body.concerns : JSON.parse((existing && existing.concerns_json) || '[]');
    const ingredientPreferences = Array.isArray(body.ingredientPreferences) ? body.ingredientPreferences : JSON.parse((existing && existing.ingredient_prefs_json) || '[]');
    const avoidIngredients = Array.isArray(body.avoidIngredients) ? body.avoidIngredients : JSON.parse((existing && existing.avoid_ingredients_json) || '[]');
    const now = new Date().toISOString();

    await db.prepare(`
      INSERT INTO skin_preferences (user_id, skin_type, barrier_score, concerns_json, ingredient_prefs_json, avoid_ingredients_json, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET
        skin_type = excluded.skin_type,
        barrier_score = excluded.barrier_score,
        concerns_json = excluded.concerns_json,
        ingredient_prefs_json = excluded.ingredient_prefs_json,
        avoid_ingredients_json = excluded.avoid_ingredients_json,
        updated_at = excluded.updated_at
    `).run(
      req.user.id,
      skinType,
      barrierScore,
      JSON.stringify(concerns),
      JSON.stringify(ingredientPreferences),
      JSON.stringify(avoidIngredients),
      now
    );

    const recs = await recommendProducts(db, { skinType, concerns, ingredientPreferences, avoidIngredients });
    return sendJson(res, 200, {
      message: 'Skin preferences saved.',
      profile: await loadFullUser(db, req.user.id),
      recommendations: recs.recommendations
    });
  }

  // POST /api/quiz/submit
  if (req.method === 'POST' && pathname === '/api/quiz/submit') {
    const body = await readJsonBody(req);
    const diagnosis = computeSkinDiagnosis(body);
    const now = new Date().toISOString();

    if (req.user) {
      await db.prepare(`
        INSERT INTO skin_preferences (user_id, skin_type, barrier_score, concerns_json, quiz_answers_json, quiz_completed_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET
          skin_type = excluded.skin_type,
          barrier_score = excluded.barrier_score,
          concerns_json = excluded.concerns_json,
          quiz_answers_json = excluded.quiz_answers_json,
          quiz_completed_at = excluded.quiz_completed_at,
          updated_at = excluded.updated_at
      `).run(
        req.user.id,
        diagnosis.skinType,
        diagnosis.barrierScore,
        JSON.stringify(diagnosis.concerns),
        JSON.stringify(body),
        now,
        now
      );
    }

    const userPrefs = req.user || {};
    const recs = await recommendProducts(db, {
      skinType: diagnosis.skinType,
      concerns: diagnosis.concerns,
      ingredientPreferences: userPrefs.ingredientPreferences || [],
      avoidIngredients: userPrefs.avoidIngredients || []
    });

    return sendJson(res, 200, {
      savedToAccount: Boolean(req.user),
      diagnosis: { ...diagnosis, completedAt: now },
      recommendations: recs.recommendations
    });
  }

  return false;
}

module.exports = { handleProfileRoutes };
