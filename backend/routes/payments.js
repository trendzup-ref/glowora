const crypto = require('crypto');
const Razorpay = require('razorpay');
const config = require('../config');
const { withTransaction } = require('../db/connection');
const { requireAuth } = require('../middleware/auth');
const {
  generateOpaqueToken,
  createRateLimiter,
  getClientIp,
  readRawBody,
  readJsonBody,
  sendJson,
  isValidEmail
} = require('../security');
const { resolvePromoDiscount, getOrCreateUserCart } = require('./commerce');

const paymentRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 20 });

function hasRazorpayCredentials() {
  return Boolean(config.RAZORPAY_KEY_ID && config.RAZORPAY_KEY_SECRET);
}

function getRazorpayClient() {
  if (!hasRazorpayCredentials()) {
    const err = new Error('Razorpay TEST MODE credentials (RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET) are not configured in .env.');
    err.statusCode = 503;
    throw err;
  }
  return new Razorpay({
    key_id: config.RAZORPAY_KEY_ID,
    key_secret: config.RAZORPAY_KEY_SECRET
  });
}

function verifyRazorpayCheckoutSignature(razorpayOrderId, razorpayPaymentId, signature) {
  if (!config.RAZORPAY_KEY_SECRET || !razorpayOrderId || !razorpayPaymentId || !signature) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', config.RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');
  try {
    const sigBuf = Buffer.from(String(signature), 'hex');
    const expBuf = Buffer.from(expected, 'hex');
    if (sigBuf.length !== expBuf.length || sigBuf.length === 0) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch (_) {
    return false;
  }
}

function verifyRazorpayWebhookSignature(rawBuffer, signatureHeader) {
  if (!config.RAZORPAY_WEBHOOK_SECRET || !signatureHeader || !rawBuffer) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', config.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBuffer)
    .digest('hex');
  try {
    const sigBuf = Buffer.from(String(signatureHeader).trim(), 'hex');
    const expBuf = Buffer.from(expected, 'hex');
    if (sigBuf.length !== expBuf.length || sigBuf.length === 0) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch (_) {
    return false;
  }
}

function usdCentsToInrPaise(usdCents) {
  const usd = Number(usdCents || 0) / 100;
  return Math.max(100, Math.round(usd * config.RAZORPAY_USD_TO_INR_RATE * 100));
}

async function formatCustomerOrder(db, orderId) {
  const o = await db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!o) return null;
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
    paymentStatus: o.payment_status,
    razorpayOrderId: latestPayment ? latestPayment.razorpay_order_id : null,
    razorpayPaymentId: latestPayment ? latestPayment.razorpay_payment_id : null,
    paymentCurrency: latestPayment ? latestPayment.currency : 'INR',
    paymentAmountInr: latestPayment ? Number((latestPayment.amount_cents / 100).toFixed(2)) : null,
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
}

