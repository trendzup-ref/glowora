const { readJsonBody, sendJson } = require('../security');
const { queryProducts, getProductById, recommendProducts, compareIngredients } = require('../services/catalogService');

async function handleCatalogRoutes(req, res, pathname, urlObj, db) {
  // GET /api/collections
  if (req.method === 'GET' && pathname === '/api/collections') {
    const collections = ((await db.prepare('SELECT * FROM collections ORDER BY name ASC').all())).map(c => ({
      id: c.id,
      name: c.name,
      tagline: c.tagline,
      desc: c.description,
      bannerImg: c.banner_img,
      accent: c.accent
    }));
    return sendJson(res, 200, { collections });
  }

  // GET /api/categories
  if (req.method === 'GET' && pathname === '/api/categories') {
    const categories = ((await db.prepare(`
      SELECT c.*, COUNT(CASE WHEN p.status = 'active' THEN 1 END) AS product_count
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id
      ORDER BY c.display_order ASC, c.name ASC
    `).all())).map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      displayOrder: c.display_order,
      productCount: Number(c.product_count || 0)
    }));
    return sendJson(res, 200, { categories });
  }

  // GET /api/brands
  if (req.method === 'GET' && pathname === '/api/brands') {
    const brands = ((await db.prepare(`
      SELECT b.*, COUNT(CASE WHEN p.status = 'active' THEN 1 END) AS product_count
      FROM brands b
      LEFT JOIN products p ON p.brand_id = b.id
      GROUP BY b.id
      ORDER BY b.name ASC
    `).all())).map(b => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      origin: b.origin,
      tagline: b.tagline,
      desc: b.description,
      logoText: b.logo_text,
      heroImg: b.hero_image,
      productCount: Number(b.product_count || 0)
    }));
    return sendJson(res, 200, { brands });
  }

  // GET /api/brands/:id
  if (req.method === 'GET' && pathname.startsWith('/api/brands/')) {
    const brandId = decodeURIComponent(pathname.slice('/api/brands/'.length));
    const b = await db.prepare('SELECT * FROM brands WHERE id = ? OR slug = ?').get(brandId, brandId);
    if (!b) return sendJson(res, 404, { error: 'Brand not found.' });
    const prods = (await queryProducts(db, { brand: b.id }, false)).items;
    return sendJson(res, 200, {
      brand: {
        id: b.id,
        name: b.name,
        slug: b.slug,
        origin: b.origin,
        tagline: b.tagline,
        desc: b.description,
        logoText: b.logo_text,
        heroImg: b.hero_image
      },
      products: prods
    });
  }

  // GET /api/products
  if (req.method === 'GET' && pathname === '/api/products') {
    const sp = urlObj.searchParams;
    const filters = {
      q: sp.get('q') || sp.get('search') || '',
      category: sp.get('category') || 'all',
      brand: sp.get('brand') || 'all',
      concern: sp.get('concern') || 'all',
      skinType: sp.get('skinType') || 'all',
      ingredient: sp.get('ingredient') || 'all',
      collection: sp.get('collection') || '',
      priceRange: sp.get('priceRange') || 'all',
      minPrice: sp.get('minPrice') || '',
      maxPrice: sp.get('maxPrice') || '',
      minRating: sp.get('minRating') || 'all',
      minDiscount: sp.get('minDiscount') || 'all',
      availability: sp.get('availability') || 'all',
      skincareOnly: sp.get('skincareOnly') || '',
      sort: sp.get('sort') || 'recommended',
      page: sp.get('page') || 1,
      limit: sp.get('limit') || ''
    };
    const result = await queryProducts(db, filters, false);
    return sendJson(res, 200, result);
  }

  // GET /api/products/:id (ignore nested /reviews route handled by commerce)
  if (req.method === 'GET' && /^\/api\/products\/[^/]+$/.test(pathname)) {
    const prodId = decodeURIComponent(pathname.slice('/api/products/'.length));
    const prod = await getProductById(db, prodId, false);
    if (!prod) return sendJson(res, 404, { error: 'Product not found.' });

    const reviews = ((await db.prepare(`
      SELECT r.id, r.product_id, r.rating, r.title, r.comment, r.verified_purchase, r.created_at, u.name AS author_name
      FROM reviews r
      JOIN users u ON u.id = r.user_id
      WHERE r.product_id = ? AND r.status = 'approved'
      ORDER BY r.created_at DESC
    `).all(prod.id))).map(r => ({
      id: r.id,
      productId: r.product_id,
      rating: r.rating,
      title: r.title,
      comment: r.comment,
      verifiedPurchase: Boolean(r.verified_purchase),
      createdAt: r.created_at,
      authorName: r.author_name
    }));

    const related = (await queryProducts(db, { category: prod.category }, false)).items
      .filter(p => p.id !== prod.id)
      .slice(0, 4);

    return sendJson(res, 200, { product: prod, reviews, related });
  }

  // GET /api/recommendations
  if (req.method === 'GET' && pathname === '/api/recommendations') {
    const sp = urlObj.searchParams;
    const skinType = sp.get('skinType') || (req.user && req.user.skinType) || 'Combination';
    const concernsParam = sp.get('concerns');
    const concerns = concernsParam
      ? concernsParam.split(',').map(s => s.trim()).filter(Boolean)
      : ((req.user && req.user.concerns) || ['Dryness & Dehydration']);
    const ingredientPreferences = (req.user && req.user.ingredientPreferences) || [];
    const avoidIngredients = (req.user && req.user.avoidIngredients) || [];

    const result = await recommendProducts(db, { skinType, concerns, ingredientPreferences, avoidIngredients });
    return sendJson(res, 200, result);
  }

  // GET /api/ingredients
  if (req.method === 'GET' && pathname === '/api/ingredients') {
    const q = (urlObj.searchParams.get('q') || '').trim().toLowerCase();
    const rows = ((await db.prepare('SELECT * FROM ingredients ORDER BY name ASC').all())).map(r => ({
      id: r.id,
      name: r.name,
      shortName: r.short_name,
      category: r.category,
      description: r.description,
      aliases: JSON.parse(r.aliases_json || '[]'),
      benefit: r.benefits,
      bestTime: r.best_time,
      precaution: r.precautions
    }));
    const filtered = q
      ? rows.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.benefit.toLowerCase().includes(q) ||
        i.aliases.some(a => a.toLowerCase().includes(q))
      )
      : rows;
    return sendJson(res, 200, { ingredients: filtered });
  }

  // POST /api/ingredients/compare
  if (req.method === 'POST' && pathname === '/api/ingredients/compare') {
    const body = await readJsonBody(req);
    const ids = Array.isArray(body.ingredients) ? body.ingredients : [];
    const comparison = await compareIngredients(db, ids);
    return sendJson(res, 200, comparison);
  }

  return false;
}

module.exports = { handleCatalogRoutes };
