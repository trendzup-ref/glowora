const config = require('../config');
const { withTransaction } = require('../db/connection');
const { requireAuth } = require('../middleware/auth');
const {
  generateOpaqueToken,
  createRateLimiter,
  getClientIp,
  readJsonBody,
  sendJson,
  isValidEmail
} = require('../security');
const { resolvePromoDiscount, getOrCreateUserCart } = require('./commerce');

const paypalRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 20 });

function hasPayPalCredentials() {
  return Boolean(config.PAYPAL_CLIENT_ID && config.PAYPAL_CLIENT_SECRET);
}

async function getPayPalAccessToken() {
  if (!hasPayPalCredentials()) {
    const err = new Error('PayPal Sandbox credentials (PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET) are not configured in .env.');
    err.statusCode = 503;
    throw err;
  }

  const credentials = Buffer.from(`${config.PAYPAL_CLIENT_ID}:${config.PAYPAL_CLIENT_SECRET}`).toString('base64');
  const res = await fetch(`${config.PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    const err = new Error(data.error_description || data.error || 'Failed to authenticate with PayPal OAuth API.');
    err.statusCode = 502;
    throw err;
  }
  return data.access_token;
}

async function paypalApiRequest(path, { method = 'GET', body = null, requestId = null, accessToken = null } = {}) {
  const token = accessToken || await getPayPalAccessToken();
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
  if (requestId) {
    headers['PayPal-Request-Id'] = requestId;
  }

  const res = await fetch(`${config.PAYPAL_API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detailMsg = Array.isArray(data.details) && data.details[0]
      ? `${data.details[0].issue || ''} ${data.details[0].description || ''}`.trim()
      : '';
    const err = new Error(detailMsg || data.message || 'PayPal API request failed.');
    err.statusCode = res.status >= 400 && res.status < 500 ? 400 : 502;
    err.paypalDebugId = data.debug_id || null;
    throw err;
  }
  return data;
}

function formatPayPalCustomerOrder(db, orderId) {
  const o = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!o) return null;
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id).map(i => ({
    productId: i.product_id,
    name: i.product_name,
    brand: i.brand_name,
    size: i.size,
    qty: i.quantity,
    price: Number((i.unit_price_cents / 100).toFixed(2)),
    lineTotal: Number((i.line_total_cents / 100).toFixed(2)),
    img: i.image_url
  }));
  const latestPayment = db.prepare(`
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
    paypalOrderId: latestPayment ? latestPayment.paypal_order_id : null,
    paypalCaptureId: latestPayment ? latestPayment.paypal_capture_id : null,
    paymentCurrency: latestPayment ? latestPayment.currency : 'USD',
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

function finalizePayPalPaidOrder(db, {
  orderId,
  paypalOrderId,
  paypalCaptureId,
  payerEmail = ''
}) {
  return withTransaction(db, () => {
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    if (!order) {
      const err = new Error('Order not found.');
      err.statusCode = 404;
      throw err;
    }

    const payment = db.prepare('SELECT * FROM payments WHERE paypal_order_id = ?').get(paypalOrderId);
    if (!payment || payment.order_id !== order.id) {
      const err = new Error('PayPal payment record does not match internal order.');
      err.statusCode = 400;
      throw err;
    }

    if (order.payment_status === 'Paid' || payment.status === 'Paid') {
      return { alreadyPaid: true, order: formatPayPalCustomerOrder(db, order.id) };
    }

    const now = new Date().toISOString();
    const orderItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
    for (const item of orderItems) {
      if (!item.product_id) continue;
      const prod = db.prepare('SELECT * FROM products WHERE id = ?').get(item.product_id);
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
      db.prepare('UPDATE products SET stock_qty = ?, status = ?, updated_at = ? WHERE id = ?')
        .run(newStock, nextStatus, now, prod.id);
      db.prepare(`
        INSERT INTO inventory_logs (id, product_id, delta, new_stock, reason, changed_by, created_at)
        VALUES (?, ?, ?, ?, 'customer_order_paypal', ?, ?)
      `).run('inv-' + generateOpaqueToken(8), prod.id, -item.quantity, newStock, order.user_id || 'paypal', now);
    }

    const modeLabel = payerEmail ? `PayPal (${payerEmail})` : 'PayPal Checkout';

    db.prepare(`
      UPDATE orders
      SET status = 'Confirmed',
          payment_status = 'Paid',
          payment_method = 'paypal',
          payment_mode = ?,
          updated_at = ?
      WHERE id = ?
    `).run(modeLabel, now, order.id);

    db.prepare(`
      UPDATE payments
      SET paypal_capture_id = ?,
          payment_method = 'paypal',
          status = 'Paid',
          failure_reason = '',
          verified_at = ?,
          updated_at = ?
      WHERE id = ?
    `).run(paypalCaptureId, now, now, payment.id);

    if (order.user_id) {
      const cart = db.prepare('SELECT id FROM carts WHERE user_id = ?').get(order.user_id);
      if (cart) {
        db.prepare('DELETE FROM cart_items WHERE cart_id = ?').run(cart.id);
        db.prepare('UPDATE carts SET promo_code = NULL, discount_percent = 0, updated_at = ? WHERE id = ?')
          .run(now, cart.id);
      }
      const earnedPoints = Math.max(5, Math.round(order.total_cents / 100));
      db.prepare('UPDATE user_profiles SET loyalty_points = loyalty_points + ?, updated_at = ? WHERE user_id = ?')
        .run(earnedPoints, now, order.user_id);
    }

    return { alreadyPaid: false, order: formatPayPalCustomerOrder(db, order.id) };
  });
}

function getBaseOrigin(req) {
  const proto = req.headers['x-forwarded-proto'] ? String(req.headers['x-forwarded-proto']).split(',')[0].trim() : 'http';
  const host = req.headers.host || `localhost:${config.PORT}`;
  return `${proto}://${host}`;
}