async function finalizePaidOrder(db, {
  orderId,
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature = '',
  paymentMethod = 'razorpay'
}) {
  return await withTransaction(db, async (tx) => {
    const order = await tx.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    if (!order) {
      const err = new Error('Order not found.');
      err.statusCode = 404;
      throw err;
    }

    const payment = await tx.prepare('SELECT * FROM payments WHERE razorpay_order_id = ?').get(razorpayOrderId);
    if (!payment || payment.order_id !== order.id) {
      const err = new Error('Payment record does not match internal order.');
      err.statusCode = 400;
      throw err;
    }

    // Idempotent guard against duplicate verification / webhook races
    if (order.payment_status === 'Paid' || payment.status === 'Paid') {
      if (paymentMethod && !payment.payment_method) {
        await tx.prepare('UPDATE payments SET payment_method = ?, updated_at = ? WHERE id = ?')
          .run(paymentMethod, new Date().toISOString(), payment.id);
      }
      return { alreadyPaid: true, order: await formatCustomerOrder(db, order.id) };
    }

    const now = new Date().toISOString();
    const orderItems = await tx.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
    for (const item of orderItems) {
      if (!item.product_id) continue;
      const prod = await tx.prepare('SELECT * FROM products WHERE id = ?').get(item.product_id);
      if (!prod || prod.status !== 'active') {
        const err = new Error(`Product "${item.product_name}" is no longer available.`);
        err.statusCode = 409;
        throw err;
      }
      if (prod.stock_qty < item.quantity) {
        const err = new Error(`Insufficient stock for "${prod.name}" (available: ${prod.stock_qty}, requested: ${item.quantity}).`);
        err.statusCode = 409;
        throw err;
      }
      const newStock = prod.stock_qty - item.quantity;
      const nextStatus = newStock === 0 ? 'out_of_stock' : prod.status;
      await tx.prepare('UPDATE products SET stock_qty = ?, status = ?, updated_at = ? WHERE id = ?')
        .run(newStock, nextStatus, now, prod.id);
      await tx.prepare(`
        INSERT INTO inventory_logs (id, product_id, delta, new_stock, reason, changed_by, created_at)
        VALUES (?, ?, ?, ?, 'customer_order_razorpay', ?, ?)
      `).run('inv-' + generateOpaqueToken(8), prod.id, -item.quantity, newStock, order.user_id || 'razorpay', now);
    }

    const methodLabel = paymentMethod ? `Razorpay (${String(paymentMethod).toUpperCase()})` : 'Razorpay Online Payment';

    await tx.prepare(`
      UPDATE orders
      SET status = 'Confirmed',
          payment_status = 'Paid',
          payment_method = ?,
          payment_mode = ?,
          updated_at = ?
      WHERE id = ?
    `).run(paymentMethod || 'razorpay', methodLabel, now, order.id);

    await tx.prepare(`
      UPDATE payments
      SET razorpay_payment_id = ?,
          razorpay_signature = CASE WHEN ? != '' THEN ? ELSE razorpay_signature END,
          payment_method = COALESCE(NULLIF(?, ''), payment_method),
          status = 'Paid',
          failure_reason = '',
          verified_at = ?,
          updated_at = ?
      WHERE id = ?
    `).run(
      razorpayPaymentId,
      razorpaySignature,
      razorpaySignature,
      paymentMethod || '',
      now,
      now,
      payment.id
    );

    if (order.user_id) {
      const cart = await tx.prepare('SELECT id FROM carts WHERE user_id = ?').get(order.user_id);
      if (cart) {
        await tx.prepare('DELETE FROM cart_items WHERE cart_id = ?').run(cart.id);
        await tx.prepare('UPDATE carts SET promo_code = NULL, discount_percent = 0, updated_at = ? WHERE id = ?')
          .run(now, cart.id);
      }
      const earnedPoints = Math.max(5, Math.round(order.total_cents / 100));
      await tx.prepare('UPDATE user_profiles SET loyalty_points = loyalty_points + ?, updated_at = ? WHERE user_id = ?')
        .run(earnedPoints, now, order.user_id);
    }

    return { alreadyPaid: false, order: await formatCustomerOrder(db, order.id) };
  });
}

