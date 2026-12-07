function parseJsonSafe(str, fallback = []) {
  try {
    return str ? JSON.parse(str) : fallback;
  } catch (_) {
    return fallback;
  }
}

function mapProductRow(row) {
  if (!row) return null;
  const price = Number((row.price_cents / 100).toFixed(2));
  const originalPrice = row.original_price_cents != null ? Number((row.original_price_cents / 100).toFixed(2)) : null;
  const discountPrice = row.discount_price_cents != null ? Number((row.discount_price_cents / 100).toFixed(2)) : null;
  const gallery = parseJsonSafe(row.gallery_json, [row.image_url].filter(Boolean));
  const sizes = parseJsonSafe(row.sizes_json, ['Standard']);
  const shades = parseJsonSafe(row.shades_json, []);
  const collections = parseJsonSafe(row.collection_tags_json, []);
  const ratingVal = row.rating_avg !== null && row.rating_avg !== undefined && Number(row.rating_avg) > 0
    ? Number(row.rating_avg)
    : null;
  const stockQty = Number(row.stock_qty || 0);

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    subtitle: row.subtitle,
    brandId: row.brand_id,
    brandName: row.brand_name || '',
    category: row.category_name || '',
    categoryId: row.category_id,
    subcategory: row.subcategory || '',
    productType: row.product_type || '',
    collections,
    collection: collections,
    naturalOrganic: collections.includes('natural-organic') || row.category_id === 'cat-natural',
    description: row.description,
    benefits: parseJsonSafe(row.benefits_json, []),
    howToUse: row.how_to_use,
    routineStep: row.routine_step,
    image: row.image_url,
    gallery: gallery.length ? gallery : [row.image_url].filter(Boolean),
    sizes,
    shades,
    variants: sizes,
    actives: parseJsonSafe(row.actives_json, []),
    fullIngredients: parseJsonSafe(row.full_ingredients_json, []),
    skinTypes: parseJsonSafe(row.skin_types_json, []),
    concerns: parseJsonSafe(row.concerns_json, []),
    price,
    discountPrice,
    originalPrice,
    discount: row.discount_percent ? `${row.discount_percent}% OFF` : '',
    discountPercent: Number(row.discount_percent || 0),
    stock: stockQty,
    lowStockThreshold: Number(row.low_stock_threshold || 8),
    status: row.status,
    availabilityStatus: (stockQty <= 0 || row.status === 'out_of_stock') ? 'Out of Stock' : 'In Stock',
    badge: row.badge || '',
    isBestseller: Boolean(row.is_bestseller),
    isNewArrival: Boolean(row.is_new_arrival),
    rating: ratingVal,
    reviewsCount: Number(row.reviews_count || 0),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

const SKINCARE_RAW_CATEGORIES = new Set([
  'face cleansers',
  'face wash & cleansers',
  'serums & essences',
  'moisturizers',
  'sunscreens',
  'sunscreens (spf)',
  'sunscreen',
  'toners & mists',
  'toners',
  'face masks',
  'exfoliators',
  'eye care',
  'acne care',
  'lip care'
]);

const NON_SKINCARE_RAW_CATEGORIES = new Set([
  'makeup',
  'fragrance',
  'haircare',
  'hair',
  'bodycare',
  'body & bath',
  "men's grooming",
  'nails',
  'tools & accessories',
  'gift sets'
]);

const NON_SKINCARE_KEYWORD_REGEX = /\b(perfume|eau de parfum|eau de toilette|cologne|body mist|deodorant|lipstick|lip gloss|blush|mascara|kajal|eyeliner|foundation|concealer|compact|eyeshadow|palette|bronzer|highlighter|setting spray|setting powder|nail polish|nail lacquer|nail enamel|gel nail|cuticle|shampoo|conditioner|hair cleanser|herbal hair|hair oil|hair serum|hair mask|hair treatment|rosemary essential oil|beard|razor|shaving|hairbrush|straightener|styler|beautyblender|makeup brush|gua sha|gift set|body wash|body lotion|body butter|body milk|body oil|bodylovin|baby daily lotion|hand cream|shower gel|lash and brow)\b/i;

function normalizeCategoryFilter(cat) {
  if (!cat || cat === 'all') return 'all';
  const low = String(cat).trim().toLowerCase();
  if (low === 'skin' || low === 'skincare') return 'Skin';
  if (low === 'sunscreens (spf)' || low === 'sunscreen' || low === 'sunscreens') return 'Sunscreen';
  if (low === 'face wash & cleansers' || low === 'face wash / cleanser' || low === 'face cleansers' || low === 'cleanser' || low === 'cleansers') return 'Face Wash & Cleansers';
  if (low === 'serum' || low === 'serums' || low === 'serums & essences') return 'Serums & Essences';
  if (low === 'moisturizer' || low === 'moisturizers') return 'Moisturizers';
  if (low === 'toner' || low === 'toners' || low === 'toners & mists') return 'Toners';
  if (low === 'face mask' || low === 'face masks') return 'Face Masks';
  if (low === 'exfoliator' || low === 'exfoliators') return 'Exfoliators';
  if (low === 'eye care') return 'Eye Care';
  if (low === 'acne care') return 'Acne Care';
  if (low === 'lip care') return 'Lip Care';
  return cat;
}

const CANONICAL_SKINCARE_CATEGORIES = new Set([
  'Face Wash & Cleansers',
  'Serums & Essences',
  'Moisturizers',
  'Sunscreen',
  'Toners',
  'Face Masks',
  'Exfoliators',
  'Eye Care',
  'Acne Care',
  'Lip Care'
]);

function isSkincareOnlyProduct(prod) {
  if (!prod) return false;
  const cat = String(prod.category || '').trim().toLowerCase();
  const hay = `${prod.name || ''} ${prod.subtitle || ''} ${prod.subcategory || ''} ${prod.productType || ''}`.toLowerCase();
  if (NON_SKINCARE_RAW_CATEGORIES.has(cat)) return false;
  if (NON_SKINCARE_KEYWORD_REGEX.test(hay)) return false;
  if (SKINCARE_RAW_CATEGORIES.has(cat)) return true;
  if (cat === 'natural & organic') {
    return /\b(facial cleanser|face wash|rosewater|facial mist|moisturizer|rosehip|face cream|facial oil)\b/i.test(hay);
  }
  return false;
}

function productMatchesSkincareCategory(prod, normTarget) {
  if (!isSkincareOnlyProduct(prod)) return false;
  const cat = String(prod.category || '').trim().toLowerCase();
  const explicit = String(prod.subcategory || '').trim().toLowerCase();
  const hay = `${prod.name || ''} ${prod.subtitle || ''} ${prod.subcategory || ''} ${prod.productType || ''} ${(prod.concerns || []).join(' ')}`.toLowerCase();

  if (normTarget === 'Face Wash & Cleansers') {
    return cat === 'face cleansers' || cat === 'face wash & cleansers' || (cat === 'natural & organic' && /facial cleanser|face wash/.test(hay));
  }
  if (normTarget === 'Serums & Essences') {
    return cat === 'serums & essences' || (cat === 'natural & organic' && /rosehip|facial serum|face oil/.test(hay)) || (cat === 'moisturizers' && /facial oil/.test(hay));
  }
  if (normTarget === 'Moisturizers') {
    return (cat === 'moisturizers' && !/facial oil/.test(hay)) || (cat === 'natural & organic' && /moisturizer|morning nectar/.test(hay));
  }
  if (normTarget === 'Sunscreen') {
    return cat === 'sunscreens' || cat === 'sunscreens (spf)' || cat === 'sunscreen';
  }
  if (normTarget === 'Toners') {
    return cat === 'toners & mists' || cat === 'toners' || (cat === 'natural & organic' && /rosewater|toner|facial mist/.test(hay));
  }
  if (normTarget === 'Face Masks') {
    return cat === 'face masks' || explicit === 'face masks';
  }
  if (normTarget === 'Exfoliators') {
    if (cat === 'lip care' || cat === 'eye care' || cat === 'sunscreens' || cat === 'sunscreens (spf)') return false;
    return cat === 'exfoliators' || explicit === 'exfoliators' || /exfoliat|peel(?:ing)?\s+solution|\baha\b|\bbha\b|\bpha\b|glycolic|lactic|mandelic|whitehead\s+power|blackhead\s+power|daily\s+scrub|mask-scrub|salicylic|\bsa\s+(?:smoothing|exfoliating)/.test(hay);
  }
  if (normTarget === 'Eye Care') {
    return cat === 'eye care' || explicit === 'eye care';
  }
  if (normTarget === 'Acne Care') {
    if (cat === 'lip care' || cat === 'eye care' || cat === 'sunscreens' || cat === 'sunscreens (spf)') return false;
    return cat === 'acne care' || explicit === 'acne care' || /\bacne\b|blemish|pimple|whitehead|blackhead|clogged pores|salicylic|azelaic|anti-blemish|sebium|effaclar|poreless|niacinamide 10% \+ zinc|10% niacinamide serum with zinc|green tea oil-free moisturizer|green tea pore cleansing/.test(hay);
  }
  if (normTarget === 'Lip Care') {
    return cat === 'lip care';
  }
  return cat === normTarget.toLowerCase();
}

async function queryProducts(db, filters = {}, includeInactive = false) {
  const rows = ((await db.prepare(`
    SELECT p.*, b.name AS brand_name, c.name AS category_name
    FROM products p
    JOIN brands b ON b.id = p.brand_id
    JOIN categories c ON c.id = p.category_id
    ${includeInactive ? '' : "WHERE p.status IN ('active', 'out_of_stock')"}
  `).all())).map(mapProductRow);

  const q = String(filters.q || filters.search || '').trim().toLowerCase();
  const category = normalizeCategoryFilter(filters.category);
  const brand = filters.brand || 'all';
  const concern = filters.concern || 'all';
  const skinType = filters.skinType || 'all';
  const ingredient = String(filters.ingredient || 'all').trim().toLowerCase();
  const collection = filters.collection || '';
  const priceRange = filters.priceRange || 'all';
  const minPrice = filters.minPrice !== undefined && filters.minPrice !== '' ? Number(filters.minPrice) : null;
  const maxPrice = filters.maxPrice !== undefined && filters.maxPrice !== '' ? Number(filters.maxPrice) : null;
  const minRating = filters.minRating !== undefined && filters.minRating !== '' && filters.minRating !== 'all'
    ? Number(filters.minRating)
    : null;
  const minDiscount = filters.minDiscount !== undefined && filters.minDiscount !== '' && filters.minDiscount !== 'all'
    ? Number(filters.minDiscount)
    : null;
  const availability = String(filters.availability || 'all').trim().toLowerCase();

  const skincareOnly = String(filters.skincareOnly || '').toLowerCase() === 'true' || category === 'Skin';

  const filtered = rows.filter(prod => {
    if (skincareOnly && !isSkincareOnlyProduct(prod)) return false;
    if (category && category !== 'all' && category !== 'Skin') {
      if (CANONICAL_SKINCARE_CATEGORIES.has(category)) {
        if (!productMatchesSkincareCategory(prod, category)) return false;
      } else if (prod.category.toLowerCase() !== category.toLowerCase()) {
        return false;
      }
    }
    if (brand && brand !== 'all') {
      if (prod.brandId !== brand && prod.brandName.toLowerCase() !== brand.toLowerCase()) return false;
    }
    if (collection && collection !== 'all') {
      if (!(prod.collections || []).includes(collection)) return false;
    }
    if (concern && concern !== 'all') {
      const target = concern.toLowerCase();
      if (!(prod.concerns || []).some(c => c.toLowerCase() === target)) return false;
    }
    if (skinType && skinType !== 'all') {
      const target = skinType.toLowerCase();
      const matchesSkin = (prod.skinTypes || []).some(st =>
        st.toLowerCase().includes(target) || st.toLowerCase() === 'all skin types'
      );
      if (!matchesSkin) return false;
    }
    if (ingredient && ingredient !== 'all') {
      const hay = [...(prod.actives || []), ...(prod.fullIngredients || [])].join(' ').toLowerCase();
      if (!hay.includes(ingredient)) return false;
    }
    if (priceRange && priceRange !== 'all') {
      if (priceRange === 'under-15' && prod.price >= 15) return false;
      if (priceRange === '15-25' && (prod.price < 15 || prod.price > 25)) return false;
      if (priceRange === '25-45' && (prod.price < 25 || prod.price > 45)) return false;
      if (priceRange === 'over-45' && prod.price <= 45) return false;
    }
    if (minPrice !== null && Number.isFinite(minPrice) && prod.price < minPrice) return false;
    if (maxPrice !== null && Number.isFinite(maxPrice) && prod.price > maxPrice) return false;
    if (minRating !== null && Number.isFinite(minRating) && (prod.rating || 0) < minRating) return false;
    if (minDiscount !== null && Number.isFinite(minDiscount) && (prod.discountPercent || 0) < minDiscount) return false;
    if (availability && availability !== 'all') {
      const inStock = prod.stock > 0 && prod.status !== 'out_of_stock';
      if (availability === 'in-stock' && !inStock) return false;
      if (availability === 'out-of-stock' && inStock) return false;
    }

    if (q) {
      const text = [
        prod.name,
        prod.brandName,
        prod.category,
        prod.subcategory,
        prod.productType,
        prod.subtitle,
        prod.description,
        ...(prod.actives || []),
        ...(prod.concerns || [])
      ].join(' ').toLowerCase();
      if (!text.includes(q)) return false;
    }
    return true;
  });

  const sort = filters.sort || 'recommended';
  if (sort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'discount') {
    filtered.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0) || b.reviewsCount - a.reviewsCount);
  } else if (sort === 'name') {
    filtered.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
  } else if (sort === 'rating') {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0) || b.reviewsCount - a.reviewsCount);
  } else if (sort === 'popularity') {
    filtered.sort((a, b) => b.reviewsCount - a.reviewsCount || (b.rating || 0) - (a.rating || 0));
  } else if (sort === 'newest') {
    filtered.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || String(b.createdAt).localeCompare(String(a.createdAt)));
  } else {
    filtered.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller) || (b.rating || 0) - (a.rating || 0));
  }

  const total = filtered.length;
  const page = Math.max(1, parseInt(filters.page, 10) || 1);
  const limit = filters.limit ? Math.max(1, Math.min(500, parseInt(filters.limit, 10) || 24)) : total || 24;
  const offset = (page - 1) * limit;
  const items = filters.limit ? filtered.slice(offset, offset + limit) : filtered;

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit))
    }
  };
}