async function handlePayPalRoutes(req, res, pathname, urlObj, db) {
  // Public PayPal configuration (Client ID only - NEVER Client Secret!)
  if (req.method === 'GET' && pathname === '/api/payments/paypal/config') {
    const enabled = hasPayPalCredentials();
    return sendJson(res, 200, {
      enabled,
      clientId: enabled ? config.PAYPAL_CLIENT_ID : null,
      mode: config.PAYPAL_MODE,
      currency: 'USD'
    });
  }

  if (!pathname.startsWith('/api/payments/paypal')) return false;
  if (!requireAuth(req, res)) return true;

  // Create PayPal Order via Orders v2 API (new order or retry existing)
  if (req.method === 'POST' && pathname === '/api/payments/paypal/order') {
    const ip = getClientIp(req);
    if (!paypalRateLimit(`pp:${req.user.id}:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many PayPal payment attempts. Please wait a moment.' });
    }

    if (!hasPayPalCredentials()) {
      return sendJson(res, 503, {
        error: 'PayPal Sandbox credentials (PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET) are not configured in .env.'
      });
    }

    const body = await readJsonBody(req);
    const retryOrderId = body.retryOrderId ? String(body.retryOrderId).trim() : '';

    let orderRecord = null;
    try {
      if (retryOrderId) {
        const existingOrder = db.prepare('SELECT * FROM orders WHERE (id = ? OR order_number = ?) AND user_id = ?')
          .get(retryOrderId, retryOrderId, req.user.id);
        if (!existingOrder) {
          return sendJson(res, 404, { error: 'Order not found for retry.' });
        }
        if (existingOrder.payment_status === 'Paid') {
          return sendJson(res, 409, { error: 'This order has already been paid.' });
        }

        const existingItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(existingOrder.id);
        for (const item of existingItems) {
          if (!item.product_id) continue;
          const prod = db.prepare("SELECT id, name, stock_qty FROM products WHERE id = ? AND status = 'active'").get(item.product_id);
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

        orderRecord = withTransaction(db, () => {
          const cart = getOrCreateUserCart(db, req.user.id);
          let rawLines = [];
          if (Array.isArray(body.items) && body.items.length > 0) {
            rawLines = body.items.map(i => ({
              productId: String(i.productId || i.id || ''),
              size: String(i.size || 'Standard'),
              quantity: Math.max(1, parseInt(i.quantity, 10) || 1)
            }));
          } else {
            rawLines = db.prepare('SELECT product_id AS productId, size, quantity FROM cart_items WHERE cart_id = ?')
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
            const prod = db.prepare(`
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
          const totalCents = Math.max(100, afterDiscount + shippingCents + taxCents);

          const now = new Date().toISOString();
          const orderId = 'ord-' + generateOpaqueToken(10);
          const orderNum = 'GW-' + Math.floor(10000 + Math.random() * 89999);
          const trackingNum = `GLW-${Math.floor(1000 + Math.random() * 8999)}-EXP`;

          db.prepare(`
            INSERT INTO orders (
              id, order_number, user_id, customer_name, customer_email, phone, shipping_address, city_zip,
              payment_method, payment_mode, payment_status, promo_code, discount_percent,
              subtotal_cents, discount_cents, shipping_cents, tax_cents, total_cents,
              status, tracking_number, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'paypal', 'PayPal Checkout', 'Pending', ?, ?, ?, ?, ?, ?, ?, 'Pending', ?, ?, ?)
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

          const insertItem = db.prepare(`
            INSERT INTO order_items (id, order_id, product_id, product_name, brand_name, size, quantity, unit_price_cents, line_total_cents, image_url)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);
          for (const vi of validatedItems) {
            insertItem.run(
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

          return db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
        });
      }

      const origin = getBaseOrigin(req);
      const returnUrl = `${origin}/cart?paypal=return&orderId=${encodeURIComponent(orderRecord.id)}`;
      const cancelUrl = `${origin}/cart?paypal=cancel&orderId=${encodeURIComponent(orderRecord.id)}`;

      const subtotalUsd = (orderRecord.subtotal_cents / 100).toFixed(2);
      const discountUsd = (orderRecord.discount_cents / 100).toFixed(2);
      const shippingUsd = (orderRecord.shipping_cents / 100).toFixed(2);
      const taxUsd = ((orderRecord.tax_cents || 0) / 100).toFixed(2);
      const totalUsd = (orderRecord.total_cents / 100).toFixed(2);

      const breakdown = {
        item_total: { currency_code: 'USD', value: subtotalUsd },
        shipping: { currency_code: 'USD', value: shippingUsd },
        tax_total: { currency_code: 'USD', value: taxUsd }
      };
      if (orderRecord.discount_cents > 0) {
        breakdown.discount = { currency_code: 'USD', value: discountUsd };
      }

      const ppOrder = await paypalApiRequest('/v2/checkout/orders', {
        method: 'POST',
        requestId: `create-${orderRecord.id}-${Date.now()}`,
        body: {
          intent: 'CAPTURE',
          purchase_units: [
            {
              reference_id: orderRecord.order_number,
              custom_id: orderRecord.id,
              description: `Dear Skin Skincare Order ${orderRecord.order_number}`,
              amount: {
                currency_code: 'USD',
                value: totalUsd,
                breakdown
              }
            }
          ],
          payment_source: {
            paypal: {
              experience_context: {
                payment_method_preference: 'IMMEDIATE_PAYMENT_REQUIRED',
                brand_name: 'Dear Skin',
                locale: 'en-US',
                landing_page: 'LOGIN',
                shipping_preference: 'NO_SHIPPING',
                user_action: 'PAY_NOW',
                return_url: returnUrl,
                cancel_url: cancelUrl
              }
            }
          }
        }
      });

      const approveLink = Array.isArray(ppOrder.links)
        ? ppOrder.links.find(l => l.rel === 'payer-action' || l.rel === 'approve')
        : null;

      const now = new Date().toISOString();
      db.prepare(`
        INSERT INTO payments (
          id, order_id, user_id, gateway, paypal_order_id, amount_cents, currency, payment_method, status, created_at, updated_at
        ) VALUES (?, ?, ?, 'paypal', ?, ?, 'USD', 'paypal', 'Pending', ?, ?)
      `).run('pay-' + generateOpaqueToken(10), orderRecord.id, req.user.id, ppOrder.id, orderRecord.total_cents, now, now);

      db.prepare("UPDATE orders SET payment_status = 'Processing', payment_method = 'paypal', payment_mode = 'PayPal Checkout', updated_at = ? WHERE id = ? AND payment_status != 'Paid'")
        .run(now, orderRecord.id);

      const formatted = formatPayPalCustomerOrder(db, orderRecord.id);
      return sendJson(res, retryOrderId ? 200 : 201, {
        orderId: orderRecord.id,
        orderNumber: orderRecord.order_number,
        paypalOrderId: ppOrder.id,
        approveUrl: approveLink ? approveLink.href : null,
        amountUsd: Number(totalUsd),
        currency: 'USD',
        summary: formatted
      });
    } catch (err) {
      return sendJson(res, err.statusCode || 502, {
        error: err.message || 'Could not initiate PayPal order.'
      });
    }
  }

  // Capture & verify PayPal payment server-side
  if (req.method === 'POST' && pathname === '/api/payments/paypal/capture') {
    const body = await readJsonBody(req);
    const paypalOrderId = String(body.paypalOrderId || '').trim();
    const orderId = String(body.orderId || '').trim();

    if (!paypalOrderId) {
      return sendJson(res, 400, { error: 'paypalOrderId is required.' });
    }

    const paymentRow = db.prepare(`
      SELECT * FROM payments WHERE paypal_order_id = ? AND user_id = ?
    `).get(paypalOrderId, req.user.id);

    if (!paymentRow) {
      return sendJson(res, 404, { error: 'Matching PayPal payment session not found.' });
    }
    if (orderId && paymentRow.order_id !== orderId) {
      return sendJson(res, 400, { error: 'Order reference mismatch.' });
    }

    const existingOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(paymentRow.order_id);
    if (existingOrder && (existingOrder.payment_status === 'Paid' || paymentRow.status === 'Paid')) {
      return sendJson(res, 200, {
        captured: true,
        alreadyPaid: true,
        order: formatPayPalCustomerOrder(db, existingOrder.id)
      });
    }

    try {
      const captureRes = await paypalApiRequest(`/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}/capture`, {
        method: 'POST',
        requestId: `capture-${paymentRow.id}`,
        body: {}
      });

      const purchaseUnit = Array.isArray(captureRes.purchase_units) ? captureRes.purchase_units[0] : null;
      const captureObj = purchaseUnit && purchaseUnit.payments && Array.isArray(purchaseUnit.payments.captures)
        ? purchaseUnit.payments.captures[0]
        : null;

      if (!captureObj || captureRes.status !== 'COMPLETED' || captureObj.status !== 'COMPLETED') {
        const now = new Date().toISOString();
        const reason = `PayPal capture status: ${captureObj ? captureObj.status : captureRes.status}`;
        withTransaction(db, () => {
          db.prepare("UPDATE payments SET status = 'Failed', failure_reason = ?, updated_at = ? WHERE id = ? AND status != 'Paid'")
            .run(reason, now, paymentRow.id);
          db.prepare("UPDATE orders SET payment_status = 'Failed', updated_at = ? WHERE id = ? AND payment_status != 'Paid'")
            .run(now, paymentRow.order_id);
        });
        return sendJson(res, 400, { error: 'PayPal payment was not completed. Please retry.' });
      }

      const capturedCents = Math.round(Number(captureObj.amount && captureObj.amount.value ? captureObj.amount.value : 0) * 100);
      const capturedCurrency = String(captureObj.amount && captureObj.amount.currency_code ? captureObj.amount.currency_code : '');
      if (capturedCurrency !== paymentRow.currency || capturedCents !== paymentRow.amount_cents) {
        return sendJson(res, 400, {
          error: 'Captured PayPal amount or currency does not match the server order total.'
        });
      }

      const payerEmail = (captureRes.payer && captureRes.payer.email_address) || '';
      const result = finalizePayPalPaidOrder(db, {
        orderId: paymentRow.order_id,
        paypalOrderId,
        paypalCaptureId: captureObj.id,
        payerEmail
      });

      return sendJson(res, 200, {
        captured: true,
        alreadyPaid: result.alreadyPaid,
        message: `PayPal payment captured and order ${result.order.id} confirmed!`,
        order: result.order
      });
    } catch (err) {
      const now = new Date().toISOString();
      withTransaction(db, () => {
        db.prepare("UPDATE payments SET status = 'Failed', failure_reason = ?, updated_at = ? WHERE id = ? AND status != 'Paid'")
          .run(String(err.message || 'PayPal capture failed').slice(0, 300), now, paymentRow.id);
        db.prepare("UPDATE orders SET payment_status = 'Failed', updated_at = ? WHERE id = ? AND payment_status != 'Paid'")
          .run(now, paymentRow.order_id);
      });
      return sendJson(res, err.statusCode || 502, {
        error: err.message || 'PayPal payment capture failed. Please retry.'
      });
    }
  }

  // Record cancelled or failed PayPal attempt without clearing cart
  if (req.method === 'POST' && pathname === '/api/payments/paypal/status') {
    const body = await readJsonBody(req);
    const paypalOrderId = String(body.paypalOrderId || '').trim();
    const orderId = String(body.orderId || '').trim();
    const requestedStatus = body.status === 'Cancelled' ? 'Cancelled' : 'Failed';
    const reason = String(body.reason || (requestedStatus === 'Cancelled' ? 'PayPal checkout cancelled by customer' : 'PayPal payment failed')).trim().slice(0, 300);

    if (!paypalOrderId && !orderId) {
      return sendJson(res, 400, { error: 'orderId or paypalOrderId is required.' });
    }

    const paymentRow = paypalOrderId
      ? db.prepare('SELECT * FROM payments WHERE paypal_order_id = ? AND user_id = ?').get(paypalOrderId, req.user.id)
      : db.prepare('SELECT * FROM payments WHERE order_id = ? AND user_id = ? ORDER BY created_at DESC LIMIT 1').get(orderId, req.user.id);

    if (!paymentRow) {
      return sendJson(res, 404, { error: 'PayPal payment record not found.' });
    }

    const now = new Date().toISOString();
    withTransaction(db, () => {
      db.prepare("UPDATE payments SET status = ?, failure_reason = ?, updated_at = ? WHERE id = ? AND status != 'Paid'")
        .run(requestedStatus, reason, now, paymentRow.id);
      db.prepare("UPDATE orders SET payment_status = ?, updated_at = ? WHERE id = ? AND payment_status != 'Paid'")
        .run(requestedStatus, now, paymentRow.order_id);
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
  handlePayPalRoutes,
  finalizePayPalPaidOrder
};
