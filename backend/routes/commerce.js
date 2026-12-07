const { withTransaction } = require('../db/connection');
const { generateOpaqueToken, createRateLimiter, getClientIp, readJsonBody, sendJson, isValidEmail } = require('../security');
const { requireAuth } = require('../middleware/auth');
const { getProductById } = require('../services/catalogService');

const orderRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 15 });
const enquiryRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 10 });

function resolvePromoDiscount(codeRaw) {
  const c = String(codeRaw || '').trim().toUpperCase();
  if (!c) return { valid: false, code: null, percent: 0, freeShip: false };
  if (c === 'GLOW15' || c.startsWith('GLOW-15OFF')) return { valid: true, code: c, percent: 15, freeShip: false };
  if (c.startsWith('GLOW-5OFF')) return { valid: true, code: c, percent: 5, freeShip: false };
  if (c.startsWith('GLOW-10OFF')) return { valid: true, code: c, percent: 10, freeShip: false };
  if (c.startsWith('GLOW-20OFF')) return { valid: true, code: c, percent: 20, freeShip: false };
  if (c.startsWith('GLOW-25VIP')) return { valid: true, code: c, percent: 25, freeShip: false };
  if (c === 'FREESHIP' || c.startsWith('GLOW-FREESHIP')) return { valid: true, code: c, percent: 0, freeShip: true };
  return { valid: false, code: c, percent: 0, freeShip: false };
}

async function getOrCreateUserCart(db, userId) {
  let cart = await db.prepare('SELECT * FROM carts WHERE user_id = ?').get(userId);
  if (!cart) {
    const id = 'cart-' + generateOpaqueToken(8);
    await db.prepare('INSERT INTO carts (id, user_id, promo_code, discount_percent, updated_at) VALUES (?, ?, NULL, 0, ?)')
      .run(id, userId, new Date().toISOString());
    cart = await db.prepare('SELECT * FROM carts WHERE id = ?').get(id);
  }
  return cart;
}

async function formatCartResponse(db, userId) {
  const cart = await getOrCreateUserCart(db, userId);
  const rows = await db.prepare(`
    SELECT ci.id AS cart_item_id, ci.product_id, ci.size, ci.quantity,
           p.name, p.price_cents, p.stock_qty, p.image_url, p.status,
           b.name AS brand_name
    FROM cart_items ci
    JOIN products p ON p.id = ci.product_id
    JOIN brands b ON b.id = p.brand_id
    WHERE ci.cart_id = ?
  `).all(cart.id);

  let subtotalCents = 0;
  const items = rows.map(r => {
    const lineCents = r.price_cents * r.quantity;
    subtotalCents += lineCents;
    return {
      cartItemId: r.cart_item_id,
      id: r.product_id,
      productId: r.product_id,
      name: r.name,
      brandName: r.brand_name,
      size: r.size,
      quantity: r.quantity,
      unitPrice: Number((r.price_cents / 100).toFixed(2)),
      lineTotal: Number((lineCents / 100).toFixed(2)),
      stock: r.stock_qty,
      status: r.status,
      image: r.image_url
    };
  });

  const promo = resolvePromoDiscount(cart.promo_code);
  const discountCents = Math.round(subtotalCents * ((promo.percent || 0) / 100));
  const afterDiscount = Math.max(0, subtotalCents - discountCents);
  const shippingCents = subtotalCents === 0 ? 0 : (afterDiscount >= 5000 || promo.freeShip ? 0 : 800);
  const totalCents = afterDiscount + shippingCents;

  return {
    items,
    promoCode: promo.valid ? promo.code : null,
    discountPercent: promo.valid ? promo.percent : 0,
    subtotal: Number((subtotalCents / 100).toFixed(2)),
    discount: Number((discountCents / 100).toFixed(2)),
    shipping: Number((shippingCents / 100).toFixed(2)),
    total: Number((totalCents / 100).toFixed(2))
  };
}

async function recalculateProductRating(db, productId) {
  const agg = await db.prepare(`
    SELECT COUNT(*) AS cnt, COALESCE(AVG(rating), 0) AS avg_rating
    FROM reviews
    WHERE product_id = ? AND status = 'approved'
  `).get(productId);

  const cnt = Number(agg.cnt || 0);
  const avg = cnt > 0 ? Number(Number(agg.avg_rating).toFixed(2)) : 4.8;
  await db.prepare('UPDATE products SET reviews_count = ?, rating_avg = ?, updated_at = ? WHERE id = ?')
    .run(cnt, avg, new Date().toISOString(), productId);
}

