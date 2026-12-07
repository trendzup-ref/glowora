const config = require('../config');
const { getDb, withTransaction } = require('./connection');
const { runMigrations } = require('./schema');
const { hashPassword, slugify } = require('../security');
const GLOWORA_DATA = require('../../assets/js/data');

const CATEGORY_DEFINITIONS = [
  { id: 'cat-cleansers', name: 'Face Cleansers', slug: 'face-cleansers', description: 'Low-pH gel, cream, and micellar cleansers that purify without stripping.', order: 1 },
  { id: 'cat-serums', name: 'Serums & Essences', slug: 'serums-essences', description: 'Concentrated actives for hydration, brightening, and pore balance.', order: 2 },
  { id: 'cat-moisturizers', name: 'Moisturizers', slug: 'moisturizers', description: 'Barrier-fortifying ceramide creams and weightless emulsions.', order: 3 },
  { id: 'cat-sunscreens', name: 'Sunscreens', slug: 'sunscreens', description: 'Daily broad-spectrum UV shields with zero white cast.', order: 4 },
  { id: 'cat-toners', name: 'Toners & Mists', slug: 'toners-mists', description: 'pH-balancing hydrating essences and exfoliating toners.', order: 5 },
  { id: 'cat-eye', name: 'Eye Care', slug: 'eye-care', description: 'Peptide and retinal eye creams for delicate contours.', order: 6 },
  { id: 'cat-lip', name: 'Lip Care', slug: 'lip-care', description: 'Overnight lip masks and barrier-repair balms.', order: 7 },
  { id: 'cat-masks', name: 'Face Masks', slug: 'face-masks', description: 'Targeted soothing masks and hydro-boost sheet treatments.', order: 8 },
  { id: 'cat-makeup', name: 'Makeup', slug: 'makeup', description: 'Skin-infused complexions, cushion foundations, and lip color.', order: 9 },
  { id: 'cat-haircare', name: 'Haircare', slug: 'haircare', description: 'Hydrating cleansers and shine treatments for scalp and strands.', order: 10 },
  { id: 'cat-bodycare', name: 'Bodycare', slug: 'bodycare', description: 'Daily moisture-lock lotions and soothing body barriers.', order: 11 },
  { id: 'cat-fragrance', name: 'Fragrance', slug: 'fragrance', description: 'Fine eau de parfum, signature florals, and amber trails.', order: 12 },
  { id: 'cat-mens', name: "Men's Grooming", slug: 'mens-grooming', description: 'Daily oil-balancing cleansers and calming post-shave care.', order: 13 },
  { id: 'cat-nails', name: 'Nails', slug: 'nails', description: 'Breathable clean nail lacquers and nourishing cuticle oils.', order: 14 },
  { id: 'cat-tools', name: 'Tools & Accessories', slug: 'tools-accessories', description: 'Crystal facial tools, vegan brushes, and sponges.', order: 15 },
  { id: 'cat-gifts', name: 'Gift Sets', slug: 'gift-sets', description: 'Curated skincare, makeup, and fragrance discovery hampers.', order: 16 },
  { id: 'cat-natural', name: 'Natural & Organic', slug: 'natural-organic', description: 'Clean botanical skincare, cold-pressed oils, and herbal beauty.', order: 17 }
];

function normalizeCategoryName(raw) {
  if (!raw) return 'Serums & Essences';
  if (raw === 'Sunscreens (SPF)') return 'Sunscreens';
  return raw;
}