async function getProductById(db, id, includeInactive = false) {
  const row = await db.prepare(`
    SELECT p.*, b.name AS brand_name, c.name AS category_name
    FROM products p
    JOIN brands b ON b.id = p.brand_id
    JOIN categories c ON c.id = p.category_id
    WHERE p.id = ? ${includeInactive ? '' : "AND p.status = 'active'"}
  `).get(id);
  return mapProductRow(row);
}

async function recommendProducts(db, { skinType, concerns = [], ingredientPreferences = [], avoidIngredients = [] } = {}) {
  const rawType = String(skinType || 'Combination').toLowerCase();
  const skinKey = rawType.includes('dry') ? 'Dry'
    : rawType.includes('oily') ? 'Oily'
    : rawType.includes('sensitive') ? 'Sensitive'
    : rawType.includes('normal') ? 'Normal'
    : 'Combination';

  const concernList = Array.isArray(concerns) && concerns.length > 0 ? concerns : ['Dryness & Dehydration'];
  const prefIngs = Array.isArray(ingredientPreferences) ? ingredientPreferences.map(s => String(s).toLowerCase()) : [];
  const avoidList = Array.isArray(avoidIngredients) ? avoidIngredients.map(s => String(s).toLowerCase()).filter(Boolean) : [];

  const allSkincare = (await queryProducts(db, { skincareOnly: 'true' }, false)).items.filter(p => p.stock > 0);

  const scored = [];
  for (const prod of allSkincare) {
    const ingHaystack = [...(prod.actives || []), ...(prod.fullIngredients || []), prod.name].join(' ').toLowerCase();

    // Exclusion rules grounded in product suitability & user ingredient avoidance
    if (avoidList.some(av => ingHaystack.includes(av))) {
      continue;
    }
    if ((skinKey === 'Sensitive' || skinKey === 'Dry') && !concernList.includes('Acne & Breakouts') && /salicylic|bha 2%/i.test(ingHaystack)) {
      continue;
    }

    let score = 0;
    const reasons = [];

    if ((prod.skinTypes || []).some(st => st.toLowerCase().includes(skinKey.toLowerCase()))) {
      score += 5;
      reasons.push(`formulated for ${skinKey.toLowerCase()} skin`);
    } else if ((prod.skinTypes || []).includes('All Skin Types')) {
      score += 2;
      reasons.push('balanced across skin types');
    } else if (skinKey === 'Combination' && (prod.skinTypes || []).some(st => ['Oily', 'Normal', 'Dehydrated'].includes(st))) {
      score += 3;
      reasons.push('supports combination moisture balance');
    }

    const matchedConcerns = concernList.filter(c =>
      (prod.concerns || []).some(pc => pc.toLowerCase() === c.toLowerCase() || (c.includes('Pigmentation') && pc === 'Uneven Skin Tone'))
    );
    if (matchedConcerns.length > 0) {
      score += matchedConcerns.length * 6;
      reasons.push(`targets ${matchedConcerns[0].toLowerCase()}`);
    }

    const matchedPrefs = prefIngs.filter(pi => ingHaystack.includes(pi));
    if (matchedPrefs.length > 0) {
      score += matchedPrefs.length * 3;
      reasons.push(`features preferred active (${matchedPrefs[0]})`);
    }

    const keyActives = (prod.actives || []).slice(0, 2).join(' & ');
    const explanation = reasons.length > 0
      ? `Recommended because it is ${reasons.join(' and ')}${keyActives ? ` using ${keyActives}` : ''}.`
      : `Selected for daily ${prod.routineStep || prod.category} care${keyActives ? ` with ${keyActives}` : ''}.`;

    scored.push({ product: prod, score, reason: explanation, matchedConcerns });
  }

  scored.sort((a, b) => (b.score - a.score) || (b.product.rating - a.product.rating));

  const preferredSlots = [
    ['Face Cleansers'],
    ['Toners & Mists'],
    ['Serums & Essences', 'Eye Care', 'Face Masks'],
    ['Moisturizers'],
    ['Sunscreens']
  ];

  const chosen = [];
  const chosenIds = new Set();
  for (const cats of preferredSlots) {
    const match = scored.find(item => !chosenIds.has(item.product.id) && cats.includes(item.product.category));
    if (match && match.score > 0) {
      chosen.push(match);
      chosenIds.add(match.product.id);
    }
  }
  for (const item of scored) {
    if (chosen.length < 4 && !chosenIds.has(item.product.id)) {
      chosen.push(item);
      chosenIds.add(item.product.id);
    }
  }

  return {
    skinType: skinKey,
    concerns: concernList,
    recommendations: chosen
  };
}

