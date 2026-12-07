const fs = require('fs');
const path = require('path');
const config = require('../config');
const { withTransaction } = require('../db/connection');
const { generateOpaqueToken, hashPassword, verifyPassword, readJsonBody, sendJson, slugify, sanitizeUserRow } = require('../security');
const { requireAdmin } = require('../middleware/auth');
const { mapProductRow, recommendProducts } = require('../services/catalogService');
const { recalculateProductRating } = require('./commerce');

const ALLOWED_ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const ALLOWED_PRODUCT_STATUSES = ['active', 'draft', 'archived', 'out_of_stock'];

async function handleAdminRoutes(req, res, pathname, urlObj, db) {
  if (!pathname.startsWith('/api/admin')) return false;
  if (!requireAdmin(req, res)) return true;

  // GET /api/admin/overview
  if (req.method === 'GET' && pathname === '/api/admin/overview') {
    const totalProducts = Number(((await db.prepare('SELECT COUNT(*) AS c FROM products').get())).c);
    const totalUsers = Number(((await db.prepare("SELECT COUNT(*) AS c FROM users WHERE role = 'customer'").get())).c);
    const totalOrders = Number(((await db.prepare('SELECT COUNT(*) AS c FROM orders').get())).c);
    const pendingOrders = Number(((await db.prepare("SELECT COUNT(*) AS c FROM orders WHERE status IN ('Pending', 'Confirmed', 'Processing')").get())).c);
    const revenueCents = Number(((await db.prepare("SELECT COALESCE(SUM(total_cents), 0) AS s FROM orders WHERE status != 'Cancelled'").get())).s);
    const pendingReviews = Number(((await db.prepare("SELECT COUNT(*) AS c FROM reviews WHERE status = 'pending'").get())).c);

    const lowStockProducts = ((await db.prepare(`
      SELECT p.id, p.name, p.stock_qty, p.low_stock_threshold, p.status, b.name AS brand_name
      FROM products p
      JOIN brands b ON b.id = p.brand_id
      WHERE p.stock_qty <= p.low_stock_threshold
      ORDER BY p.stock_qty ASC
      LIMIT 15
    `).all())).map(r => ({
      id: r.id,
      name: r.name,
      brandName: r.brand_name,
      stock: r.stock_qty,
      lowStockThreshold: r.low_stock_threshold,
      status: r.status
    }));

    const recentOrders = ((await db.prepare(`
      SELECT o.*, COUNT(oi.id) AS items_count
      FROM orders o
      LEFT JOIN order_items oi ON oi.order_id = o.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT 8
    `).all())).map(o => ({
      id: o.id,
      orderNumber: o.order_number,
      customerName: o.customer_name,
      customerEmail: o.customer_email,
      total: Number((o.total_cents / 100).toFixed(2)),
      status: o.status,
      itemsCount: Number(o.items_count || 0),
      createdAt: o.created_at
    }));

    // Sales overview chart (last 7 days from actual orders)
    const salesChart = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setUTCDate(d.getUTCDate() - i);
      const dayIso = d.toISOString().slice(0, 10);
      const row = await db.prepare(`
        SELECT COUNT(*) AS orders_count, COALESCE(SUM(total_cents), 0) AS rev_cents
        FROM orders
        WHERE substr(created_at, 1, 10) = ? AND status != 'Cancelled'
      `).get(dayIso);
      salesChart.push({
        date: dayIso,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
        orders: Number(row.orders_count || 0),
        revenue: Number((Number(row.rev_cents || 0) / 100).toFixed(2))
      });
    }

    // Best-selling products from actual order_items (falls back to top catalog bestsellers if 0 orders)
    let bestSellingProducts = ((await db.prepare(`
      SELECT oi.product_id AS id, oi.product_name AS name, oi.brand_name AS brand_name,
             SUM(oi.quantity) AS units_sold, SUM(oi.line_total_cents) AS revenue_cents
      FROM order_items oi
      JOIN orders o ON o.id = oi.order_id
      WHERE o.status != 'Cancelled'
      GROUP BY oi.product_id, oi.product_name, oi.brand_name
      ORDER BY units_sold DESC, revenue_cents DESC
      LIMIT 6
    `).all())).map(r => ({
      id: r.id,
      name: r.name,
      brandName: r.brand_name,
      unitsSold: Number(r.units_sold || 0),
      revenue: Number((Number(r.revenue_cents || 0) / 100).toFixed(2))
    }));

    if (bestSellingProducts.length === 0) {
      bestSellingProducts = ((await db.prepare(`
        SELECT p.id, p.name, b.name AS brand_name, p.price_cents, p.rating_avg
        FROM products p
        JOIN brands b ON b.id = p.brand_id
        WHERE p.status = 'active'
        ORDER BY p.is_bestseller DESC, p.reviews_count DESC, p.rating_avg DESC
        LIMIT 6
      `).all())).map(r => ({
        id: r.id,
        name: r.name,
        brandName: r.brand_name,
        unitsSold: 0,
        revenue: 0,
        price: Number((r.price_cents / 100).toFixed(2)),
        rating: Number(r.rating_avg || 0)
      }));
    }

    const recentCustomers = ((await db.prepare(`
      SELECT id, name, email, is_active, created_at
      FROM users
      WHERE role = 'customer'
      ORDER BY created_at DESC
      LIMIT 6
    `).all())).map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      isActive: Boolean(u.is_active),
      createdAt: u.created_at
    }));

    return sendJson(res, 200, {
      metrics: {
        totalProducts: Number(totalProducts),
        totalUsers: Number(totalUsers),
        totalOrders: Number(totalOrders),
        pendingOrders: Number(pendingOrders),
        totalRevenue: Number((Number(revenueCents) / 100).toFixed(2)),
        lowStockCount: lowStockProducts.length,
        pendingReviews: Number(pendingReviews)
      },
      salesChart,
      bestSellingProducts,
      lowStockProducts,
      recentOrders,
      recentCustomers
    });
  }

  // POST /api/admin/uploads (Base64 PNG/JPG/WEBP product image upload)
  if (req.method === 'POST' && pathname === '/api/admin/uploads') {
    const body = await readJsonBody(req, 3 * 1024 * 1024);
    const dataUrl = String(body.dataUrl || '');
    const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      return sendJson(res, 400, { error: 'Invalid image format. Upload PNG, JPG, or WEBP base64 image.' });
    }
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const buf = Buffer.from(match[2], 'base64');
    if (buf.length > 2 * 1024 * 1024) {
      return sendJson(res, 400, { error: 'Image size must be 2MB or less.' });
    }
    const assetId = 'ast-' + generateOpaqueToken(8);
    const filename = `prod-${Date.now()}.${ext}`;
    const mimeType = `image/${ext === 'jpg' ? 'jpeg' : ext}`;
    await db.prepare(`
      INSERT INTO uploaded_assets (id, filename, mime_type, data_base64, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(assetId, filename, mimeType, match[2], new Date().toISOString());
    return sendJson(res, 201, { url: `/api/assets/${assetId}` });
  }

  // PRODUCTS ADMIN CRUD
  if (req.method === 'GET' && pathname === '/api/admin/products') {
    const q = (urlObj.searchParams.get('q') || '').trim().toLowerCase();
    const rows = ((await db.prepare(`
      SELECT p.*, b.name AS brand_name, c.name AS category_name
      FROM products p
      JOIN brands b ON b.id = p.brand_id
      JOIN categories c ON c.id = p.category_id
      ORDER BY p.created_at DESC
    `).all())).map(mapProductRow);

    const items = q
      ? rows.filter(r => r.name.toLowerCase().includes(q) || r.brandName.toLowerCase().includes(q) || r.category.toLowerCase().includes(q))
      : rows;
    return sendJson(res, 200, { products: items });
  }

  if (req.method === 'POST' && pathname === '/api/admin/products') {
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim();
    const brandId = String(body.brandId || '');
    const categoryId = String(body.categoryId || '');
    const price = Number(body.price);
    const stockQty = Math.max(0, parseInt(body.stock, 10) || 0);

    if (name.length < 2) return sendJson(res, 400, { error: 'Product name is required.' });
    if (!Number.isFinite(price) || price <= 0) return sendJson(res, 400, { error: 'Valid price greater than 0 is required.' });
    const brand = await db.prepare('SELECT id FROM brands WHERE id = ?').get(brandId);
    const cat = await db.prepare('SELECT id, name FROM categories WHERE id = ?').get(categoryId);
    if (!brand) return sendJson(res, 400, { error: 'Valid brandId is required.' });
    if (!cat) return sendJson(res, 400, { error: 'Valid categoryId is required.' });

    const syncProductRelations = async (pid, stList, cList, actList, pName) => {
      await db.prepare('DELETE FROM product_suitability WHERE product_id = ?').run(pid);
      const insSuit = db.prepare('INSERT OR IGNORE INTO product_suitability (product_id, suitability_type, value) VALUES (?, ?, ?)');
      for (const st of stList) await insSuit.run(pid, 'skin_type', st);
      for (const c of cList) await insSuit.run(pid, 'concern', c);

      await db.prepare('DELETE FROM product_ingredients WHERE product_id = ?').run(pid);
      const insIng = db.prepare("INSERT OR IGNORE INTO product_ingredients (product_id, ingredient_id, role) VALUES (?, ?, 'active')");
      const catalogIngs = await db.prepare('SELECT id, aliases_json FROM ingredients').all();
      const hay = [...actList, pName].join(' ').toLowerCase();
      for (const ing of catalogIngs) {
        const aliases = JSON.parse(ing.aliases_json || '[]');
        if (aliases.some(a => hay.includes(String(a).toLowerCase()))) await insIng.run(pid, ing.id);
      }
    };

    const id = 'prod-' + slugify(name).slice(0, 28) + '-' + generateOpaqueToken(3);
    const now = new Date().toISOString();
    const priceCents = Math.round(price * 100);
    const origCents = body.originalPrice ? Math.round(Number(body.originalPrice) * 100) : null;
    const discountPct = Math.min(95, Math.max(0, parseInt(body.discountPercent, 10) || 0));
    const status = ALLOWED_PRODUCT_STATUSES.includes(body.status) ? body.status : (stockQty === 0 ? 'out_of_stock' : 'active');
    const imageUrl = String(body.image || 'assets/images/products/cosrx-snail-mucin.jpg').trim();
    const skinTypes = Array.isArray(body.skinTypes) ? body.skinTypes : ['All Skin Types'];
    const concerns = Array.isArray(body.concerns) ? body.concerns : ['Dryness & Dehydration'];
    const collections = Array.isArray(body.collections)
      ? body.collections.map(c => String(c).trim()).filter(Boolean)
      : (body.collection ? [String(body.collection).trim()].filter(Boolean) : []);
    const isBestseller = body.isBestseller ? 1 : 0;
    const isNewArrival = body.isNewArrival === undefined ? 1 : (body.isNewArrival ? 1 : 0);
    const actives = Array.isArray(body.actives) ? body.actives : [];
    const benefits = Array.isArray(body.benefits) ? body.benefits : [];

    await withTransaction(db, async (tx) => {
      await tx.prepare(`
        INSERT INTO products (
          id, slug, name, subtitle, brand_id, category_id, collection_tags_json,
          description, benefits_json, how_to_use, routine_step, image_url, gallery_json,
          sizes_json, actives_json, full_ingredients_json, skin_types_json, concerns_json,
          price_cents, discount_price_cents, original_price_cents, discount_percent,
          stock_qty, low_stock_threshold, status, is_bestseller, is_new_arrival,
          rating_avg, reviews_count, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 4.8, 0, ?, ?)
      `).run(
        id,
        slugify(id),
        name,
        String(body.subtitle || ''),
        brandId,
        categoryId,
        JSON.stringify(collections),
        String(body.description || ''),
        JSON.stringify(benefits),
        String(body.howToUse || 'Apply evenly as directed.'),
        String(body.routineStep || cat.name),
        imageUrl,
        JSON.stringify(Array.isArray(body.gallery) && body.gallery.length ? body.gallery : [imageUrl]),
        JSON.stringify(Array.isArray(body.sizes) && body.sizes.length ? body.sizes : ['Standard']),
        JSON.stringify(actives),
        JSON.stringify(Array.isArray(body.fullIngredients) ? body.fullIngredients : actives),
        JSON.stringify(skinTypes),
        JSON.stringify(concerns),
        priceCents,
        discountPct > 0 ? priceCents : null,
        origCents,
        discountPct,
        stockQty,
        Math.max(1, parseInt(body.lowStockThreshold, 10) || 8),
        status,
        isBestseller,
        isNewArrival,
        now,
        now
      );
      syncProductRelations(id, skinTypes, concerns, actives, name);
    });

    const created = await db.prepare(`
      SELECT p.*, b.name AS brand_name, c.name AS category_name
      FROM products p JOIN brands b ON b.id = p.brand_id JOIN categories c ON c.id = p.category_id
      WHERE p.id = ?
    `).get(id);
    return sendJson(res, 201, { message: 'Product created.', product: mapProductRow(created) });
  }

  if (req.method === 'PUT' && /^\/api\/admin\/products\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/products/'.length));
    const existing = await db.prepare('SELECT * FROM products WHERE id = ?').get(id);
    if (!existing) return sendJson(res, 404, { error: 'Product not found.' });

    const body = await readJsonBody(req);
    const name = body.name !== undefined ? String(body.name).trim() : existing.name;
    const brandId = body.brandId !== undefined ? String(body.brandId) : existing.brand_id;
    const categoryId = body.categoryId !== undefined ? String(body.categoryId) : existing.category_id;
    const priceCents = body.price !== undefined ? Math.max(1, Math.round(Number(body.price) * 100)) : existing.price_cents;
    const origCents = body.originalPrice !== undefined
      ? (body.originalPrice ? Math.round(Number(body.originalPrice) * 100) : null)
      : existing.original_price_cents;
    const discountPct = body.discountPercent !== undefined
      ? Math.min(95, Math.max(0, parseInt(body.discountPercent, 10) || 0))
      : existing.discount_percent;
    const stockQty = body.stock !== undefined ? Math.max(0, parseInt(body.stock, 10) || 0) : existing.stock_qty;
    const status = body.status !== undefined && ALLOWED_PRODUCT_STATUSES.includes(body.status) ? body.status : existing.status;
    const collectionsJson = body.collections !== undefined
      ? JSON.stringify(Array.isArray(body.collections) ? body.collections.map(c => String(c).trim()).filter(Boolean) : [])
      : (body.collection !== undefined ? JSON.stringify(body.collection ? [String(body.collection).trim()] : []) : existing.collection_tags_json);
    const skinTypesJson = body.skinTypes !== undefined && Array.isArray(body.skinTypes)
      ? JSON.stringify(body.skinTypes)
      : existing.skin_types_json;
    const concernsJson = body.concerns !== undefined && Array.isArray(body.concerns)
      ? JSON.stringify(body.concerns)
      : existing.concerns_json;
    const isBestseller = body.isBestseller !== undefined ? (body.isBestseller ? 1 : 0) : existing.is_bestseller;
    const isNewArrival = body.isNewArrival !== undefined ? (body.isNewArrival ? 1 : 0) : existing.is_new_arrival;

    await db.prepare(`
      UPDATE products SET
        name = ?, subtitle = ?, brand_id = ?, category_id = ?, collection_tags_json = ?,
        description = ?, how_to_use = ?, image_url = ?, gallery_json = ?,
        skin_types_json = ?, concerns_json = ?,
        price_cents = ?, discount_price_cents = ?, original_price_cents = ?, discount_percent = ?,
        stock_qty = ?, status = ?, is_bestseller = ?, is_new_arrival = ?, updated_at = ?
      WHERE id = ?
    `).run(
      name,
      body.subtitle !== undefined ? String(body.subtitle) : existing.subtitle,
      brandId,
      categoryId,
      collectionsJson,
      body.description !== undefined ? String(body.description) : existing.description,
      body.howToUse !== undefined ? String(body.howToUse) : existing.how_to_use,
      body.image !== undefined ? String(body.image) : existing.image_url,
      body.image !== undefined ? JSON.stringify([body.image]) : existing.gallery_json,
      skinTypesJson,
      concernsJson,
      priceCents,
      discountPct > 0 ? priceCents : null,
      origCents,
      discountPct,
      stockQty,
      status,
      isBestseller,
      isNewArrival,
      new Date().toISOString(),
      id
    );

    const updated = await db.prepare(`
      SELECT p.*, b.name AS brand_name, c.name AS category_name
      FROM products p JOIN brands b ON b.id = p.brand_id JOIN categories c ON c.id = p.category_id
      WHERE p.id = ?
    `).get(id);
    return sendJson(res, 200, { message: 'Product updated.', product: mapProductRow(updated) });
  }

  if (req.method === 'DELETE' && /^\/api\/admin\/products\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/products/'.length));
    const existing = await db.prepare('SELECT id FROM products WHERE id = ?').get(id);
    if (!existing) return sendJson(res, 404, { error: 'Product not found.' });
    await db.prepare('DELETE FROM products WHERE id = ?').run(id);
    return sendJson(res, 200, { message: 'Product deleted.' });
  }

  // INVENTORY
  if (req.method === 'GET' && pathname === '/api/admin/inventory') {
    const items = ((await db.prepare(`
      SELECT p.id, p.name, p.stock_qty, p.low_stock_threshold, p.status, p.price_cents, b.name AS brand_name, c.name AS category_name
      FROM products p JOIN brands b ON b.id = p.brand_id JOIN categories c ON c.id = p.category_id
      ORDER BY p.stock_qty ASC, p.name ASC
    `).all())).map(r => ({
      id: r.id,
      name: r.name,
      brandName: r.brand_name,
      category: r.category_name,
      stock: r.stock_qty,
      lowStockThreshold: r.low_stock_threshold,
      status: r.status,
      price: Number((r.price_cents / 100).toFixed(2))
    }));
    return sendJson(res, 200, { inventory: items });
  }

  if (req.method === 'PATCH' && /^\/api\/admin\/inventory\/[^/]+$/.test(pathname)) {
    const productId = decodeURIComponent(pathname.slice('/api/admin/inventory/'.length));
    const existing = await db.prepare('SELECT * FROM products WHERE id = ?').get(productId);
    if (!existing) return sendJson(res, 404, { error: 'Product not found.' });

    const body = await readJsonBody(req);
    const newStock = body.stock !== undefined ? Math.max(0, parseInt(body.stock, 10) || 0) : existing.stock_qty;
    const threshold = body.lowStockThreshold !== undefined ? Math.max(0, parseInt(body.lowStockThreshold, 10) || 0) : existing.low_stock_threshold;
    let nextStatus = body.status && ALLOWED_PRODUCT_STATUSES.includes(body.status) ? body.status : existing.status;
    if (body.status === undefined) {
      if (newStock === 0) nextStatus = 'out_of_stock';
      else if (existing.status === 'out_of_stock' && newStock > 0) nextStatus = 'active';
    }

    const now = new Date().toISOString();
    await withTransaction(db, async (tx) => {
      await tx.prepare('UPDATE products SET stock_qty = ?, low_stock_threshold = ?, status = ?, updated_at = ? WHERE id = ?')
        .run(newStock, threshold, nextStatus, now, productId);
      await tx.prepare(`
        INSERT INTO inventory_logs (id, product_id, delta, new_stock, reason, changed_by, created_at)
        VALUES (?, ?, ?, ?, 'admin_adjustment', ?, ?)
      `).run('inv-' + generateOpaqueToken(8), productId, newStock - existing.stock_qty, newStock, req.adminUser.id, now);
    });
    return sendJson(res, 200, { message: 'Inventory updated.', stock: newStock, lowStockThreshold: threshold, status: nextStatus });
  }

  if (req.method === 'GET' && pathname === '/api/admin/inventory/logs') {
    const logs = await db.prepare(`
      SELECT l.*, p.name AS product_name, u.name AS admin_name
      FROM inventory_logs l
      LEFT JOIN products p ON p.id = l.product_id
      LEFT JOIN users u ON u.id = l.changed_by
      ORDER BY l.created_at DESC
      LIMIT 60
    `).all();
    return sendJson(res, 200, { logs });
  }

  // CATEGORIES & BRANDS
  if (req.method === 'GET' && pathname === '/api/admin/categories') {
    const categories = await db.prepare(`
      SELECT c.*, COUNT(p.id) AS product_count
      FROM categories c LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id ORDER BY c.display_order ASC, c.name ASC
    `).all();
    return sendJson(res, 200, { categories });
  }

  if (req.method === 'POST' && pathname === '/api/admin/categories') {
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim();
    if (name.length < 2) return sendJson(res, 400, { error: 'Category name is required.' });
    const slug = slugify(name);
    const dup = await db.prepare('SELECT id FROM categories WHERE name = ? OR slug = ?').get(name, slug);
    if (dup) return sendJson(res, 409, { error: 'Category already exists.' });
    const id = 'cat-' + slug;
    await db.prepare('INSERT INTO categories (id, name, slug, description, display_order, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, name, slug, String(body.description || ''), parseInt(body.displayOrder, 10) || 20, new Date().toISOString());
    return sendJson(res, 201, { category: await db.prepare('SELECT * FROM categories WHERE id = ?').get(id) });
  }

  if (req.method === 'PUT' && /^\/api\/admin\/categories\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/categories/'.length));
    const body = await readJsonBody(req);
    const existing = await db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
    if (!existing) return sendJson(res, 404, { error: 'Category not found.' });
    const name = body.name ? String(body.name).trim() : existing.name;
    await db.prepare('UPDATE categories SET name = ?, slug = ?, description = ? WHERE id = ?')
      .run(name, slugify(name), body.description !== undefined ? String(body.description) : existing.description, id);
    return sendJson(res, 200, { category: await db.prepare('SELECT * FROM categories WHERE id = ?').get(id) });
  }

  if (req.method === 'DELETE' && /^\/api\/admin\/categories\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/categories/'.length));
    const count = ((await db.prepare('SELECT COUNT(*) AS c FROM products WHERE category_id = ?').get(id))).c;
    if (count > 0) return sendJson(res, 409, { error: `Cannot delete category with ${count} active product(s). Reassign products first.` });
    await db.prepare('DELETE FROM categories WHERE id = ?').run(id);
    return sendJson(res, 200, { message: 'Category deleted.' });
  }

  if (req.method === 'GET' && pathname === '/api/admin/brands') {
    const brands = await db.prepare(`
      SELECT b.*, COUNT(p.id) AS product_count
      FROM brands b LEFT JOIN products p ON p.brand_id = b.id
      GROUP BY b.id ORDER BY b.name ASC
    `).all();
    return sendJson(res, 200, { brands });
  }

  if (req.method === 'POST' && pathname === '/api/admin/brands') {
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim();
    if (name.length < 2) return sendJson(res, 400, { error: 'Brand name is required.' });
    const slug = slugify(name);
    const dup = await db.prepare('SELECT id FROM brands WHERE name = ? OR slug = ?').get(name, slug);
    if (dup) return sendJson(res, 409, { error: 'Brand already exists.' });
    const id = 'brand-' + slug;
    await db.prepare(`
      INSERT INTO brands (id, name, slug, origin, tagline, description, logo_text, hero_image, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, '', ?)
    `).run(id, name, slug, String(body.origin || ''), String(body.tagline || ''), String(body.description || ''), name.toUpperCase(), new Date().toISOString());
    return sendJson(res, 201, { brand: await db.prepare('SELECT * FROM brands WHERE id = ?').get(id) });
  }

  if (req.method === 'PUT' && /^\/api\/admin\/brands\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/brands/'.length));
    const existing = await db.prepare('SELECT * FROM brands WHERE id = ?').get(id);
    if (!existing) return sendJson(res, 404, { error: 'Brand not found.' });
    const body = await readJsonBody(req);
    const name = body.name ? String(body.name).trim() : existing.name;
    await db.prepare('UPDATE brands SET name = ?, slug = ?, origin = ?, tagline = ?, description = ? WHERE id = ?')
      .run(name, slugify(name), body.origin !== undefined ? String(body.origin) : existing.origin, body.tagline !== undefined ? String(body.tagline) : existing.tagline, body.description !== undefined ? String(body.description) : existing.description, id);
    return sendJson(res, 200, { brand: await db.prepare('SELECT * FROM brands WHERE id = ?').get(id) });
  }

  // ORDERS ADMIN
  if (req.method === 'GET' && pathname === '/api/admin/orders') {
    const q = (urlObj.searchParams.get('q') || '').trim().toLowerCase();
    const statusFilter = urlObj.searchParams.get('status') || 'all';
    const paymentStatusFilter = urlObj.searchParams.get('paymentStatus') || 'all';

    const allOrders = await Promise.all(((await db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all())).map(async o => {
      const items = await db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id);
      const latestPayment = await db.prepare(`
        SELECT * FROM payments WHERE order_id = ? ORDER BY created_at DESC LIMIT 1
      `).get(o.id);
      const effectivePaymentStatus = o.payment_status || (latestPayment ? latestPayment.status : (o.status === 'Cancelled' ? 'Refunded' : 'Pending'));
      return {
        id: o.id,
        orderNumber: o.order_number,
        userId: o.user_id,
        customerName: o.customer_name,
        customerEmail: o.customer_email,
        phone: o.phone || '',
        shippingAddress: `${o.shipping_address}, ${o.city_zip}`,
        paymentMethod: (latestPayment && latestPayment.payment_method) || o.payment_method,
        paymentMode: o.payment_mode,
        paymentStatus: effectivePaymentStatus,
        razorpayOrderId: latestPayment ? latestPayment.razorpay_order_id : null,
        razorpayPaymentId: latestPayment ? latestPayment.razorpay_payment_id : null,
        paypalOrderId: latestPayment ? latestPayment.paypal_order_id : null,
        paypalCaptureId: latestPayment ? latestPayment.paypal_capture_id : null,
        paymentCurrency: latestPayment ? latestPayment.currency : 'USD',
        paymentAmountInr: (latestPayment && latestPayment.currency === 'INR') ? Number((latestPayment.amount_cents / 100).toFixed(2)) : null,
        paymentDate: (latestPayment && (latestPayment.verified_at || latestPayment.updated_at || latestPayment.created_at)) || o.created_at,
        total: Number((o.total_cents / 100).toFixed(2)),
        status: o.status,
        trackingNumber: o.tracking_number,
        createdAt: o.created_at,
        itemsCount: items.reduce((s, i) => s + i.quantity, 0),
        items: items.map(i => ({ name: i.product_name, brand: i.brand_name, size: i.size, qty: i.quantity, price: Number((i.unit_price_cents / 100).toFixed(2)) }))
      };
    }));

    const metrics = {
      totalOrders: allOrders.length,
      paidPayments: allOrders.filter(o => o.paymentStatus === 'Paid').length,
      pendingPayments: allOrders.filter(o => o.paymentStatus === 'Pending' || o.paymentStatus === 'Processing').length,
      failedPayments: allOrders.filter(o => o.paymentStatus === 'Failed' || o.paymentStatus === 'Cancelled').length,
      refundedPayments: allOrders.filter(o => o.paymentStatus === 'Refunded').length
    };

    const orders = allOrders.filter(o => {
      const statusOk = statusFilter === 'all' || o.status === statusFilter;
      const payOk = paymentStatusFilter === 'all' || o.paymentStatus === paymentStatusFilter;
      const qOk = !q
        || o.orderNumber.toLowerCase().includes(q)
        || o.customerName.toLowerCase().includes(q)
        || o.customerEmail.toLowerCase().includes(q)
        || (o.razorpayPaymentId && o.razorpayPaymentId.toLowerCase().includes(q))
        || (o.razorpayOrderId && o.razorpayOrderId.toLowerCase().includes(q))
        || (o.paypalCaptureId && o.paypalCaptureId.toLowerCase().includes(q))
        || (o.paypalOrderId && o.paypalOrderId.toLowerCase().includes(q));
      return statusOk && payOk && qOk;
    });
    return sendJson(res, 200, { orders, metrics });
  }

  if (req.method === 'GET' && /^\/api\/admin\/orders\/[^/]+$/.test(pathname)) {
    const orderId = decodeURIComponent(pathname.slice('/api/admin/orders/'.length));
    const o = await db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    if (!o) return sendJson(res, 404, { error: 'Order not found.' });
    const items = ((await db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId))).map(i => ({
      id: i.id,
      productId: i.product_id,
      productName: i.product_name,
      brandName: i.brand_name,
      size: i.size,
      quantity: i.quantity,
      unitPrice: Number((i.unit_price_cents / 100).toFixed(2)),
      lineTotal: Number((i.line_total_cents / 100).toFixed(2)),
      image: i.image_url
    }));
    const payments = ((await db.prepare('SELECT * FROM payments WHERE order_id = ? ORDER BY created_at DESC').all(orderId))).map(p => ({
      id: p.id,
      gateway: p.gateway,
      razorpayOrderId: p.razorpay_order_id,
      razorpayPaymentId: p.razorpay_payment_id,
      paypalOrderId: p.paypal_order_id,
      paypalCaptureId: p.paypal_capture_id,
      amount: Number((p.amount_cents / 100).toFixed(2)),
      currency: p.currency,
      paymentMethod: p.payment_method,
      status: p.status,
      failureReason: p.failure_reason,
      verifiedAt: p.verified_at,
      createdAt: p.created_at
    }));
    const latestPayment = payments[0] || null;
    return sendJson(res, 200, {
      order: {
        id: o.id,
        orderNumber: o.order_number,
        customerName: o.customer_name,
        customerEmail: o.customer_email,
        phone: o.phone || '',
        shippingAddress: o.shipping_address,
        cityZip: o.city_zip,
        paymentMethod: (latestPayment && latestPayment.paymentMethod) || o.payment_method,
        paymentMode: o.payment_mode,
        paymentStatus: o.payment_status || (latestPayment ? latestPayment.status : 'Pending'),
        razorpayOrderId: latestPayment ? latestPayment.razorpayOrderId : null,
        razorpayPaymentId: latestPayment ? latestPayment.razorpayPaymentId : null,
        paypalOrderId: latestPayment ? latestPayment.paypalOrderId : null,
        paypalCaptureId: latestPayment ? latestPayment.paypalCaptureId : null,
        paymentAmountInr: (latestPayment && latestPayment.currency === 'INR') ? latestPayment.amount : null,
        paymentVerifiedAt: latestPayment ? latestPayment.verifiedAt : null,
        payments,
        promoCode: o.promo_code,
        discountPercent: o.discount_percent,
        subtotal: Number((o.subtotal_cents / 100).toFixed(2)),
        discount: Number((o.discount_cents / 100).toFixed(2)),
        shipping: Number((o.shipping_cents / 100).toFixed(2)),
        tax: Number(((o.tax_cents || 0) / 100).toFixed(2)),
        total: Number((o.total_cents / 100).toFixed(2)),
        status: o.status,
        trackingNumber: o.tracking_number,
        createdAt: o.created_at,
        updatedAt: o.updated_at,
        items
      }
    });
  }

  if (req.method === 'PATCH' && /^\/api\/admin\/orders\/[^/]+\/status$/.test(pathname)) {
    const orderRef = decodeURIComponent(pathname.split('/')[4]);
    const body = await readJsonBody(req);
    const status = String(body.status || '');
    if (!ALLOWED_ORDER_STATUSES.includes(status)) {
      return sendJson(res, 400, { error: `Status must be one of: ${ALLOWED_ORDER_STATUSES.join(', ')}` });
    }
    const o = await db.prepare('SELECT * FROM orders WHERE id = ? OR order_number = ?').get(orderRef, orderRef);
    if (!o) return sendJson(res, 404, { error: 'Order not found.' });
    await db.prepare('UPDATE orders SET status = ?, updated_at = ? WHERE id = ?').run(status, new Date().toISOString(), o.id);
    return sendJson(res, 200, { message: `Order ${o.order_number} marked as ${status}.`, status });
  }

  // USERS ADMIN (never expose password_hash!)
  if (req.method === 'GET' && pathname === '/api/admin/users') {
    const users = ((await db.prepare(`
      SELECT u.id, u.name, u.email, u.role, u.is_active, u.created_at,
             up.loyalty_points, sp.skin_type,
             COUNT(DISTINCT o.id) AS orders_count,
             COALESCE(SUM(CASE WHEN o.status != 'Cancelled' THEN o.total_cents ELSE 0 END), 0) AS total_spent_cents
      FROM users u
      LEFT JOIN user_profiles up ON up.user_id = u.id
      LEFT JOIN skin_preferences sp ON sp.user_id = u.id
      LEFT JOIN orders o ON o.user_id = u.id
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `).all())).map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      isActive: Boolean(u.is_active),
      createdAt: u.created_at,
      loyaltyPoints: Number(u.loyalty_points || 0),
      skinType: u.skin_type || 'Combination',
      ordersCount: Number(u.orders_count || 0),
      totalSpent: Number((Number(u.total_spent_cents) / 100).toFixed(2))
    }));
    return sendJson(res, 200, { users });
  }

  if (req.method === 'GET' && /^\/api\/admin\/users\/[^/]+$/.test(pathname)) {
    const userId = decodeURIComponent(pathname.slice('/api/admin/users/'.length));
    const u = await db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if (!u) return sendJson(res, 404, { error: 'User not found.' });
    const prof = await db.prepare('SELECT * FROM user_profiles WHERE user_id = ?').get(userId);
    const skin = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(userId);
    const orders = ((await db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(userId))).map(o => ({
      id: o.id,
      orderNumber: o.order_number,
      total: Number((o.total_cents / 100).toFixed(2)),
      status: o.status,
      createdAt: o.created_at
    }));
    return sendJson(res, 200, { user: sanitizeUserRow(u, prof, skin), orders });
  }

  if (req.method === 'PATCH' && /^\/api\/admin\/users\/[^/]+$/.test(pathname)) {
    const userId = decodeURIComponent(pathname.slice('/api/admin/users/'.length));
    if (userId === req.adminUser.id) {
      return sendJson(res, 400, { error: 'You cannot deactivate or downgrade your own active admin account.' });
    }
    const existing = await db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if (!existing) return sendJson(res, 404, { error: 'User not found.' });
    const body = await readJsonBody(req);
    const nextActive = body.isActive !== undefined ? (body.isActive ? 1 : 0) : existing.is_active;
    const nextRole = body.role && ['customer', 'admin'].includes(body.role) ? body.role : existing.role;
    await db.prepare('UPDATE users SET is_active = ?, role = ?, updated_at = ? WHERE id = ?')
      .run(nextActive, nextRole, new Date().toISOString(), userId);
    return sendJson(res, 200, { message: 'User account updated.', isActive: Boolean(nextActive), role: nextRole });
  }

  // REVIEWS MODERATION ADMIN
  if (req.method === 'GET' && pathname === '/api/admin/reviews') {
    const reviews = await db.prepare(`
      SELECT r.*, p.name AS product_name, u.name AS author_name, u.email AS author_email
      FROM reviews r
      JOIN products p ON p.id = r.product_id
      JOIN users u ON u.id = r.user_id
      ORDER BY r.created_at DESC
    `).all();
    return sendJson(res, 200, { reviews });
  }

  if (req.method === 'PATCH' && /^\/api\/admin\/reviews\/[^/]+\/status$/.test(pathname)) {
    const reviewId = decodeURIComponent(pathname.split('/')[4]);
    const body = await readJsonBody(req);
    if (!['approved', 'pending', 'hidden'].includes(body.status)) {
      return sendJson(res, 400, { error: 'Invalid review moderation status.' });
    }
    const r = await db.prepare('SELECT * FROM reviews WHERE id = ?').get(reviewId);
    if (!r) return sendJson(res, 404, { error: 'Review not found.' });
    await withTransaction(db, async (tx) => {
      await tx.prepare('UPDATE reviews SET status = ? WHERE id = ?').run(body.status, reviewId);
      await recalculateProductRating(db, r.product_id);
    });
    return sendJson(res, 200, { message: `Review marked as ${body.status}.` });
  }

  if (req.method === 'DELETE' && /^\/api\/admin\/reviews\/[^/]+$/.test(pathname)) {
    const reviewId = decodeURIComponent(pathname.slice('/api/admin/reviews/'.length));
    const r = await db.prepare('SELECT * FROM reviews WHERE id = ?').get(reviewId);
    if (!r) return sendJson(res, 404, { error: 'Review not found.' });
    await withTransaction(db, async (tx) => {
      await tx.prepare('DELETE FROM reviews WHERE id = ?').run(reviewId);
      await recalculateProductRating(db, r.product_id);
    });
    return sendJson(res, 200, { message: 'Review deleted.' });
  }

  // COLLECTIONS MANAGEMENT
  if (req.method === 'GET' && pathname === '/api/admin/collections') {
    const cols = await db.prepare('SELECT * FROM collections ORDER BY name ASC').all();
    const prods = await db.prepare('SELECT id, name, brand_id, image_url, collection_tags_json FROM products').all();
    const collections = cols.map(c => {
      const assigned = prods
        .filter(p => {
          try { return JSON.parse(p.collection_tags_json || '[]').includes(c.id); } catch (_) { return false; }
        })
        .map(p => ({ id: p.id, name: p.name, image: p.image_url }));
      return {
        id: c.id,
        name: c.name,
        tagline: c.tagline,
        description: c.description,
        bannerImg: c.banner_img,
        accent: c.accent,
        productCount: assigned.length,
        products: assigned
      };
    });
    return sendJson(res, 200, { collections });
  }

  if (req.method === 'POST' && pathname === '/api/admin/collections') {
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim();
    if (!name) return sendJson(res, 400, { error: 'Collection name is required.' });
    const id = body.id ? slugify(body.id) : slugify(name);
    if (!id) return sendJson(res, 400, { error: 'Invalid collection identifier.' });
    const existing = await db.prepare('SELECT id FROM collections WHERE id = ?').get(id);
    if (existing) return sendJson(res, 409, { error: 'A collection with this slug already exists.' });
    const now = new Date().toISOString();
    await db.prepare(`
      INSERT INTO collections (id, name, tagline, description, banner_img, accent, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, name, String(body.tagline || ''), String(body.description || ''), String(body.bannerImg || ''), String(body.accent || '#F3DDE0'), now, now);
    return sendJson(res, 201, { message: 'Collection created.', id });
  }

  if (req.method === 'PUT' && /^\/api\/admin\/collections\/[^/]+$/.test(pathname)) {
    const colId = decodeURIComponent(pathname.slice('/api/admin/collections/'.length));
    const existing = await db.prepare('SELECT * FROM collections WHERE id = ?').get(colId);
    if (!existing) return sendJson(res, 404, { error: 'Collection not found.' });
    const body = await readJsonBody(req);
    const now = new Date().toISOString();
    await db.prepare(`
      UPDATE collections
      SET name = ?, tagline = ?, description = ?, banner_img = ?, accent = ?, updated_at = ?
      WHERE id = ?
    `).run(
      String(body.name || existing.name).trim(),
      body.tagline !== undefined ? String(body.tagline) : existing.tagline,
      body.description !== undefined ? String(body.description) : existing.description,
      body.bannerImg !== undefined ? String(body.bannerImg) : existing.banner_img,
      body.accent !== undefined ? String(body.accent) : existing.accent,
      now,
      colId
    );
    return sendJson(res, 200, { message: 'Collection updated.' });
  }

  if (req.method === 'PUT' && /^\/api\/admin\/collections\/[^/]+\/products$/.test(pathname)) {
    const colId = decodeURIComponent(pathname.split('/')[4]);
    const existing = await db.prepare('SELECT * FROM collections WHERE id = ?').get(colId);
    if (!existing) return sendJson(res, 404, { error: 'Collection not found.' });
    const body = await readJsonBody(req);
    const productIds = new Set(Array.isArray(body.productIds) ? body.productIds.map(String) : []);
    const allProds = await db.prepare('SELECT id, collection_tags_json FROM products').all();
    const now = new Date().toISOString();
    const upd = db.prepare('UPDATE products SET collection_tags_json = ?, updated_at = ? WHERE id = ?');
    await withTransaction(db, async (tx) => {
      for (const p of allProds) {
        let tags = [];
        try { tags = JSON.parse(p.collection_tags_json || '[]'); } catch (_) { tags = []; }
        const hasCol = tags.includes(colId);
        const shouldHave = productIds.has(p.id);
        if (shouldHave && !hasCol) {
          tags.push(colId);
          upd.run(JSON.stringify(tags), now, p.id);
        } else if (!shouldHave && hasCol) {
          tags = tags.filter(t => t !== colId);
          upd.run(JSON.stringify(tags), now, p.id);
        }
      }
    });
    return sendJson(res, 200, { message: 'Collection products updated.', productCount: productIds.size });
  }

  if (req.method === 'DELETE' && /^\/api\/admin\/collections\/[^/]+$/.test(pathname)) {
    const colId = decodeURIComponent(pathname.slice('/api/admin/collections/'.length));
    const existing = await db.prepare('SELECT id FROM collections WHERE id = ?').get(colId);
    if (!existing) return sendJson(res, 404, { error: 'Collection not found.' });
    await db.prepare('DELETE FROM collections WHERE id = ?').run(colId);
    return sendJson(res, 200, { message: 'Collection deleted.' });
  }

  // SKINCARE CONCERNS ANALYTICS
  if (req.method === 'GET' && pathname === '/api/admin/concerns') {
    const prods = await db.prepare('SELECT id, name, concerns_json, status FROM products').all();
    const prefs = await db.prepare('SELECT concerns_json FROM skin_preferences').all();
    const map = new Map();
    for (const p of prods) {
      let arr = [];
      try { arr = JSON.parse(p.concerns_json || '[]'); } catch (_) {}
      for (const c of arr) {
        if (!map.has(c)) map.set(c, { concern: c, productCount: 0, customerCount: 0 });
        map.get(c).productCount += 1;
      }
    }
    for (const pr of prefs) {
      let arr = [];
      try { arr = JSON.parse(pr.concerns_json || '[]'); } catch (_) {}
      for (const c of arr) {
        if (!map.has(c)) map.set(c, { concern: c, productCount: 0, customerCount: 0 });
        map.get(c).customerCount += 1;
      }
    }
    const concerns = Array.from(map.values()).sort((a, b) => b.productCount - a.productCount);
    return sendJson(res, 200, { concerns });
  }

  // RECOMMENDATIONS PREVIEW
  if (req.method === 'GET' && pathname === '/api/admin/recommendations') {
    const skinType = urlObj.searchParams.get('skinType') || 'Combination';
    const concern = urlObj.searchParams.get('concern') || '';
    const recommendations = await recommendProducts(db, {
      skinType,
      concerns: concern ? [concern] : [],
      ingredientPrefs: [],
      avoidIngredients: [],
      limit: 8
    });
    return sendJson(res, 200, { skinType, concern, recommendations });
  }

  // CUSTOMER ENQUIRIES MANAGEMENT (Admin Only)
  if (req.method === 'GET' && pathname === '/api/admin/enquiries') {
    const q = (urlObj.searchParams.get('q') || '').trim().toLowerCase();
    const statusFilter = (urlObj.searchParams.get('status') || 'ALL').trim().toUpperCase();
    const sortDir = urlObj.searchParams.get('sort') === 'oldest' ? 'ASC' : 'DESC';
    const page = Math.max(1, parseInt(urlObj.searchParams.get('page'), 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(urlObj.searchParams.get('limit'), 10) || 12));

    const statsRow = await db.prepare(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'NEW' THEN 1 ELSE 0 END) AS new_count,
        SUM(CASE WHEN status = 'REPLIED' THEN 1 ELSE 0 END) AS replied_count,
        SUM(CASE WHEN status = 'RESOLVED' THEN 1 ELSE 0 END) AS resolved_count
      FROM enquiries
    `).get();

    const where = [];
    const params = [];
    if (['NEW', 'REPLIED', 'RESOLVED'].includes(statusFilter)) {
      where.push('status = ?');
      params.push(statusFilter);
    }
    if (q) {
      where.push('(LOWER(customer_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(subject) LIKE ?)');
      const like = `%${q}%`;
      params.push(like, like, like);
    }
    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const totalFiltered = ((await db.prepare(`SELECT COUNT(*) AS cnt FROM enquiries ${whereSql}`).get(...params))).cnt;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));
    const safePage = Math.min(page, totalPages);
    const offset = (safePage - 1) * limit;

    const rows = await db.prepare(`
      SELECT * FROM enquiries
      ${whereSql}
      ORDER BY created_at ${sortDir}
      LIMIT ? OFFSET ?
    `).all(...params, limit, offset);

    return sendJson(res, 200, {
      stats: {
        total: Number(statsRow.total || 0),
        newCount: Number(statsRow.new_count || 0),
        repliedCount: Number(statsRow.replied_count || 0),
        resolvedCount: Number(statsRow.resolved_count || 0)
      },
      enquiries: rows.map(r => ({
        id: r.id,
        customerName: r.customer_name,
        email: r.email,
        phone: r.phone,
        subject: r.subject,
        message: r.message,
        status: r.status,
        adminResponse: r.admin_response,
        internalNotes: r.internal_notes,
        createdAt: r.created_at,
        updatedAt: r.updated_at
      })),
      pagination: {
        page: safePage,
        limit,
        totalFiltered: Number(totalFiltered),
        totalPages
      }
    });
  }

  if (req.method === 'GET' && /^\/api\/admin\/enquiries\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/enquiries/'.length));
    const r = await db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
    if (!r) return sendJson(res, 404, { error: 'Enquiry not found.' });
    return sendJson(res, 200, {
      enquiry: {
        id: r.id,
        customerName: r.customer_name,
        email: r.email,
        phone: r.phone,
        subject: r.subject,
        message: r.message,
        status: r.status,
        adminResponse: r.admin_response,
        internalNotes: r.internal_notes,
        createdAt: r.created_at,
        updatedAt: r.updated_at
      }
    });
  }

  if ((req.method === 'PATCH' || req.method === 'PUT') && /^\/api\/admin\/enquiries\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/enquiries/'.length));
    const existing = await db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
    if (!existing) return sendJson(res, 404, { error: 'Enquiry not found.' });

    const body = await readJsonBody(req);
    const nextStatus = body.status !== undefined ? String(body.status).trim().toUpperCase() : existing.status;
    if (!['NEW', 'REPLIED', 'RESOLVED'].includes(nextStatus)) {
      return sendJson(res, 400, { error: 'Invalid status. Must be NEW, REPLIED, or RESOLVED.' });
    }
    const adminResponse = body.adminResponse !== undefined ? String(body.adminResponse).trim().slice(0, 3000) : existing.admin_response;
    const internalNotes = body.internalNotes !== undefined ? String(body.internalNotes).trim().slice(0, 2000) : existing.internal_notes;
    const now = new Date().toISOString();

    await db.prepare(`
      UPDATE enquiries SET status = ?, admin_response = ?, internal_notes = ?, updated_at = ?
      WHERE id = ?
    `).run(nextStatus, adminResponse, internalNotes, now, id);

    const updated = await db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
    return sendJson(res, 200, {
      message: 'Enquiry updated.',
      enquiry: {
        id: updated.id,
        customerName: updated.customer_name,
        email: updated.email,
        phone: updated.phone,
        subject: updated.subject,
        message: updated.message,
        status: updated.status,
        adminResponse: updated.admin_response,
        internalNotes: updated.internal_notes,
        createdAt: updated.created_at,
        updatedAt: updated.updated_at
      }
    });
  }

  if (req.method === 'DELETE' && /^\/api\/admin\/enquiries\/[^/]+$/.test(pathname)) {
    const id = decodeURIComponent(pathname.slice('/api/admin/enquiries/'.length));
    const existing = await db.prepare('SELECT id FROM enquiries WHERE id = ?').get(id);
    if (!existing) return sendJson(res, 404, { error: 'Enquiry not found.' });
    await db.prepare('DELETE FROM enquiries WHERE id = ?').run(id);
    return sendJson(res, 200, { message: 'Enquiry deleted.' });
  }

  // ADMIN SETTINGS
  if (req.method === 'GET' && pathname === '/api/admin/settings') {
    const rows = await db.prepare('SELECT key, value, updated_at FROM store_settings').all();
    const settings = {};
    rows.forEach(r => { settings[r.key] = r.value; });
    return sendJson(res, 200, { settings, admin: req.adminUser });
  }

  if (req.method === 'PUT' && pathname === '/api/admin/settings') {
    const body = await readJsonBody(req);
    const now = new Date().toISOString();
    const allowedKeys = ['store_name', 'support_email', 'free_shipping_threshold', 'promo_banner_text'];
    const upsert = db.prepare(`
      INSERT INTO store_settings (key, value, updated_at)
      VALUES (?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
    `);
    await withTransaction(db, async (tx) => {
      for (const k of allowedKeys) {
        if (body[k] !== undefined) {
          await upsert.run(k, String(body[k]).trim(), now);
        }
      }
      if (body.newPassword) {
        const cur = String(body.currentPassword || '');
        const np = String(body.newPassword || '');
        const adminRow = await tx.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.adminUser.id);
        if (!adminRow || !verifyPassword(cur, adminRow.password_hash)) {
          const err = new Error('Current administrator password is incorrect.');
          err.statusCode = 400;
          throw err;
        }
        if (np.length < 8) {
          const err = new Error('New password must be at least 8 characters long.');
          err.statusCode = 400;
          throw err;
        }
        await tx.prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?')
          .run(hashPassword(np), now, req.adminUser.id);
      }
    });
    return sendJson(res, 200, { message: 'Store and administrator settings updated.' });
  }

  return false;
}

module.exports = { handleAdminRoutes };