async function seedDatabase(db = getDb()) {
  await runMigrations(db);

  const seedVer = await db.prepare("SELECT value FROM store_settings WHERE key = 'seed_version'").get();
  const prodCountRow = await db.prepare('SELECT COUNT(*) AS c FROM products').get();
  if (seedVer && seedVer.value === '2026-12-07' && Number((prodCountRow && prodCountRow.c) || 0) > 0) {
    return;
  }

  const now = new Date().toISOString();

  await withTransaction(db, async (tx) => {
    // 1. Seed Categories
    const upsertCat = tx.prepare(`
      INSERT INTO categories (id, name, slug, description, display_order, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        slug = excluded.slug,
        description = excluded.description,
        display_order = excluded.display_order
    `);
    const catNameToId = new Map();
    for (const c of CATEGORY_DEFINITIONS) {
      await upsertCat.run(c.id, c.name, c.slug, c.description, c.order, now);
      catNameToId.set(c.name.toLowerCase(), c.id);
    }

    // 2. Seed Brands from GLOWORA_DATA
    const upsertBrand = tx.prepare(`
      INSERT INTO brands (id, name, slug, origin, tagline, description, logo_text, hero_image, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        slug = excluded.slug,
        origin = excluded.origin,
        tagline = excluded.tagline,
        description = excluded.description,
        hero_image = CASE WHEN excluded.hero_image NOT LIKE 'http%' THEN excluded.hero_image ELSE brands.hero_image END
    `);
    for (const b of GLOWORA_DATA.brands || []) {
      await upsertBrand.run(
        b.id,
        b.name,
        slugify(b.name),
        b.origin || '',
        b.tagline || '',
        b.desc || b.description || '',
        b.logoText || b.name.toUpperCase(),
        b.heroImg || '',
        now
      );
    }

    // 3. Seed Ingredients & Compatibility Rules
    const upsertIng = tx.prepare(`
      INSERT INTO ingredients (id, name, short_name, category, description, aliases_json, benefits, best_time, precautions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        short_name = excluded.short_name,
        category = excluded.category,
        description = excluded.description,
        aliases_json = excluded.aliases_json,
        benefits = excluded.benefits,
        best_time = excluded.best_time,
        precautions = excluded.precautions
    `);
    for (const ing of GLOWORA_DATA.ingredientCatalog || []) {
      await upsertIng.run(
        ing.id,
        ing.name,
        ing.shortName || ing.name,
        ing.category || 'Active',
        ing.benefit || '',
        JSON.stringify(ing.aliases || [ing.id]),
        ing.benefit || '',
        ing.bestTime || 'AM & PM',
        ing.precaution || ''
      );
    }

    const upsertRule = tx.prepare(`
      INSERT INTO ingredient_compatibility (id, ingredient_a_id, ingredient_b_id, level, label, summary, guidance)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(ingredient_a_id, ingredient_b_id) DO UPDATE SET
        level = excluded.level,
        label = excluded.label,
        summary = excluded.summary,
        guidance = excluded.guidance
    `);
    for (const rule of GLOWORA_DATA.compatibilityRules || []) {
      const [a, b] = [...rule.pair].sort();
      await upsertRule.run(`compat-${a}-${b}`, a, b, rule.level, rule.label, rule.summary, rule.guidance);
    }

    // 4. Seed Products cleanly (insert missing catalog SKUs while preserving admin stock/edits on existing SKUs)
    const insertProd = tx.prepare(`
      INSERT OR IGNORE INTO products (
        id, slug, name, subtitle, brand_id, category_id, subcategory, product_type,
        collection_tags_json, description, benefits_json, how_to_use, routine_step,
        image_url, gallery_json, sizes_json, shades_json, actives_json, full_ingredients_json,
        skin_types_json, concerns_json, price_cents, discount_price_cents, original_price_cents,
        discount_percent, stock_qty, low_stock_threshold, status, badge, is_bestseller,
        is_new_arrival, rating_avg, reviews_count, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insertSuit = tx.prepare(`
      INSERT OR IGNORE INTO product_suitability (product_id, suitability_type, value)
      VALUES (?, ?, ?)
    `);
    const insertProdIng = tx.prepare(`
      INSERT OR IGNORE INTO product_ingredients (product_id, ingredient_id, role)
      VALUES (?, ?, 'active')
    `);

    const catalogIngs = GLOWORA_DATA.ingredientCatalog || [];
    const legacyImageUpgrades = new Set([
      'assets/images/luxury-brands/clean-chanel.png',
      'assets/images/luxury-brands/clean-ysl.png',
      'assets/images/luxury-brands/clean-dior.png',
      'assets/images/luxury-brands/clean-sephora.png',
      'assets/images/luxury-brands/clean-estee-lauder.png',
      'assets/images/luxury-brands/clean-lancome.png',
      'assets/images/spotlight-brands/products/mars-hero.png',
      'assets/images/spotlight-brands/products/pantene-hero.png',
      'assets/images/spotlight-brands/products/schwarzkopf-hero.png',
      'assets/images/spotlight-brands/products/biolage-hero.png',
      'assets/images/spotlight-brands/products/isdin-hero.png'
    ]);
    const upgradeImageStmt = tx.prepare(`UPDATE products SET image_url = ?, gallery_json = ?, updated_at = ? WHERE id = ?`);
    const syncMetadataStmt = tx.prepare(`
      UPDATE products
      SET subcategory = COALESCE(NULLIF(subcategory, ''), ?),
          product_type = COALESCE(NULLIF(product_type, ''), ?),
          shades_json = CASE WHEN shades_json = '[]' THEN ? ELSE shades_json END,
          badge = COALESCE(NULLIF(badge, ''), ?),
          collection_tags_json = CASE WHEN ? != '' THEN ? ELSE collection_tags_json END
      WHERE id = ?
    `);

    // Remove legacy combined MARS duo if present after catalog split
    const legacyMars = await tx.prepare('SELECT id FROM products WHERE id = ?').get('prod-mars-lipset');
    if (legacyMars) {
      await tx.prepare('DELETE FROM wishlists WHERE product_id = ?').run('prod-mars-lipset');
      await tx.prepare('DELETE FROM cart_items WHERE product_id = ?').run('prod-mars-lipset');
      await tx.prepare('DELETE FROM products WHERE id = ?').run('prod-mars-lipset');
    }

    const makeupSyncIds = new Set([
      'prod-tirtir-cushion',
      'prod-morphe-palette',
      'prod-faces-foundation',
      'prod-dior-rouge',
      'prod-sephora-blush-duo'
    ]);
    const syncMakeupRowStmt = tx.prepare(`
      UPDATE products
      SET name = ?, subtitle = ?, category_id = ?, subcategory = ?, product_type = ?,
          description = ?, image_url = ?, gallery_json = ?, sizes_json = ?, shades_json = ?,
          badge = ?, updated_at = ?
      WHERE id = ?
    `);

    (GLOWORA_DATA.products || []).forEach(async (p, idx) => {
      const existing = await tx.prepare('SELECT id, image_url FROM products WHERE id = ?').get(p.id);
      const normCat = normalizeCategoryName(p.category);
      const catId = catNameToId.get(normCat.toLowerCase()) || 'cat-serums';

      if (existing) {
        if (makeupSyncIds.has(p.id)) {
          await syncMakeupRowStmt.run(
            p.name,
            p.subtitle || '',
            catId,
            p.subcategory || '',
            p.productType || '',
            p.description || '',
            p.image || '',
            JSON.stringify(p.gallery && p.gallery.length ? p.gallery : [p.image]),
            JSON.stringify(p.sizes && p.sizes.length ? p.sizes : ['Standard']),
            JSON.stringify(p.shades || []),
            p.badge || '',
            now,
            p.id
          );
        } else {
          if (
            p.image &&
            existing.image_url !== p.image &&
            (legacyImageUpgrades.has(existing.image_url) || String(existing.image_url || '').includes('images.unsplash.com'))
          ) {
            await upgradeImageStmt.run(p.image, JSON.stringify(p.gallery && p.gallery.length ? p.gallery : [p.image]), now, p.id);
          }
          const colJson = p.collection || p.collections ? JSON.stringify(p.collection || p.collections || []) : '';
          await syncMetadataStmt.run(
            p.subcategory || '',
            p.productType || '',
            JSON.stringify(p.shades || []),
            p.badge || '',
            colJson,
            colJson,
            p.id
          );
        }
        return;
      }

      const priceNum = Number(p.price);
      const priceCents = Number.isFinite(priceNum) ? Math.max(0, Math.round(priceNum * 100)) : 0;
      const origNum = Number(p.originalPrice);
      const origCents = p.originalPrice && Number.isFinite(origNum) ? Math.max(0, Math.round(origNum * 100)) : null;
      let discountPct = parseInt(String(p.discount || '0').replace(/[^\d]/g, ''), 10) || 0;
      if (discountPct <= 0 && origCents && origCents > priceCents) {
        discountPct = Math.round(((origCents - priceCents) / origCents) * 100);
      }
      discountPct = Math.min(95, Math.max(0, discountPct));
      const stockQty = p.stock !== undefined && Number.isFinite(Number(p.stock))
        ? Math.max(0, Math.round(Number(p.stock)))
        : (idx % 7 === 0 ? 5 : 24 + (idx % 12));
      const prodStatus = (p.inStock === false || stockQty <= 0 || p.status === 'out_of_stock') ? 'out_of_stock' : 'active';
      const isBest = (p.isBestseller || (p.collection || p.collections || []).includes('bestsellers')) ? 1 : 0;
      const isNew = p.isNew !== undefined ? (p.isNew ? 1 : 0) : (idx < 10 ? 1 : 0);
      const ratingNum = p.rating === null || p.rating === undefined ? 0 : Number(p.rating);
      const ratingVal = Number.isFinite(ratingNum) ? ratingNum : 0;
      const reviewsNum = parseInt(String(p.reviewsCount || 0), 10) || 0;

      await insertProd.run(
        p.id,
        slugify(p.id + '-' + p.name),
        p.name,
        p.subtitle || '',
        p.brandId,
        catId,
        p.subcategory || '',
        p.productType || '',
        JSON.stringify(p.collection || p.collections || []),
        p.description || '',
        JSON.stringify(p.benefits || []),
        p.howToUse || 'Apply evenly according to routine layering sequence.',
        p.routineStep || normCat,
        p.image || '',
        JSON.stringify(p.gallery && p.gallery.length ? p.gallery : [p.image]),
        JSON.stringify(p.sizes && p.sizes.length ? p.sizes : ['Standard']),
        JSON.stringify(p.shades || []),
        JSON.stringify(p.actives || []),
        JSON.stringify(p.fullIngredients || []),
        JSON.stringify(p.skinTypes || ['All Skin Types']),
        JSON.stringify(p.concerns || []),
        priceCents,
        discountPct > 0 ? priceCents : null,
        origCents,
        discountPct,
        stockQty,
        8,
        prodStatus,
        p.badge || '',
        isBest,
        isNew,
        ratingVal,
        reviewsNum,
        now,
        now
      );

      for (const st of p.skinTypes || []) {
        await insertSuit.run(p.id, 'skin_type', st);
      }
      for (const c of p.concerns || []) {
        await insertSuit.run(p.id, 'concern', c);
      }

      const haystack = [...(p.actives || []), ...(p.fullIngredients || []), p.name, p.subtitle].join(' ').toLowerCase();
      for (const ing of catalogIngs) {
        if ((ing.aliases || []).some(a => haystack.includes(a.toLowerCase()))) {
          await insertProdIng.run(p.id, ing.id);
        }
      }
    });

    // 5. Seed Demo Customer + Admin User (if not present)
    const customerId = 'usr-elena-vance';
    const existingCustomer = await tx.prepare('SELECT id FROM users WHERE email = ?').get('elena.vance@example.com');
    if (!existingCustomer) {
      await tx.prepare(`
        INSERT INTO users (id, name, email, password_hash, role, is_active, created_at, updated_at)
        VALUES (?, ?, ?, ?, 'customer', 1, ?, ?)
      `).run(customerId, 'Elena Vance', 'elena.vance@example.com', hashPassword('GloworaCustomer#2026'), now, now);

      await tx.prepare(`
        INSERT INTO user_profiles (user_id, shipping_address, phone, loyalty_points, streak, newsletter_opt_in, updated_at)
        VALUES (?, ?, ?, 340, 18, 1, ?)
      `).run(customerId, '452 MG Road, Indiranagar, Bengaluru, KA 560038', '+91 98450 11223', now);

      await tx.prepare(`
        INSERT INTO skin_preferences (user_id, skin_type, barrier_score, concerns_json, ingredient_prefs_json, avoid_ingredients_json, updated_at)
        VALUES (?, 'Combination', 82, ?, ?, ?, ?)
      `).run(
        customerId,
        JSON.stringify(['Dryness & Dehydration', 'Dullness & Lack of Glow']),
        JSON.stringify(['Niacinamide', 'Hyaluronic Acid', 'Ceramides']),
        JSON.stringify([]),
        now
      );

      // Default AM/PM routines for Elena
      await tx.prepare(`INSERT INTO routines (id, user_id, period, title, updated_at) VALUES (?, ?, 'am', 'Morning Protection Routine', ?)`)
        .run('rtn-elena-am', customerId, now);
      await tx.prepare(`INSERT INTO routines (id, user_id, period, title, updated_at) VALUES (?, ?, 'pm', 'Evening Recovery Routine', ?)`)
        .run('rtn-elena-pm', customerId, now);

      const amSeed = [
        ['prod-cerave-cleanser', 'Cleanse', '60s', 'Gentle ceramide cleanse without stripping acid mantle'],
        ['prod-klairs-toner', 'Balance', '30s', 'Restores skin pH 5.5 and infuses botanical hydration'],
        ['prod-cosrx-snail', 'Treat', '45s', '96.3% snail secretion filtrate for cellular barrier repair'],
        ['prod-laneige-cream', 'Nourish', '30s', 'Water-bank blue hyaluronic acid moisture seal'],
        ['prod-boj-sun', 'Defend', '60s', 'Broad spectrum SPF 50+ PA++++ UV protection']
      ];
      amSeed.forEach(async ([pid, label, dur, purpose], i) => {
        const prod = await tx.prepare('SELECT id, how_to_use FROM products WHERE id = ?').get(pid);
        if (prod) {
          await tx.prepare(`
            INSERT INTO routine_items (id, routine_id, product_id, step_order, step_label, duration, purpose, usage_note)
            VALUES (?, 'rtn-elena-am', ?, ?, ?, ?, ?, ?)
          `).run(`rit-am-${i + 1}`, pid, i + 1, label, dur, purpose, prod.how_to_use);
        }
      });

      const pmSeed = [
        ['prod-cetaphil-cleanser', 'Cleanse', '90s', 'Gently dissolves daily pollution and SPF'],
        ['prod-paula-bha', 'Exfoliate', '60s', '2% BHA clarifies pores 2-3x weekly'],
        ['prod-caudalie-serum', 'Deep Serum', '45s', 'Viniferine luminosity care'],
        ['prod-drjart-ceramide', 'Barrier Coat', '45s', '5-Ceramide barrier recovery'],
        ['prod-laneige-lip', 'Lip Treatment', '30s', 'Overnight lip moisture seal']
      ];
      pmSeed.forEach(async ([pid, label, dur, purpose], i) => {
        const prod = await tx.prepare('SELECT id, how_to_use FROM products WHERE id = ?').get(pid);
        if (prod) {
          await tx.prepare(`
            INSERT INTO routine_items (id, routine_id, product_id, step_order, step_label, duration, purpose, usage_note)
            VALUES (?, 'rtn-elena-pm', ?, ?, ?, ?, ?, ?)
          `).run(`rit-pm-${i + 1}`, pid, i + 1, label, dur, purpose, prod.how_to_use);
        }
      });

      // Seed Wishlist & Cart items for Elena
      const wishNow = now;
      await tx.prepare(`INSERT OR IGNORE INTO wishlists (user_id, product_id, created_at) VALUES (?, 'prod-ordinary-niacinamide', ?)`).run(customerId, wishNow);
      await tx.prepare(`INSERT OR IGNORE INTO wishlists (user_id, product_id, created_at) VALUES (?, 'prod-drjart-ceramide', ?)`).run(customerId, wishNow);

      await tx.prepare(`INSERT INTO carts (id, user_id, promo_code, discount_percent, updated_at) VALUES ('cart-elena', ?, NULL, 0, ?)`)
        .run(customerId, now);
      await tx.prepare(`INSERT INTO cart_items (id, cart_id, product_id, size, quantity) VALUES ('ci-elena-1', 'cart-elena', 'prod-cosrx-snail', '100ml', 1)`)
        .run();

      // Seed initial review from Elena
      await tx.prepare(`
        INSERT INTO reviews (id, product_id, user_id, order_id, rating, title, comment, verified_purchase, status, created_at)
        VALUES ('rev-seed-1', 'prod-cosrx-snail', ?, NULL, 5, 'Restored my compromised barrier in 10 days', 'My cheeks used to flake after exfoliating. Layering two pumps of Snail 96 Mucin immediately calmed my redness.', 0, 'approved', '2026-10-25T12:00:00.000Z')
      `).run(customerId);
    }

    // 6. Seed Admin Account
    const adminEmail = config.SEED_ADMIN_EMAIL.toLowerCase();
    const existingAdmin = await tx.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
    if (!existingAdmin) {
      const adminId = 'usr-glowora-admin';
      await tx.prepare(`
        INSERT INTO users (id, name, email, password_hash, role, is_active, created_at, updated_at)
        VALUES (?, 'Dear Skin Administrator', ?, ?, 'admin', 1, ?, ?)
      `).run(adminId, adminEmail, hashPassword(config.SEED_ADMIN_PASSWORD), now, now);

      await tx.prepare(`
        INSERT INTO user_profiles (user_id, shipping_address, phone, loyalty_points, streak, newsletter_opt_in, updated_at)
        VALUES (?, 'Dear Skin HQ', '', 0, 0, 0, ?)
      `).run(adminId, now);

      await tx.prepare(`
        INSERT INTO skin_preferences (user_id, skin_type, barrier_score, concerns_json, ingredient_prefs_json, avoid_ingredients_json, updated_at)
        VALUES (?, 'Normal', 90, '[]', '[]', '[]', ?)
      `).run(adminId, now);
    }

    // 7. Seed Collections & Store Settings
    const upsertCol = tx.prepare(`
      INSERT OR IGNORE INTO collections (id, name, tagline, description, banner_img, accent, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of GLOWORA_DATA.collections || []) {
      await upsertCol.run(
        c.id,
        c.name || c.id,
        c.tagline || '',
        c.desc || '',
        c.bannerImg || '',
        c.accent || '#F3DDE0',
        now,
        now
      );
    }

    const upsertSetting = tx.prepare(`INSERT OR IGNORE INTO store_settings (key, value, updated_at) VALUES (?, ?, ?)`);
    await upsertSetting.run('store_name', 'Dear Skin', now);
    await upsertSetting.run('support_email', 'concierge@glowora.com', now);
    await upsertSetting.run('free_shipping_threshold', '35', now);
    await upsertSetting.run('promo_banner_text', 'Complimentary Deluxe K-Beauty Minis on orders over $65 • Free Carbon-Neutral Express Shipping', now);
    await tx.prepare(`
      INSERT INTO store_settings (key, value, updated_at) VALUES ('seed_version', '2026-12-07', ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
    `).run(now);
  });
}

if (require.main === module) {
  seedDatabase()
    .then(() => { console.log('Dear Skin database seeded cleanly.'); process.exit(0); })
    .catch(err => { console.error('Seed failed:', err); process.exit(1); });
}

module.exports = { seedDatabase, CATEGORY_DEFINITIONS, normalizeCategoryName };