async function compareIngredients(db, activeIds = []) {
  const uniqueIds = Array.from(new Set((Array.isArray(activeIds) ? activeIds : []).map(String).filter(Boolean)));
  const ingredients = ((await db.prepare('SELECT * FROM ingredients ORDER BY name ASC').all())).map(r => ({
    id: r.id,
    name: r.name,
    shortName: r.short_name,
    category: r.category,
    description: r.description,
    aliases: parseJsonSafe(r.aliases_json, []),
    benefit: r.benefits,
    bestTime: r.best_time,
    precaution: r.precautions
  }));
  const ingMap = new Map(ingredients.map(i => [i.id, i]));
  const selectedItems = uniqueIds.map(id => ingMap.get(id)).filter(Boolean);

  const pairResults = [];
  const selectRule = db.prepare('SELECT * FROM ingredient_compatibility WHERE ingredient_a_id = ? AND ingredient_b_id = ?');
  const barrierIds = new Set(['ceramides', 'centella', 'hyaluronic', 'snail']);

  for (let i = 0; i < selectedItems.length; i++) {
    for (let j = i + 1; j < selectedItems.length; j++) {
      const itemA = selectedItems[i];
      const itemB = selectedItems[j];
      const [minId, maxId] = [itemA.id, itemB.id].sort();
      const rule = await selectRule.get(minId, maxId);

      if (rule) {
        pairResults.push({
          idA: itemA.id,
          idB: itemB.id,
          nameA: itemA.shortName,
          nameB: itemB.shortName,
          level: rule.level,
          badge: rule.label,
          summary: rule.summary,
          guidance: rule.guidance
        });
      } else if (barrierIds.has(itemA.id) || barrierIds.has(itemB.id)) {
        pairResults.push({
          idA: itemA.id,
          idB: itemB.id,
          nameA: itemA.shortName,
          nameB: itemB.shortName,
          level: 'synergy',
          badge: 'Supportive Pairing',
          summary: `${itemA.shortName} and ${itemB.shortName} complement each other wellâ€”humectant and barrier-buffering ingredients support comfort alongside active steps.`,
          guidance: 'Layer lighter water-based treatments first, followed by moisturizer or SPF.'
        });
      } else {
        pairResults.push({
          idA: itemA.id,
          idB: itemB.id,
          nameA: itemA.shortName,
          nameB: itemB.shortName,
          level: 'compatible',
          badge: 'Generally Compatible',
          summary: `No documented direct inactivation between ${itemA.shortName} and ${itemB.shortName} under normal cosmetic use.`,
          guidance: 'Introduce new combinations gradually and patch-test first, as individual sensitivity varies.'
        });
      }
    }
  }

  let matchingProducts = [];
  if (selectedItems.length > 0) {
    const placeholders = selectedItems.map(() => '?').join(',');
    const prodIds = ((await db.prepare(`
      SELECT DISTINCT product_id FROM product_ingredients WHERE ingredient_id IN (${placeholders})
    `).all(...selectedItems.map(i => i.id)))).map(r => r.product_id);
    if (prodIds.length > 0) {
      matchingProducts = (await Promise.all(
        prodIds.slice(0, 4).map(pid => getProductById(db, pid, false))
      )).filter(Boolean);
    }
  }

  const cautions = pairResults.filter(p => p.level === 'caution');
  const notes = pairResults.filter(p => p.level === 'note');
  return {
    selected: selectedItems,
    pairResults,
    cautionsCount: cautions.length,
    notesCount: notes.length,
    matchingProducts
  };
}

module.exports = {
  mapProductRow,
  normalizeCategoryFilter,
  queryProducts,
  getProductById,
  recommendProducts,
  compareIngredients
};
