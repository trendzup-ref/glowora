const { getDb, withTransaction } = require('./connection');

const MIGRATIONS = [
  {
    version: 1,
    name: 'initial_glowora_schema',
    up: `
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
        is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash TEXT NOT NULL UNIQUE,
        expires_at TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS password_resets (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash TEXT NOT NULL UNIQUE,
        expires_at TEXT NOT NULL,
        used_at TEXT,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS user_profiles (
        user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        shipping_address TEXT NOT NULL DEFAULT '',
        phone TEXT NOT NULL DEFAULT '',
        loyalty_points INTEGER NOT NULL DEFAULT 100 CHECK (loyalty_points >= 0),
        streak INTEGER NOT NULL DEFAULT 1 CHECK (streak >= 0),
        newsletter_opt_in INTEGER NOT NULL DEFAULT 1 CHECK (newsletter_opt_in IN (0, 1)),
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS skin_preferences (
        user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        skin_type TEXT NOT NULL DEFAULT 'Combination',
        barrier_score INTEGER NOT NULL DEFAULT 80 CHECK (barrier_score BETWEEN 0 AND 100),
        concerns_json TEXT NOT NULL DEFAULT '[]',
        ingredient_prefs_json TEXT NOT NULL DEFAULT '[]',
        avoid_ingredients_json TEXT NOT NULL DEFAULT '[]',
        quiz_answers_json TEXT,
        quiz_completed_at TEXT,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE COLLATE NOCASE,
        slug TEXT NOT NULL UNIQUE,
        description TEXT NOT NULL DEFAULT '',
        display_order INTEGER NOT NULL DEFAULT 10,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS brands (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE COLLATE NOCASE,
        slug TEXT NOT NULL UNIQUE,
        origin TEXT NOT NULL DEFAULT '',
        tagline TEXT NOT NULL DEFAULT '',
        description TEXT NOT NULL DEFAULT '',
        logo_text TEXT NOT NULL DEFAULT '',
        hero_image TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        subtitle TEXT NOT NULL DEFAULT '',
        brand_id TEXT NOT NULL REFERENCES brands(id) ON DELETE RESTRICT,
        category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
        collection_tags_json TEXT NOT NULL DEFAULT '[]',
        description TEXT NOT NULL DEFAULT '',
        benefits_json TEXT NOT NULL DEFAULT '[]',
        how_to_use TEXT NOT NULL DEFAULT '',
        routine_step TEXT NOT NULL DEFAULT '',
        image_url TEXT NOT NULL DEFAULT '',
        gallery_json TEXT NOT NULL DEFAULT '[]',
        sizes_json TEXT NOT NULL DEFAULT '["Standard"]',
        actives_json TEXT NOT NULL DEFAULT '[]',
        full_ingredients_json TEXT NOT NULL DEFAULT '[]',
        skin_types_json TEXT NOT NULL DEFAULT '[]',
        concerns_json TEXT NOT NULL DEFAULT '[]',
        price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
        discount_price_cents INTEGER CHECK (discount_price_cents IS NULL OR discount_price_cents >= 0),
        original_price_cents INTEGER CHECK (original_price_cents IS NULL OR original_price_cents >= 0),
        discount_percent INTEGER NOT NULL DEFAULT 0 CHECK (discount_percent BETWEEN 0 AND 95),
        stock_qty INTEGER NOT NULL DEFAULT 25 CHECK (stock_qty >= 0),
        low_stock_threshold INTEGER NOT NULL DEFAULT 8 CHECK (low_stock_threshold >= 0),
        status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'draft', 'archived', 'out_of_stock')),
        is_bestseller INTEGER NOT NULL DEFAULT 0 CHECK (is_bestseller IN (0, 1)),
        is_new_arrival INTEGER NOT NULL DEFAULT 0 CHECK (is_new_arrival IN (0, 1)),
        rating_avg REAL NOT NULL DEFAULT 4.8,
        reviews_count INTEGER NOT NULL DEFAULT 0 CHECK (reviews_count >= 0),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS product_suitability (
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        suitability_type TEXT NOT NULL CHECK (suitability_type IN ('skin_type', 'concern')),
        value TEXT NOT NULL,
        PRIMARY KEY (product_id, suitability_type, value)
      );

      CREATE TABLE IF NOT EXISTS ingredients (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        short_name TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        aliases_json TEXT NOT NULL DEFAULT '[]',
        benefits TEXT NOT NULL DEFAULT '',
        best_time TEXT NOT NULL DEFAULT 'AM & PM',
        precautions TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS ingredient_compatibility (
        id TEXT PRIMARY KEY,
        ingredient_a_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
        ingredient_b_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
        level TEXT NOT NULL CHECK (level IN ('caution', 'note', 'synergy', 'compatible')),
        label TEXT NOT NULL,
        summary TEXT NOT NULL,
        guidance TEXT NOT NULL,
        UNIQUE (ingredient_a_id, ingredient_b_id)
      );

      CREATE TABLE IF NOT EXISTS product_ingredients (
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        ingredient_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
        role TEXT NOT NULL DEFAULT 'active',
        PRIMARY KEY (product_id, ingredient_id)
      );

      CREATE TABLE IF NOT EXISTS inventory_logs (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        delta INTEGER NOT NULL,
        new_stock INTEGER NOT NULL,
        reason TEXT NOT NULL,
        changed_by TEXT,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS routines (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        period TEXT NOT NULL CHECK (period IN ('am', 'pm')),
        title TEXT NOT NULL DEFAULT 'Daily Skincare Routine',
        updated_at TEXT NOT NULL,
        UNIQUE (user_id, period)
      );

      CREATE TABLE IF NOT EXISTS routine_items (
        id TEXT PRIMARY KEY,
        routine_id TEXT NOT NULL REFERENCES routines(id) ON DELETE CASCADE,
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        step_order INTEGER NOT NULL CHECK (step_order >= 1),
        step_label TEXT NOT NULL DEFAULT '',
        duration TEXT NOT NULL DEFAULT '45s',
        purpose TEXT NOT NULL DEFAULT '',
        usage_note TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS routine_tracking (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        track_date TEXT NOT NULL,
        period TEXT NOT NULL CHECK (period IN ('am', 'pm')),
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1)),
        completed_at TEXT,
        UNIQUE (user_id, track_date, period, product_id)
      );

      CREATE TABLE IF NOT EXISTS carts (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        promo_code TEXT,
        discount_percent INTEGER NOT NULL DEFAULT 0 CHECK (discount_percent BETWEEN 0 AND 95),
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS cart_items (
        id TEXT PRIMARY KEY,
        cart_id TEXT NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        size TEXT NOT NULL DEFAULT 'Standard',
        quantity INTEGER NOT NULL CHECK (quantity > 0),
        UNIQUE (cart_id, product_id, size)
      );

      CREATE TABLE IF NOT EXISTS wishlists (
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, product_id)
      );

      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        order_number TEXT NOT NULL UNIQUE,
        user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        shipping_address TEXT NOT NULL,
        city_zip TEXT NOT NULL,
        payment_method TEXT NOT NULL,
        payment_mode TEXT NOT NULL DEFAULT 'Test Mode',
        promo_code TEXT,
        discount_percent INTEGER NOT NULL DEFAULT 0,
        subtotal_cents INTEGER NOT NULL CHECK (subtotal_cents >= 0),
        discount_cents INTEGER NOT NULL DEFAULT 0 CHECK (discount_cents >= 0),
        shipping_cents INTEGER NOT NULL DEFAULT 0 CHECK (shipping_cents >= 0),
        total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
        status TEXT NOT NULL DEFAULT 'Confirmed' CHECK (status IN ('Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled')),
        tracking_number TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS order_items (
        id TEXT PRIMARY KEY,
        order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
        product_name TEXT NOT NULL,
        brand_name TEXT NOT NULL,
        size TEXT NOT NULL DEFAULT 'Standard',
        quantity INTEGER NOT NULL CHECK (quantity > 0),
        unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0),
        line_total_cents INTEGER NOT NULL CHECK (line_total_cents >= 0),
        image_url TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        order_id TEXT REFERENCES orders(id) ON DELETE SET NULL,
        rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
        title TEXT NOT NULL,
        comment TEXT NOT NULL,
        verified_purchase INTEGER NOT NULL DEFAULT 0 CHECK (verified_purchase IN (0, 1)),
        status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('approved', 'pending', 'hidden')),
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand_id);
      CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
      CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
      CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
      CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
      CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);
      CREATE UNIQUE INDEX IF NOT EXISTS idx_reviews_user_product_unique ON reviews(user_id, product_id);
      CREATE INDEX IF NOT EXISTS idx_routine_tracking_date ON routine_tracking(user_id, track_date);
    `
  },
  {
    version: 2,
    name: '002_user_rewards',
    up: `
      CREATE TABLE IF NOT EXISTS user_rewards (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        reward_key TEXT NOT NULL UNIQUE,
        prize_id TEXT NOT NULL,
        prize_name TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        coupon_code TEXT NOT NULL UNIQUE,
        status TEXT NOT NULL DEFAULT 'Claimed' CHECK (status IN ('Won', 'Pending Login', 'Claimed')),
        claimed_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_user_rewards_user ON user_rewards(user_id);
    `
  },
  {
    version: 3,
    name: '003_product_makeup_metadata',
    up: `
      ALTER TABLE products ADD COLUMN subcategory TEXT NOT NULL DEFAULT '';
      ALTER TABLE products ADD COLUMN product_type TEXT NOT NULL DEFAULT '';
      ALTER TABLE products ADD COLUMN shades_json TEXT NOT NULL DEFAULT '[]';
      ALTER TABLE products ADD COLUMN badge TEXT NOT NULL DEFAULT '';
    `
  },
  {
    version: 4,
    name: '004_collections_and_settings',
    up: `
      CREATE TABLE IF NOT EXISTS collections (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        tagline TEXT NOT NULL DEFAULT '',
        description TEXT NOT NULL DEFAULT '',
        banner_img TEXT NOT NULL DEFAULT '',
        accent TEXT NOT NULL DEFAULT '#F3DDE0',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS store_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL DEFAULT '',
        updated_at TEXT NOT NULL
      );
    `
  },
  {
    version: 5,
    name: '005_user_security_questions',
    up: `
      CREATE TABLE IF NOT EXISTS user_security_questions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        question_order INTEGER NOT NULL CHECK (question_order IN (1, 2)),
        question_text TEXT NOT NULL,
        answer_hash TEXT NOT NULL,
        created_at TEXT NOT NULL,
        UNIQUE(user_id, question_order)
      );
      CREATE INDEX IF NOT EXISTS idx_user_sec_q_user ON user_security_questions(user_id);
    `
  },
  {
    version: 6,
    name: '006_customer_enquiries',
    up: `
      CREATE TABLE IF NOT EXISTS enquiries (
        id TEXT PRIMARY KEY,
        customer_name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL DEFAULT '',
        subject TEXT NOT NULL DEFAULT 'General Skincare Enquiry',
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'REPLIED', 'RESOLVED')),
        admin_response TEXT NOT NULL DEFAULT '',
        internal_notes TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
      CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries(created_at DESC);
    `
  },
  {
    version: 7,
    name: '007_razorpay_payments',
    up: `
      ALTER TABLE orders ADD COLUMN phone TEXT NOT NULL DEFAULT '';
      ALTER TABLE orders ADD COLUMN tax_cents INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE orders ADD COLUMN payment_status TEXT NOT NULL DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Processing', 'Paid', 'Failed', 'Cancelled', 'Refunded'));

      UPDATE orders SET payment_status = 'Refunded' WHERE status = 'Cancelled';
      UPDATE orders SET payment_status = 'Paid' WHERE status != 'Cancelled' AND payment_method != 'cod';

      CREATE TABLE IF NOT EXISTS payments (
        id TEXT PRIMARY KEY,
        order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
        gateway TEXT NOT NULL DEFAULT 'razorpay',
        razorpay_order_id TEXT UNIQUE,
        razorpay_payment_id TEXT UNIQUE,
        razorpay_signature TEXT NOT NULL DEFAULT '',
        amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
        currency TEXT NOT NULL DEFAULT 'INR',
        payment_method TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Processing', 'Paid', 'Failed', 'Cancelled', 'Refunded')),
        failure_reason TEXT NOT NULL DEFAULT '',
        verified_at TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_payments_order ON payments(order_id);
      CREATE INDEX IF NOT EXISTS idx_payments_rzp_order ON payments(razorpay_order_id);
      CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);

      CREATE TABLE IF NOT EXISTS webhook_events (
        id TEXT PRIMARY KEY,
        event_id TEXT UNIQUE,
        event_type TEXT NOT NULL,
        razorpay_order_id TEXT,
        razorpay_payment_id TEXT,
        payload_hash TEXT NOT NULL,
        processed_at TEXT NOT NULL
      );
    `
  },
  {
    version: 8,
    name: '008_paypal_payments',
    up: `
      ALTER TABLE payments ADD COLUMN paypal_order_id TEXT;
      ALTER TABLE payments ADD COLUMN paypal_capture_id TEXT;

      CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_paypal_order
        ON payments(paypal_order_id) WHERE paypal_order_id IS NOT NULL;
      CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_paypal_capture
        ON payments(paypal_capture_id) WHERE paypal_capture_id IS NOT NULL;
    `
  },
  {
    version: 9,
    name: '009_uploaded_assets',
    up: `
      CREATE TABLE IF NOT EXISTS uploaded_assets (
        id TEXT PRIMARY KEY,
        filename TEXT NOT NULL,
        mime_type TEXT NOT NULL,
        data_base64 TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `
  }
];