async function handlePaymentRoutes(req, res, pathname, urlObj, db) {
  // Public Razorpay checkout configuration (Key ID only - NEVER Key Secret!)
  if (req.method === 'GET' && pathname === '/api/payments/razorpay/config') {
    const enabled = hasRazorpayCredentials();
    return sendJson(res, 200, {
      enabled,
      keyId: enabled ? config.RAZORPAY_KEY_ID : null,
      mode: config.RAZORPAY_KEY_ID.startsWith('rzp_live_') ? 'live' : 'test',
      currency: 'INR',
      usdToInrRate: config.RAZORPAY_USD_TO_INR_RATE
    });
  }

  // Razorpay Webhook Endpoint (raw body HMAC SHA256 verified)
  if (req.method === 'POST' && pathname === '/api/webhooks/razorpay') {
    if (!config.RAZORPAY_WEBHOOK_SECRET) {
      return sendJson(res, 503, { error: 'Razorpay webhook secret is not configured.' });
    }

    let rawBuffer;
    try {
      rawBuffer = await readRawBody(req);
    } catch (err) {
      return sendJson(res, err.statusCode || 400, { error: err.message || 'Invalid webhook payload.' });
    }

    const signature = req.headers['x-razorpay-signature'];
    if (!verifyRazorpayWebhookSignature(rawBuffer, signature)) {
      return sendJson(res, 401, { error: 'Invalid Razorpay webhook signature.' });
    }

    let payload;
    try {
      payload = JSON.parse(rawBuffer.toString('utf8'));
    } catch (_) {
      return sendJson(res, 400, { error: 'Malformed webhook JSON payload.' });
    }

    const eventType = String(payload.event || '');
    const paymentEntity = payload.payload && payload.payload.payment && payload.payload.payment.entity;
    const orderEntity = payload.payload && payload.payload.order && payload.payload.order.entity;
    const rzpOrderId = (paymentEntity && paymentEntity.order_id) || (orderEntity && orderEntity.id) || '';
    const rzpPaymentId = (paymentEntity && paymentEntity.id) || '';
    const paymentMethod = (paymentEntity && paymentEntity.method) || '';
    const payloadHash = crypto.createHash('sha256').update(rawBuffer).digest('hex');
    const eventIdHeader = req.headers['x-razorpay-event-id'] ? String(req.headers['x-razorpay-event-id']).trim() : '';
    const dedupKey = eventIdHeader || `${eventType}:${rzpOrderId}:${rzpPaymentId}:${payloadHash.slice(0, 16)}`;

    const existingEvent = await db.prepare('SELECT id FROM webhook_events WHERE event_id = ?').get(dedupKey);
    if (existingEvent) {
      return sendJson(res, 200, { received: true, duplicate: true });
    }

    const now = new Date().toISOString();
    try {
      if (eventType === 'payment.captured' || eventType === 'order.paid') {
        if (rzpOrderId) {
          const payRow = await db.prepare('SELECT * FROM payments WHERE razorpay_order_id = ?').get(rzpOrderId);
          if (payRow) {
            await finalizePaidOrder(db, {
              orderId: payRow.order_id,
              razorpayOrderId: rzpOrderId,
              razorpayPaymentId: rzpPaymentId || payRow.razorpay_payment_id || `wh_${generateOpaqueToken(6)}`,
              paymentMethod
            });
          }
        }
      } else if (eventType === 'payment.failed') {
        if (rzpOrderId) {
          const reason = (paymentEntity && (paymentEntity.error_description || paymentEntity.error_reason)) || 'Payment failed at gateway';
          await withTransaction(db, async (tx) => {
            const payRow = await tx.prepare('SELECT * FROM payments WHERE razorpay_order_id = ?').get(rzpOrderId);
            if (payRow && payRow.status !== 'Paid') {
              await tx.prepare(`
                UPDATE payments
                SET status = 'Failed',
                    razorpay_payment_id = COALESCE(NULLIF(?, ''), razorpay_payment_id),
                    payment_method = COALESCE(NULLIF(?, ''), payment_method),
                    failure_reason = ?,
                    updated_at = ?
                WHERE id = ?
              `).run(rzpPaymentId, paymentMethod, reason, now, payRow.id);
              await tx.prepare(`
                UPDATE orders
                SET payment_status = 'Failed', updated_at = ?
                WHERE id = ? AND payment_status != 'Paid'
              `).run(now, payRow.order_id);
            }
          });
        }
      }

      await db.prepare(`
        INSERT OR IGNORE INTO webhook_events (id, event_id, event_type, razorpay_order_id, razorpay_payment_id, payload_hash, processed_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run('whe-' + generateOpaqueToken(8), dedupKey, eventType, rzpOrderId, rzpPaymentId, payloadHash, now);

      return sendJson(res, 200, { received: true, event: eventType });
    } catch (err) {
      return sendJson(res, err.statusCode || 500, { error: err.message || 'Webhook processing error.' });
    }
  }

  // Protected customer payment endpoints
  if (!pathname.startsWith('/api/payments/razorpay')) return false;
  if (!requireAuth(req, res)) return true;

  // Create Razorpay order (new order or retry existing failed/cancelled/pending order)
  if (req.method === 'POST' && pathname === '/api/payments/razorpay/order') {
    const ip = getClientIp(req);
    if (!paymentRateLimit(`pay:${req.user.id}:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many payment attempts. Please wait a moment.' });
    }

    let rzp;
    try {
      rzp = getRazorpayClient();
    } catch (err) {
      return sendJson(res, err.statusCode || 503, { error: err.message });
    }

    const body = await readJsonBody(req);
    const retryOrderId = body.retryOrderId ? String(body.retryOrderId).trim() : '';

    let orderRecord = null;
    try {
      if (retryOrderId) {
        const existingOrder = await db.prepare('SELECT * FROM orders WHERE (id = ? OR order_number = ?) AND user_id = ?')
          .get(retryOrderId, retryOrderId, req.user.id);
        if (!existingOrder) {
          return sendJson(res, 404, { error: 'Order not found for retry.' });
        }
        if (existingOrder.payment_status === 'Paid') {
          return sendJson(res, 409, { error: 'This order has already been paid.' });
        }

        const existingItems = await db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(existingOrder.id);
        for (const item of existingItems) {
          if (!item.product_id) continue;
          const prod = await db.prepare("SELECT id, name, stock_qty FROM products WHERE id = ? AND status = 'active'").get(item.product_id);
          if (!prod) {
            return sendJson(res, 400, { error: `Product "${item.product_name}" is no longer available.` });
          }
          if (prod.stock_qty < item.quantity) {
            return sendJson(res, 409, { error: `Insufficient stock for "${prod.name}" (available: ${prod.stock_qty}).` });
          }
        }
        orderRecord = existingOrder;
      } else {
        const customerName = String(body.customerName || req.user.name || '').trim();
        const customerEmail = String(body.customerEmail || req.user.email || '').trim().toLowerCase();
        const phone = String(body.phone || '').trim();
        const shippingAddress = String(body.shippingAddress || '').trim();
        const cityZip = String(body.cityZip || '').trim();

        if (customerName.length < 2) return sendJson(res, 400, { error: 'Recipient full name is required.' });
        if (!isValidEmail(customerEmail)) return sendJson(res, 400, { error: 'Valid email address is required.' });
        if (phone.replace(/\D/g, '').length < 8) return sendJson(res, 400, { error: 'Valid phone number (at least 8 digits) is required.' });
        if (shippingAddress.length < 5) return sendJson(res, 400, { error: 'Complete street address is required.' });
        if (cityZip.length < 3) return sendJson(res, 400, { error: 'City and postal code are required.' });

        orderRecord = await withTransaction(db, async (tx) => {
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
          const shippingCents = subtotalCents === 0 ? 0 : (subtotalCents >= 3500 || (promo.valid && promo.freeShip) ? 0 : 500);
          const taxCents = Math.round(afterDiscount * 0.05);
          const totalCents = Math.max(0, afterDiscount + shippingCents + taxCents);

          const now = new Date().toISOString();
          const orderId = 'ord-' + generateOpaqueToken(10);
          const orderNum = 'GW-' + Math.floor(10000 + Math.random() * 89999);
          const trackingNum = `GLW-${Math.floor(1000 + Math.random() * 8999)}-EXP`;

          await tx.prepare(`
            INSERT INTO orders (
              id, order_number, user_id, customer_name, customer_email, phone, shipping_address, city_zip,
              payment_method, payment_mode, payment_status, promo_code, discount_percent,
              subtotal_cents, discount_cents, shipping_cents, tax_cents, total_cents,
              status, tracking_number, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'razorpay', 'Razorpay Online Payment', 'Pending', ?, ?, ?, ?, ?, ?, ?, 'Pending', ?, ?, ?)
          `).run(
            orderId,
            orderNum,
            req.user.id,
            customerName,
            customerEmail,
            phone,
            shippingAddress,
            cityZip,
            promo.valid ? promo.code : null,
            promo.valid ? promo.percent : 0,
            subtotalCents,
            discountCents,
            shippingCents,
            taxCents,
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

          return await tx.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
        });
      }

      const amountPaise = usdCentsToInrPaise(orderRecord.total_cents);
      const rzpOrder = await rzp.orders.create({
        amount: amountPaise,
        currency: 'INR',
        receipt: orderRecord.order_number,
        notes: {
          internal_order_id: orderRecord.id,
          order_number: orderRecord.order_number,
          user_id: req.user.id
        }
      });

      const now = new Date().toISOString();
      await db.prepare(`
        INSERT INTO payments (
          id, order_id, user_id, gateway, razorpay_order_id, amount_cents, currency, status, created_at, updated_at
        ) VALUES (?, ?, ?, 'razorpay', ?, ?, 'INR', 'Pending', ?, ?)
      `).run('pay-' + generateOpaqueToken(10), orderRecord.id, req.user.id, rzpOrder.id, amountPaise, now, now);

      await db.prepare("UPDATE orders SET payment_status = 'Processing', updated_at = ? WHERE id = ? AND payment_status != 'Paid'")
        .run(now, orderRecord.id);

      return sendJson(res, retryOrderId ? 200 : 201, {
        keyId: config.RAZORPAY_KEY_ID,
        mode: config.RAZORPAY_KEY_ID.startsWith('rzp_live_') ? 'live' : 'test',
        razorpayOrderId: rzpOrder.id,
        amount: amountPaise,
        currency: 'INR',
        amountInr: Number((amountPaise / 100).toFixed(2)),
        totalUsd: Number((orderRecord.total_cents / 100).toFixed(2)),
        orderId: orderRecord.id,
        orderNumber: orderRecord.order_number,
        prefill: {
          name: orderRecord.customer_name,
          email: orderRecord.customer_email,
          contact: orderRecord.phone || ''
        }
      });
    } catch (err) {
      const msg = (err && err.error && err.error.description) || err.message || 'Could not initiate Razorpay payment.';
      return sendJson(res, err.statusCode || 502, { error: msg });
    }
  }

  // Verify Razorpay payment signature server-side
  if (req.method === 'POST' && pathname === '/api/payments/razorpay/verify') {
    const body = await readJsonBody(req);
    const razorpayOrderIdFromClient = String(body.razorpay_order_id || '').trim();
    const razorpayPaymentId = String(body.razorpay_payment_id || '').trim();
    const razorpaySignature = String(body.razorpay_signature || '').trim();
    const orderId = String(body.orderId || '').trim();

    if (!razorpayOrderIdFromClient || !razorpayPaymentId || !razorpaySignature) {
      return sendJson(res, 400, { error: 'Incomplete Razorpay payment verification payload.' });
    }

    const paymentRow = await db.prepare(`
      SELECT * FROM payments WHERE razorpay_order_id = ? AND user_id = ?
    `).get(razorpayOrderIdFromClient, req.user.id);

    if (!paymentRow) {
      return sendJson(res, 404, { error: 'Matching Razorpay payment session not found.' });
    }
    if (orderId && paymentRow.order_id !== orderId) {
      return sendJson(res, 400, { error: 'Order reference mismatch.' });
    }

    // Always verify against the server-stored razorpay_order_id
    const serverRzpOrderId = paymentRow.razorpay_order_id;
    const isSignatureValid = verifyRazorpayCheckoutSignature(serverRzpOrderId, razorpayPaymentId, razorpaySignature);

    if (!isSignatureValid) {
      const now = new Date().toISOString();
      await withTransaction(db, async (tx) => {
        await tx.prepare(`
          UPDATE payments
          SET status = 'Failed',
              razorpay_payment_id = COALESCE(NULLIF(?, ''), razorpay_payment_id),
              failure_reason = 'HMAC SHA256 signature verification failed',
              updated_at = ?
          WHERE id = ? AND status != 'Paid'
        `).run(razorpayPaymentId, now, paymentRow.id);
        await tx.prepare("UPDATE orders SET payment_status = 'Failed', updated_at = ? WHERE id = ? AND payment_status != 'Paid'")
          .run(now, paymentRow.order_id);
      });
      return sendJson(res, 400, {
        verified: false,
        error: 'Payment signature verification failed. Your order has not been charged or confirmed.'
      });
    }

    let method = '';
    if (hasRazorpayCredentials()) {
      try {
        const rzp = getRazorpayClient();
        const paymentInfo = await rzp.payments.fetch(razorpayPaymentId);
        if (paymentInfo && paymentInfo.method) {
          method = String(paymentInfo.method);
        }
      } catch (_) {
        // Non-fatal if payment fetch is unavailable; HMAC signature already verified
      }
    }

    try {
      const result = await finalizePaidOrder(db, {
        orderId: paymentRow.order_id,
        razorpayOrderId: serverRzpOrderId,
        razorpayPaymentId,
        razorpaySignature,
        paymentMethod: method || 'razorpay'
      });

      return sendJson(res, 200, {
        verified: true,
        alreadyPaid: result.alreadyPaid,
        message: `Payment verified and order ${result.order.id} confirmed!`,
        order: result.order
      });
    } catch (err) {
      return sendJson(res, err.statusCode || 500, { error: err.message || 'Could not finalize verified order.' });
    }
  }

  // Record failed or cancelled Razorpay checkout attempt without deleting cart
  if (req.method === 'POST' && pathname === '/api/payments/razorpay/status') {
    const body = await readJsonBody(req);
    const razorpayOrderId = String(body.razorpay_order_id || '').trim();
    const orderId = String(body.orderId || '').trim();
    const requestedStatus = body.status === 'Cancelled' ? 'Cancelled' : 'Failed';
    const reason = String(body.reason || (requestedStatus === 'Cancelled' ? 'Checkout dismissed by customer' : 'Payment failed')).trim().slice(0, 300);
    const razorpayPaymentId = String(body.razorpay_payment_id || '').trim();

    if (!razorpayOrderId && !orderId) {
      return sendJson(res, 400, { error: 'orderId or razorpay_order_id is required.' });
    }

    const paymentRow = razorpayOrderId
      ? await db.prepare('SELECT * FROM payments WHERE razorpay_order_id = ? AND user_id = ?').get(razorpayOrderId, req.user.id)
      : await db.prepare('SELECT * FROM payments WHERE order_id = ? AND user_id = ? ORDER BY created_at DESC LIMIT 1').get(orderId, req.user.id);

    if (!paymentRow) {
      return sendJson(res, 404, { error: 'Payment record not found.' });
    }

    const now = new Date().toISOString();
    await withTransaction(db, async (tx) => {
      await tx.prepare(`
        UPDATE payments
        SET status = ?,
            razorpay_payment_id = COALESCE(NULLIF(?, ''), razorpay_payment_id),
            failure_reason = ?,
            updated_at = ?
        WHERE id = ? AND status != 'Paid'
      `).run(requestedStatus, razorpayPaymentId, reason, now, paymentRow.id);
      await tx.prepare(`
        UPDATE orders
        SET payment_status = ?, updated_at = ?
        WHERE id = ? AND payment_status != 'Paid'
      `).run(requestedStatus, now, paymentRow.order_id);
    });

    return sendJson(res, 200, {
      orderId: paymentRow.order_id,
      status: requestedStatus,
      reason
    });
  }

  return false;
}

module.exports = {
  handlePaymentRoutes,
  verifyRazorpayCheckoutSignature,
  verifyRazorpayWebhookSignature,
  finalizePaidOrder
};