async function handleCommerceRoutes(req, res, pathname, urlObj, db) {
  // POST /api/newsletter
  if (req.method === 'POST' && pathname === '/api/newsletter') {
    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' });
    }
    const existing = await db.prepare('SELECT id FROM newsletter_subscribers WHERE email = ?').get(email);
    if (!existing) {
      await db.prepare('INSERT INTO newsletter_subscribers (id, email, created_at) VALUES (?, ?, ?)')
        .run('nl-' + generateOpaqueToken(8), email, new Date().toISOString());
    }
    return sendJson(res, 200, {
      message: 'Subscribed to Dear Skin Collective updates.',
      alreadySubscribed: Boolean(existing)
    });
  }

  // POST /api/enquiries (public customer enquiry submission)
  if (req.method === 'POST' && pathname === '/api/enquiries') {
    const ip = getClientIp(req);
    if (!enquiryRateLimit(`enq:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many enquiries submitted. Please wait a minute and try again.' });
    }

    const body = await readJsonBody(req);
    const customerName = String(body.name || '').trim().slice(0, 120);
    const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
    const phone = String(body.phone || '').trim().slice(0, 32);
    const subject = String(body.subject || 'General Skincare Enquiry').trim().slice(0, 160) || 'General Skincare Enquiry';
    const message = String(body.message || '').trim().slice(0, 3000);

    if (customerName.length < 2) {
      return sendJson(res, 400, { error: 'Please enter your full name (at least 2 characters).' });
    }
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'Please provide a valid email address.' });
    }
    if (message.length < 2) {
      return sendJson(res, 400, { error: 'Please enter your enquiry message (at least 2 characters).' });
    }

    const id = 'enq-' + generateOpaqueToken(6);
    const now = new Date().toISOString();
    await db.prepare(`
      INSERT INTO enquiries (id, customer_name, email, phone, subject, message, status, admin_response, internal_notes, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 'NEW', '', '', ?, ?)
    `).run(id, customerName, email, phone, subject, message, now, now);

    return sendJson(res, 201, {
      message: 'Your enquiry has been sent! Our skincare concierge will respond within 4 hours.',
      enquiryId: id,
      status: 'NEW',
      createdAt: now
    });
  }

  // GET /api/products/:id/reviews (public read of approved reviews)
  if (req.method === 'GET' && /^\/api\/products\/[^/]+\/reviews$/.test(pathname)) {
    const prodId = decodeURIComponent(pathname.split('/')[3]);
    const prod = await getProductById(db, prodId, false);
    if (!prod) return sendJson(res, 404, { error: 'Product not found.' });

    const reviews = ((await db.prepare(`
      SELECT r.*, u.name AS author_name
      FROM reviews r
      JOIN users u ON u.id = r.user_id
      WHERE r.product_id = ? AND r.status = 'approved'
      ORDER BY r.created_at DESC
    `).all(prodId))).map(r => ({
      id: r.id,
      productId: r.product_id,
      rating: r.rating,
      title: r.title,
      comment: r.comment,
      verifiedPurchase: Boolean(r.verified_purchase),
      createdAt: r.created_at,
      authorName: r.author_name
    }));

    return sendJson(res, 200, { reviews, averageRating: prod.rating, reviewsCount: prod.reviewsCount });
  }

  // POST /api/products/:id/reviews (logged-in users only)
  if (req.method === 'POST' && /^\/api\/products\/[^/]+\/reviews$/.test(pathname)) {
    if (!requireAuth(req, res)) return true;
    const prodId = decodeURIComponent(pathname.split('/')[3]);
    const prod = await getProductById(db, prodId, false);
    if (!prod) return sendJson(res, 404, { error: 'Product not found.' });

    const body = await readJsonBody(req);
    const rating = parseInt(body.rating, 10);
    const title = String(body.title || '').trim();
    const comment = String(body.comment || '').trim();

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return sendJson(res, 400, { error: 'Please select a star rating from 1 to 5.' });
    }
    if (title.length < 3 || comment.length < 10) {
      return sendJson(res, 400, { error: 'Please provide a headline (min 3 chars) and review comment (min 10 chars).' });
    }

    const existing = await db.prepare('SELECT id FROM reviews WHERE user_id = ? AND product_id = ?').get(req.user.id, prodId);
    if (existing) {
      return sendJson(res, 409, { error: 'You have already reviewed this product.' });
    }

    const purchasedOrder = await db.prepare(`
      SELECT o.id FROM orders o
      JOIN order_items oi ON oi.order_id = o.id
      WHERE o.user_id = ? AND oi.product_id = ? AND o.status != 'Cancelled'
      ORDER BY o.created_at DESC LIMIT 1
    `).get(req.user.id, prodId);

    const reviewId = 'rev-' + generateOpaqueToken(8);
    const now = new Date().toISOString();

    await withTransaction(db, async (tx) => {
      await tx.prepare(`
        INSERT INTO reviews (id, product_id, user_id, order_id, rating, title, comment, verified_purchase, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'approved', ?)
      `).run(
        reviewId,
        prodId,
        req.user.id,
        purchasedOrder ? purchasedOrder.id : null,
        rating,
        title,
        comment,
        purchasedOrder ? 1 : 0,
        now
      );
      await recalculateProductRating(db, prodId);
    });

    const updatedProd = await getProductById(db, prodId, false);
    return sendJson(res, 201, {
      message: 'Review submitted cleanly.',
      reviewId,
      averageRating: updatedProd.rating,
      reviewsCount: updatedProd.reviewsCount
    });
  }

  // CART ROUTES (protected)
  if (pathname.startsWith('/api/cart')) {
    if (!requireAuth(req, res)) return true;

    if (req.method === 'GET' && pathname === '/api/cart') {
      return sendJson(res, 200, await formatCartResponse(db, req.user.id));
    }

    if (req.method === 'POST' && pathname === '/api/cart/items') {
      const body = await readJsonBody(req);
      const productId = String(body.productId || '');
      const size = String(body.size || 'Standard').trim() || 'Standard';
      const qtyToAdd = Math.max(1, parseInt(body.quantity, 10) || 1);

      const prod = await db.prepare("SELECT * FROM products WHERE id = ? AND status = 'active'").get(productId);
      if (!prod) return sendJson(res, 404, { error: 'Product not found or unavailable.' });

      const cart = await getOrCreateUserCart(db, req.user.id);
      const existing = await db.prepare('SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ? AND size = ?')
        .get(cart.id, productId, size);
      const targetQty = (existing ? existing.quantity : 0) + qtyToAdd;

      if (targetQty > prod.stock_qty) {
        return sendJson(res, 400, { error: `Only ${prod.stock_qty} unit(s) available in stock for ${prod.name}.` });
      }

      if (existing) {
        await db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(targetQty, existing.id);
      } else {
        await db.prepare('INSERT INTO cart_items (id, cart_id, product_id, size, quantity) VALUES (?, ?, ?, ?, ?)')
          .run('ci-' + generateOpaqueToken(8), cart.id, productId, size, qtyToAdd);
      }
      await db.prepare('UPDATE carts SET updated_at = ? WHERE id = ?').run(new Date().toISOString(), cart.id);

      return sendJson(res, 200, await formatCartResponse(db, req.user.id));
    }

    if (req.method === 'PATCH' && pathname === '/api/cart/items') {
      const body = await readJsonBody(req);
      const productId = String(body.productId || '');
      const size = String(body.size || 'Standard').trim() || 'Standard';
      const qty = parseInt(body.quantity, 10);

      const cart = await getOrCreateUserCart(db, req.user.id);
      if (!Number.isFinite(qty) || qty <= 0) {
        await db.prepare('DELETE FROM cart_items WHERE cart_id = ? AND product_id = ? AND size = ?').run(cart.id, productId, size);
      } else {
        const prod = await db.prepare('SELECT stock_qty, name FROM products WHERE id = ?').get(productId);
        if (!prod) return sendJson(res, 404, { error: 'Product not found.' });
        if (qty > prod.stock_qty) {
          return sendJson(res, 400, { error: `Only ${prod.stock_qty} unit(s) left for ${prod.name}.` });
        }
        await db.prepare('UPDATE cart_items SET quantity = ? WHERE cart_id = ? AND product_id = ? AND size = ?')
          .run(qty, cart.id, productId, size);
      }
      await db.prepare('UPDATE carts SET updated_at = ? WHERE id = ?').run(new Date().toISOString(), cart.id);
      return sendJson(res, 200, await formatCartResponse(db, req.user.id));
    }

    if (req.method === 'DELETE' && pathname === '/api/cart/items') {
      const body = await readJsonBody(req);
      const productId = String(body.productId || urlObj.searchParams.get('productId') || '');
      const size = String(body.size || urlObj.searchParams.get('size') || 'Standard');
      const cart = await getOrCreateUserCart(db, req.user.id);
      await db.prepare('DELETE FROM cart_items WHERE cart_id = ? AND product_id = ? AND size = ?').run(cart.id, productId, size);
      return sendJson(res, 200, await formatCartResponse(db, req.user.id));
    }

    if (req.method === 'POST' && pathname === '/api/cart/promo') {
      const body = await readJsonBody(req);
      const cart = await getOrCreateUserCart(db, req.user.id);
      if (!body.code) {
        await db.prepare('UPDATE carts SET promo_code = NULL, discount_percent = 0, updated_at = ? WHERE id = ?')
          .run(new Date().toISOString(), cart.id);
        return sendJson(res, 200, await formatCartResponse(db, req.user.id));
      }
      const promo = resolvePromoDiscount(body.code);
      if (!promo.valid) {
        return sendJson(res, 400, { error: 'Invalid promo code. Try GLOW15, FREESHIP, or your Spin & Win reward code.' });
      }
      await db.prepare('UPDATE carts SET promo_code = ?, discount_percent = ?, updated_at = ? WHERE id = ?')
        .run(promo.code, promo.percent, new Date().toISOString(), cart.id);
      return sendJson(res, 200, await formatCartResponse(db, req.user.id));
    }
  }

  // WISHLIST ROUTES (protected)
  if (pathname.startsWith('/api/wishlist')) {
    if (!requireAuth(req, res)) return true;

    const getWishlistPayload = async () => {
      const ids = await db.prepare('SELECT product_id FROM wishlists WHERE user_id = ? ORDER BY created_at DESC')
        .all(req.user.id).map(r => r.product_id);
      const products = (await Promise.all(ids.map(id => getProductById(db, id, false)))).filter(Boolean);
      return { productIds: products.map(p => p.id), items: products };
    };

    if (req.method === 'GET' && pathname === '/api/wishlist') {
      return sendJson(res, 200, await getWishlistPayload());
    }

    if (req.method === 'POST' && /^\/api\/wishlist\/[^/]+$/.test(pathname)) {
      const prodId = decodeURIComponent(pathname.slice('/api/wishlist/'.length));
      const prod = await getProductById(db, prodId, false);
      if (!prod) return sendJson(res, 404, { error: 'Product not found.' });
      await db.prepare('INSERT OR IGNORE INTO wishlists (user_id, product_id, created_at) VALUES (?, ?, ?)')
        .run(req.user.id, prodId, new Date().toISOString());
      return sendJson(res, 200, await getWishlistPayload());
    }

    if (req.method === 'DELETE' && /^\/api\/wishlist\/[^/]+$/.test(pathname)) {
      const prodId = decodeURIComponent(pathname.slice('/api/wishlist/'.length));
      await db.prepare('DELETE FROM wishlists WHERE user_id = ? AND product_id = ?').run(req.user.id, prodId);
      return sendJson(res, 200, await getWishlistPayload());
    }
  }

  // ORDER ROUTES (protected)
  if (pathname.startsWith('/api/orders')) {
    if (!requireAuth(req, res)) return true;

    if (req.method === 'GET' && pathname === '/api/orders') {
      const orders = await Promise.all((await db.prepare(`
        SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC
      `).all(req.user.id)).map(async o => {
        const items = ((await db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id))).map(i => ({
          productId: i.product_id,
          name: i.product_name,
          brand: i.brand_name,
          size: i.size,
          qty: i.quantity,
          price: Number((i.unit_price_cents / 100).toFixed(2)),
          lineTotal: Number((i.line_total_cents / 100).toFixed(2)),
          img: i.image_url
        }));
        const latestPayment = await db.prepare(`
          SELECT * FROM payments WHERE order_id = ? ORDER BY created_at DESC LIMIT 1
        `).get(o.id);
        return {
          id: o.order_number,
          orderId: o.id,
          date: o.created_at.slice(0, 10),
          createdAt: o.created_at,
          customerName: o.customer_name,
          customerEmail: o.customer_email,
          phone: o.phone || '',
          shippingAddress: `${o.shipping_address}, ${o.city_zip}`,
          paymentMethod: (latestPayment && latestPayment.payment_method) || o.payment_method,
          paymentMode: o.payment_mode,
          paymentStatus: o.payment_status || (latestPayment ? latestPayment.status : 'Pending'),
          razorpayOrderId: latestPayment ? latestPayment.razorpay_order_id : null,
          razorpayPaymentId: latestPayment ? latestPayment.razorpay_payment_id : null,
          paypalOrderId: latestPayment ? latestPayment.paypal_order_id : null,
          paypalCaptureId: latestPayment ? latestPayment.paypal_capture_id : null,
          paymentCurrency: latestPayment ? latestPayment.currency : 'USD',
          paymentAmountInr: (latestPayment && latestPayment.currency === 'INR') ? Number((latestPayment.amount_cents / 100).toFixed(2)) : null,
          promoCode: o.promo_code,
          subtotal: Number((o.subtotal_cents / 100).toFixed(2)),
          discount: Number((o.discount_cents / 100).toFixed(2)),
          shipping: Number((o.shipping_cents / 100).toFixed(2)),
          tax: Number(((o.tax_cents || 0) / 100).toFixed(2)),
          total: Number((o.total_cents / 100).toFixed(2)),
          status: o.status,
          trackingNumber: o.tracking_number,
          items
        };
      }));
      return sendJson(res, 200, { orders });
    }

    if (req.method === 'GET' && /^\/api\/orders\/[^/]+$/.test(pathname)) {
      const orderRef = decodeURIComponent(pathname.slice('/api/orders/'.length));
      const o = await db.prepare('SELECT * FROM orders WHERE (id = ? OR order_number = ?) AND user_id = ?')
        .get(orderRef, orderRef, req.user.id);
      if (!o) return sendJson(res, 404, { error: 'Order not found.' });
      const items = await db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id);
      return sendJson(res, 200, { order: o, items });
    }

    if (req.method === 'POST' && pathname === '/api/orders') {
      const ip = getClientIp(req);
      if (!orderRateLimit(`ord:${req.user.id}:${ip}`).allowed) {
        return sendJson(res, 429, { error: 'Too many order submissions. Please wait a moment.' });
      }

      const body = await readJsonBody(req);
      const customerName = String(body.customerName || req.user.name || '').trim();
      const customerEmail = String(body.customerEmail || req.user.email || '').trim().toLowerCase();
      const shippingAddress = String(body.shippingAddress || '').trim();
      const cityZip = String(body.cityZip || '').trim();
      const paymentMethod = String(body.paymentMethod || 'cod').trim();

      if (customerName.length < 2) return sendJson(res, 400, { error: 'Recipient full name is required.' });
      if (!isValidEmail(customerEmail)) return sendJson(res, 400, { error: 'Valid email address is required.' });
      if (shippingAddress.length < 5) return sendJson(res, 400, { error: 'Complete street address is required.' });
      if (cityZip.length < 3) return sendJson(res, 400, { error: 'City and postal code are required.' });

      if (paymentMethod === 'test-card') {
        const cardDigits = String(body.cardNumber || '').replace(/\D/g, '');
        const expiry = String(body.cardExpiry || '').trim();
        const cvv = String(body.cardCvv || '').trim();
        if (cardDigits.length < 13 || cardDigits.length > 19) {
          return sendJson(res, 400, { error: 'Please enter a valid 13â€“19 digit test card number.' });
        }
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
          return sendJson(res, 400, { error: 'Please enter expiry in MM/YY format.' });
        }
        if (!/^\d{3,4}$/.test(cvv)) {
          return sendJson(res, 400, { error: 'Please enter a valid 3 or 4 digit security code.' });
        }
      }

      const paymentModeLabel = paymentMethod === 'cod'
        ? 'Cash on Delivery (COD)'
        : 'Test Payment Simulation (No Real Charge)';

      let createdOrder = null;
      try {
        createdOrder = await withTransaction(db, async (tx) => {
          // Use server cart items, or accept explicit line items synced right before checkout
          const cart = await getOrCreateUserCart(db, req.user.id);
          let rawLines = [];
          if (Array.isArray(body.items) && body.items.length > 0) {
            rawLines = body.items.map(i => ({
              productId: String(i.productId || i.id || ''),
              size: String(i.size || 'Standard'),
              quantity: Math.max(1, parseInt(i.quantity, 10) || 1)
            }));
          } else {
            rawLines = await tx.prepare('SELECT product_id AS productId, size, quantity FROM cart_items WHERE cart_id = ?')
              .all(cart.id);
          }

          if (rawLines.length === 0) {
            const err = new Error('Your shopping bag is empty.');
            err.statusCode = 400;
            throw err;
          }

          let subtotalCents = 0;
          const validatedItems = [];

          for (const line of rawLines) {
            const prod = await tx.prepare(`
              SELECT p.*, b.name AS brand_name
              FROM products p JOIN brands b ON b.id = p.brand_id
              WHERE p.id = ? AND p.status = 'active'
            `).get(line.productId);

            if (!prod) {
              const err = new Error(`Product "${line.productId}" is no longer available.`);
              err.statusCode = 400;
              throw err;
            }
            if (prod.stock_qty < line.quantity) {
              const err = new Error(`Insufficient stock for "${prod.name}" (available: ${prod.stock_qty}, requested: ${line.quantity}).`);
              err.statusCode = 409;
              throw err;
            }

            const newStock = prod.stock_qty - line.quantity;
            const nextStatus = newStock === 0 ? 'out_of_stock' : prod.status;
            await tx.prepare('UPDATE products SET stock_qty = ?, status = ?, updated_at = ? WHERE id = ?')
              .run(newStock, nextStatus, new Date().toISOString(), prod.id);

            await tx.prepare(`
              INSERT INTO inventory_logs (id, product_id, delta, new_stock, reason, changed_by, created_at)
              VALUES (?, ?, ?, ?, 'customer_order', ?, ?)
            `).run('inv-' + generateOpaqueToken(8), prod.id, -line.quantity, newStock, req.user.id, new Date().toISOString());

            const lineTotalCents = prod.price_cents * line.quantity;
            subtotalCents += lineTotalCents;

            validatedItems.push({
              productId: prod.id,
              productName: prod.name,
              brandName: prod.brand_name,
              size: line.size,
              quantity: line.quantity,
              unitPriceCents: prod.price_cents,
              lineTotalCents,
              imageUrl: prod.image_url
            });
          }

          const promo = resolvePromoDiscount(body.promoCode || cart.promo_code);
          const discountCents = promo.valid ? Math.round(subtotalCents * (promo.percent / 100)) : 0;
          const afterDiscount = Math.max(0, subtotalCents - discountCents);
          const shippingCents = afterDiscount >= 5000 || (promo.valid && promo.freeShip) ? 0 : 800;
          const totalCents = afterDiscount + shippingCents;

          const now = new Date().toISOString();
          const orderId = 'ord-' + generateOpaqueToken(10);
          const orderNum = 'GW-' + Math.floor(10000 + Math.random() * 89999);
          const trackingNum = `GLW-${Math.floor(1000 + Math.random() * 8999)}-EXP`;

          await tx.prepare(`
            INSERT INTO orders (
              id, order_number, user_id, customer_name, customer_email, shipping_address, city_zip,
              payment_method, payment_mode, promo_code, discount_percent,
              subtotal_cents, discount_cents, shipping_cents, total_cents,
              status, tracking_number, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmed', ?, ?, ?)
          `).run(
            orderId,
            orderNum,
            req.user.id,
            customerName,
            customerEmail,
            shippingAddress,
            cityZip,
            paymentMethod,
            paymentModeLabel,
            promo.valid ? promo.code : null,
            promo.valid ? promo.percent : 0,
            subtotalCents,
            discountCents,
            shippingCents,
            totalCents,
            trackingNum,
            now,
            now
          );

          const insertItem = tx.prepare(`
            INSERT INTO order_items (id, order_id, product_id, product_name, brand_name, size, quantity, unit_price_cents, line_total_cents, image_url)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);
          for (const vi of validatedItems) {
            await insertItem.run(
              'oi-' + generateOpaqueToken(8),
              orderId,
              vi.productId,
              vi.productName,
              vi.brandName,
              vi.size,
              vi.quantity,
              vi.unitPriceCents,
              vi.lineTotalCents,
              vi.imageUrl
            );
          }

          // Clear cart and award loyalty points
          await tx.prepare('DELETE FROM cart_items WHERE cart_id = ?').run(cart.id);
          await tx.prepare('UPDATE carts SET promo_code = NULL, discount_percent = 0, updated_at = ? WHERE id = ?').run(now, cart.id);
          const earnedPoints = Math.max(5, Math.round(totalCents / 100));
          await tx.prepare('UPDATE user_profiles SET loyalty_points = loyalty_points + ?, updated_at = ? WHERE user_id = ?')
            .run(earnedPoints, now, req.user.id);

          return {
            id: orderNum,
            orderId,
            date: now.slice(0, 10),
            customerName,
            customerEmail,
            shippingAddress: `${shippingAddress}, ${cityZip}`,
            paymentMethod,
            paymentMode: paymentModeLabel,
            promoCode: promo.valid ? promo.code : null,
            subtotal: Number((subtotalCents / 100).toFixed(2)),
            discount: Number((discountCents / 100).toFixed(2)),
            shipping: Number((shippingCents / 100).toFixed(2)),
            total: Number((totalCents / 100).toFixed(2)),
            status: 'Confirmed',
            trackingNumber: trackingNum,
            earnedPoints,
            items: validatedItems.map(vi => ({
              productId: vi.productId,
              name: vi.productName,
              brand: vi.brandName,
              size: vi.size,
              qty: vi.quantity,
              price: Number((vi.unitPriceCents / 100).toFixed(2)),
              img: vi.imageUrl
            }))
          };
        });
      } catch (err) {
        return sendJson(res, err.statusCode || 500, { error: err.message || 'Could not place order.' });
      }

      return sendJson(res, 201, {
        message: `Order ${createdOrder.id} confirmed cleanly.`,
        order: createdOrder
      });
    }
  }

  // SPIN & WIN REWARDS (protected per user account)
  if (pathname.startsWith('/api/rewards')) {
    if (!requireAuth(req, res)) return true;

    const listUserRewards = async () => await db.prepare(`
      SELECT id, reward_key AS rewardKey, prize_id AS prizeId, prize_name AS prizeName,
             description, coupon_code AS couponCode, status, claimed_at AS claimedAt
      FROM user_rewards
      WHERE user_id = ?
      ORDER BY claimed_at DESC
    `).all(req.user.id);

    if (req.method === 'GET' && pathname === '/api/rewards') {
      return sendJson(res, 200, { rewards: await listUserRewards() });
    }

    if (req.method === 'POST' && pathname === '/api/rewards/claim') {
      const body = await readJsonBody(req);
      const rewardKey = String(body.rewardKey || '').trim();
      const prizeId = String(body.prizeId || '').trim();
      const prizeName = String(body.prizeName || '').trim();
      const description = String(body.description || '').trim();
      const couponCode = String(body.couponCode || '').trim().toUpperCase();

      if (!rewardKey || !prizeId || !prizeName || !couponCode) {
        return sendJson(res, 400, { error: 'Missing required reward details.' });
      }

      try {
        const result = await withTransaction(db, async (tx) => {
          const existing = await tx.prepare('SELECT id FROM user_rewards WHERE reward_key = ? OR coupon_code = ?')
            .get(rewardKey, couponCode);
          if (existing) {
            const err = new Error('This reward has already been claimed.');
            err.statusCode = 409;
            throw err;
          }

          const id = 'rew-' + generateOpaqueToken(8);
          const now = new Date().toISOString();
          await tx.prepare(`
            INSERT INTO user_rewards (id, user_id, reward_key, prize_id, prize_name, description, coupon_code, status, claimed_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'Claimed', ?)
          `).run(id, req.user.id, rewardKey, prizeId, prizeName, description, couponCode, now);

          let loyaltyAdded = 0;
          if (prizeId === 'prize-extrareward') {
            loyaltyAdded = 24;
            await tx.prepare('UPDATE user_profiles SET loyalty_points = loyalty_points + 24, updated_at = ? WHERE user_id = ?')
              .run(now, req.user.id);
          }

          return {
            reward: {
              id,
              rewardKey,
              prizeId,
              prizeName,
              description,
              couponCode,
              status: 'Claimed',
              claimedAt: now
            },
            loyaltyAdded,
            rewards: await listUserRewards()
          };
        });

        return sendJson(res, 201, result);
      } catch (err) {
        return sendJson(res, err.statusCode || 500, {
          error: err.message || 'Could not claim reward.',
          alreadyClaimed: err.statusCode === 409
        });
      }
    }
  }

  return false;
}

module.exports = { handleCommerceRoutes, recalculateProductRating, resolvePromoDiscount, getOrCreateUserCart };