function adaptMigrationSqlForPostgres(sql) {
  return String(sql || '')
    .replace(/\s+COLLATE\s+NOCASE/gi, '')
    .replace(/ALTER\s+TABLE\s+(\w+)\s+ADD\s+COLUMN\s+(?!IF\s+NOT\s+EXISTS)/gi, 'ALTER TABLE $1 ADD COLUMN IF NOT EXISTS ');
}

async function runMigrations(db = getDb()) {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL
    );
  `);

  const appliedRows = await db.prepare('SELECT version FROM schema_migrations').all();
  const applied = new Set(appliedRows.map(r => Number(r.version)));

  for (const mig of MIGRATIONS) {
    if (!applied.has(mig.version)) {
      const migSql = db.isPostgres ? adaptMigrationSqlForPostgres(mig.up) : mig.up;
      await withTransaction(db, async (tx) => {
        await tx.exec(migSql);
        await tx.prepare('INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)')
          .run(mig.version, mig.name, new Date().toISOString());
      });
    }
  }
}

if (require.main === module) {
  runMigrations()
    .then(() => {
      console.log('Glowora database migrations applied successfully.');
      process.exit(0);
    })
    .catch(err => {
      console.error('Migration failed:', err);
      process.exit(1);
    });
}

module.exports = { runMigrations };
