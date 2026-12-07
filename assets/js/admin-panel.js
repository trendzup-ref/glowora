(function (global) {
  const state = {
    admin: null,
    section: 'overview',
    overview: null,
    products: [],
    categories: [],
    brands: [],
    orders: [],
    customers: [],
    inventory: [],
    inventoryLogs: [],
    reviews: [],
    collections: [],
    concerns: [],
    enquiries: [],
    enquiryStats: { total: 0, newCount: 0, repliedCount: 0, resolvedCount: 0 },
    enquiryPagination: { page: 1, limit: 12, totalFiltered: 0, totalPages: 1 },
    enquirySearch: '',
    enquiryStatus: 'ALL',
    enquirySort: 'newest',
    enquiryPage: 1,
    settings: {},
    productSearch: '',
    orderSearch: '',
    orderStatus: 'all',
    orderPaymentStatus: 'all',
    orderMetrics: { totalOrders: 0, paidPayments: 0, pendingPayments: 0, failedPayments: 0, refundedPayments: 0 }
  };

  const SECTION_TITLES = {
    overview: 'Dashboard Overview',
    products: 'Product Management',
    categories: 'Categories & Subcategories',
    brands: 'Brand Partners',
    orders: 'Order Management',
    customers: 'Customer Management',
    enquiries: 'Customer Enquiries',
    inventory: 'Inventory Tracking',
    reviews: 'Reviews & Ratings',
    collections: 'Collection Management',
    concerns: 'Skincare Concerns',
    settings: 'Store & Admin Settings'
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }

  function toast(msg) {
    const wrap = document.getElementById('admToastWrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'adm-toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function openModal(html) {
    const bd = document.getElementById('admModalBackdrop');
    const body = document.getElementById('admModalBody');
    if (!bd || !body) return;
    body.innerHTML = html;
    bd.classList.add('open');
  }

  function closeModal() {
    const bd = document.getElementById('admModalBackdrop');
    if (bd) bd.classList.remove('open');
  }
  global.admCloseModal = closeModal;

  async function verifyAdminSessionOrRedirect() {
    try {
      const res = await global.GloworaAPI.adminAuth.me();
      if (!res || !res.authenticated || !res.admin || res.admin.role !== 'admin') {
        global.location.replace('/admin/login');
        return false;
      }
      state.admin = res.admin;
      const badge = document.getElementById('admUserBadge');
      if (badge) badge.innerHTML = `<strong>${esc(res.admin.name)}</strong> (${esc(res.admin.email)})`;
      return true;
    } catch (_) {
      global.location.replace('/admin/login');
      return false;
    }
  }

  // Prevent cached bfcache access after logout
  global.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      verifyAdminSessionOrRedirect();
    }
  });

  async function handleAdminLogout() {
    try {
      await global.GloworaAPI.adminAuth.logout();
    } catch (_) {}
    state.admin = null;
    global.location.replace('/admin/login');
  }

  async function loadSection(sec = state.section) {
    state.section = sec;
    document.querySelectorAll('#admSidebarNav .adm-nav-btn[data-sec]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.sec === sec);
    });
    const titleEl = document.getElementById('admPageTitle');
    if (titleEl) titleEl.textContent = SECTION_TITLES[sec] || 'Admin Dashboard';
    const sb = document.getElementById('admSidebar');
    if (sb) sb.classList.remove('open');

    const main = document.getElementById('admMainContent');
    if (!main) return;
    main.innerHTML = `<div class="adm-card" style="text-align:center;padding:2.5rem;color:#8A716A;">Loading ${esc(SECTION_TITLES[sec] || sec)}...</div>`;

    try {
      if (sec === 'overview') {
        state.overview = await global.GloworaAPI.admin.overview();
      } else if (sec === 'products') {
        const [pRes, cRes, bRes, colRes] = await Promise.all([
          global.GloworaAPI.admin.products(state.productSearch),
          global.GloworaAPI.admin.categories(),
          global.GloworaAPI.admin.brands(),
          global.GloworaAPI.admin.collections()
        ]);
        state.products = pRes.products || [];
        state.categories = cRes.categories || [];
        state.brands = bRes.brands || [];
        state.collections = colRes.collections || [];
      } else if (sec === 'categories') {
        state.categories = (await global.GloworaAPI.admin.categories()).categories || [];
      } else if (sec === 'brands') {
        state.brands = (await global.GloworaAPI.admin.brands()).brands || [];
      } else if (sec === 'orders') {
        const ordRes = await global.GloworaAPI.admin.orders({
          q: state.orderSearch,
          status: state.orderStatus,
          paymentStatus: state.orderPaymentStatus
        });
        state.orders = ordRes.orders || [];
        state.orderMetrics = ordRes.metrics || state.orderMetrics;
      } else if (sec === 'customers') {
        const users = (await global.GloworaAPI.admin.users()).users || [];
        state.customers = users.filter(u => u.role === 'customer');
      } else if (sec === 'inventory') {
        const [invRes, logRes] = await Promise.all([
          global.GloworaAPI.admin.inventory(),
          global.GloworaAPI.admin.inventoryLogs()
        ]);
        state.inventory = invRes.inventory || [];
        state.inventoryLogs = logRes.logs || [];
      } else if (sec === 'reviews') {
        state.reviews = (await global.GloworaAPI.admin.reviews()).reviews || [];
      } else if (sec === 'collections') {
        const [colRes, pRes] = await Promise.all([
          global.GloworaAPI.admin.collections(),
          global.GloworaAPI.admin.products('')
        ]);
        state.collections = colRes.collections || [];
        state.products = pRes.products || [];
      } else if (sec === 'concerns') {
        state.concerns = (await global.GloworaAPI.admin.concerns()).concerns || [];
      } else if (sec === 'enquiries') {
        const res = await global.GloworaAPI.admin.enquiries({
          q: state.enquirySearch,
          status: state.enquiryStatus,
          sort: state.enquirySort,
          page: state.enquiryPage,
          limit: 12
        });
        state.enquiries = res.enquiries || [];
        state.enquiryStats = res.stats || { total: 0, newCount: 0, repliedCount: 0, resolvedCount: 0 };
        state.enquiryPagination = res.pagination || { page: 1, limit: 12, totalFiltered: 0, totalPages: 1 };
      } else if (sec === 'settings') {
        const res = await global.GloworaAPI.admin.settings();
        state.settings = res.settings || {};
      }
      renderSection(sec, main);
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        global.location.replace('/admin/login');
        return;
      }
      main.innerHTML = `<div class="adm-card"><h3 style="margin-top:0;color:#8E2C2C;">Error</h3><p>${esc(err.message)}</p><button class="adm-btn adm-btn-sec" onclick="window.admLoadSection('${sec}')">Retry</button></div>`;
    }
  }
  global.admLoadSection = loadSection;

  function renderSalesChartSvg(days) {
    if (!days || !days.length) return '<p style="color:#8A716A;">No sales data yet.</p>';
    const maxRev = Math.max(10, ...days.map(d => d.revenue));
    return `
      <div style="display:flex;align-items:flex-end;gap:0.65rem;height:170px;padding:1rem 0.5rem 0.25rem;border-bottom:1.5px solid #EDE2D6;">
        ${days.map(d => {
          const pct = Math.max(4, Math.round((d.revenue / maxRev) * 100));
          return `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:0.35rem;height:100%;justify-content:flex-end;">
              <div style="font-size:0.68rem;font-weight:700;color:#6B5751;">$${d.revenue.toFixed(0)}</div>
              <div title="${esc(d.label)}: $${d.revenue.toFixed(2)} (${d.orders} orders)" style="width:100%;max-width:44px;height:${pct}%;background:linear-gradient(180deg, #C98F91 0%, #382824 100%);border-radius:8px 8px 0 0;transition:height 0.3s ease;"></div>
            </div>
          `;
        }).join('')}
      </div>
      <div style="display:flex;gap:0.65rem;padding:0.45rem 0.5rem 0;">
        ${days.map(d => `<div style="flex:1;text-align:center;font-size:0.7rem;color:#8A716A;">${esc(d.label)}</div>`).join('')}
      </div>
    `;
  }

  function renderSection(sec, main) {
    if (sec === 'overview') {
      const ov = state.overview;
      const m = ov.metrics;
      main.innerHTML = `
        <div class="adm-kpi-grid">
          <div class="adm-card"><div class="adm-kpi-label">Total Revenue</div><div class="adm-kpi-val">$${Number(m.totalRevenue).toFixed(2)}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Total Orders</div><div class="adm-kpi-val">${m.totalOrders}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Total Products</div><div class="adm-kpi-val">${m.totalProducts}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Total Customers</div><div class="adm-kpi-val">${m.totalUsers}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Pending Orders</div><div class="adm-kpi-val">${m.pendingOrders || 0}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Low Stock Products</div><div class="adm-kpi-val" style="color:${m.lowStockCount > 0 ? '#9A5A00' : '#382824'};">${m.lowStockCount}</div></div>
        </div>

        <div class="adm-grid-2">
          <div class="adm-card">
            <h3 style="margin:0 0 0.75rem;font-size:1.1rem;">Sales Overview (Last 7 Days)</h3>
            ${renderSalesChartSvg(ov.salesChart || [])}
          </div>
          <div class="adm-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
              <h3 style="margin:0;font-size:1.1rem;">Best-Selling Products</h3>
              <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admLoadSection('products')">Manage Products</button>
            </div>
            ${(ov.bestSellingProducts || []).map(p => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0;border-bottom:1px solid #F5EDE4;">
                <div>
                  <div style="font-weight:600;font-size:0.88rem;">${esc(p.name)}</div>
                  <div style="font-size:0.75rem;color:#8A716A;">${esc(p.brandName)}</div>
                </div>
                <div style="text-align:right;font-size:0.82rem;font-weight:700;">
                  ${p.unitsSold > 0 ? `${p.unitsSold} sold • $${p.revenue.toFixed(2)}` : `$${Number(p.price || 0).toFixed(2)} • ★ ${Number(p.rating || 0).toFixed(1)}`}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="adm-grid-2">
          <div class="adm-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
              <h3 style="margin:0;font-size:1.1rem;">Recent Orders</h3>
              <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admLoadSection('orders')">All Orders</button>
            </div>
            ${ov.recentOrders.length === 0 ? '<p style="color:#8A716A;margin:0;">No orders placed yet.</p>' : `
              <div class="adm-table-wrap"><table class="adm-table">
                <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  ${ov.recentOrders.map(o => `<tr><td><strong>${esc(o.orderNumber)}</strong></td><td>${esc(o.customerName)}</td><td>$${o.total.toFixed(2)}</td><td><span class="adm-pill">${esc(o.status)}</span></td></tr>`).join('')}
                </tbody>
              </table></div>
            `}
          </div>
          <div class="adm-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
              <h3 style="margin:0;font-size:1.1rem;">Low-Stock Alerts</h3>
              <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admLoadSection('inventory')">Inventory</button>
            </div>
            ${ov.lowStockProducts.length === 0 ? '<p style="color:#8A716A;margin:0;">All products are well stocked.</p>' : ov.lowStockProducts.slice(0, 6).map(p => `
              <div style="display:flex;justify-content:space-between;padding:0.45rem 0;border-bottom:1px solid #F5EDE4;">
                <div><strong style="font-size:0.86rem;">${esc(p.name)}</strong><div style="font-size:0.74rem;color:#8A716A;">${esc(p.brandName)}</div></div>
                <span class="adm-pill ${p.stock === 0 ? 'bad' : 'warn'}">${p.stock} left</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="adm-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
            <h3 style="margin:0;font-size:1.1rem;">Recent Customer Registrations</h3>
            <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admLoadSection('customers')">All Customers</button>
          </div>
          <div class="adm-table-wrap"><table class="adm-table">
            <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Joined</th></tr></thead>
            <tbody>
              ${(ov.recentCustomers || []).map(c => `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.email)}</td><td><span class="adm-pill ${c.isActive ? 'ok' : 'bad'}">${c.isActive ? 'Active' : 'Disabled'}</span></td><td>${esc((c.createdAt || '').slice(0, 10))}</td></tr>`).join('')}
            </tbody>
          </table></div>
        </div>
      `;
      return;
    }

    if (sec === 'products') {
      main.innerHTML = `
        <div class="adm-card" style="margin-bottom:1rem;display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <input class="adm-input" style="max-width:340px;" id="admProdSearch" value="${esc(state.productSearch)}" placeholder="Search products or brands..." oninput="window.admSearchProducts(this.value)">
          <button class="adm-btn" onclick="window.admOpenProductModal(null)">+ Add New Product</button>
        </div>
        <div class="adm-card adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Product</th><th>Brand</th><th>Category</th><th>Price</th><th>Stock</th><th>Flags</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.products.map(p => `
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:0.65rem;">
                      <img src="${esc(p.image)}" alt="" style="width:40px;height:40px;border-radius:8px;object-fit:cover;background:#FAF2EA;">
                      <div><strong>${esc(p.name)}</strong><div style="font-size:0.74rem;color:#8A716A;">${esc(p.id)}</div></div>
                    </div>
                  </td>
                  <td>${esc(p.brandName)}</td>
                  <td>${esc(p.category)}</td>
                  <td>$${Number(p.price).toFixed(2)} ${p.discountPercent ? `<span class="adm-pill">${p.discountPercent}% OFF</span>` : ''}</td>
                  <td><span class="adm-pill ${p.stock <= 0 ? 'bad' : p.stock <= p.lowStockThreshold ? 'warn' : 'ok'}">${p.stock}</span></td>
                  <td>${p.isBestseller ? '<span class="adm-pill">Featured</span> ' : ''}${p.isNewArrival ? '<span class="adm-pill ok">New</span>' : ''}</td>
                  <td style="white-space:nowrap;">
                    <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admOpenProductModal('${esc(p.id)}')">Edit</button>
                    <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.admDeleteProduct('${esc(p.id)}')">Delete</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (sec === 'categories') {
      main.innerHTML = `
        <div class="adm-card" style="margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;">Categories (${state.categories.length})</h3>
          <button class="adm-btn" onclick="window.admOpenCategoryModal(null)">+ Add Category</button>
        </div>
        <div class="adm-card adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Name</th><th>Slug</th><th>Description</th><th>Products</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.categories.map(c => `
                <tr>
                  <td><strong>${esc(c.name)}</strong></td>
                  <td><code>${esc(c.slug)}</code></td>
                  <td style="max-width:360px;color:#6B5751;">${esc(c.description)}</td>
                  <td>${c.productCount}</td>
                  <td style="white-space:nowrap;">
                    <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admOpenCategoryModal('${esc(c.id)}')">Edit</button>
                    <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.admDeleteCategory('${esc(c.id)}')">Delete</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (sec === 'brands') {
      main.innerHTML = `
        <div class="adm-card" style="margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;">Brand Partners (${state.brands.length})</h3>
          <button class="adm-btn" onclick="window.admOpenBrandModal(null)">+ Add Brand</button>
        </div>
        <div class="adm-card adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Brand</th><th>Origin</th><th>Tagline</th><th>Products</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.brands.map(b => `
                <tr>
                  <td><strong>${esc(b.name)}</strong></td>
                  <td>${esc(b.origin)}</td>
                  <td>${esc(b.tagline)}</td>
                  <td>${b.productCount}</td>
                  <td><button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admOpenBrandModal('${esc(b.id)}')">Edit</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (sec === 'orders') {
      const statuses = ['all', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
      const paymentStatuses = ['all', 'Paid', 'Pending', 'Processing', 'Failed', 'Cancelled', 'Refunded'];
      const pm = state.orderMetrics || {};
      const payPill = (ps) => {
        const cls = ps === 'Paid' ? 'ok' : (ps === 'Failed' || ps === 'Cancelled' ? 'bad' : (ps === 'Refunded' ? 'info' : 'warn'));
        return `<span class="adm-pill ${cls}">${esc(ps || 'Pending')}</span>`;
      };
      main.innerHTML = `
        <div class="adm-kpis" style="margin-bottom:1rem;">
          <div class="adm-card"><div class="adm-kpi-label">Total Orders</div><div class="adm-kpi-val">${pm.totalOrders || 0}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Successful Payments</div><div class="adm-kpi-val" style="color:#166534;">${pm.paidPayments || 0}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Pending Payments</div><div class="adm-kpi-val" style="color:#9A6700;">${pm.pendingPayments || 0}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Failed Payments</div><div class="adm-kpi-val" style="color:#991B1B;">${pm.failedPayments || 0}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Refunded Payments</div><div class="adm-kpi-val" style="color:#1E40AF;">${pm.refundedPayments || 0}</div></div>
        </div>
        <div class="adm-card" style="margin-bottom:1rem;display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;">
          <input class="adm-input" style="max-width:280px;" value="${esc(state.orderSearch)}" placeholder="Search order #, txn ID, or customer..." oninput="state.orderSearch=this.value; window.admLoadSection('orders')">
          <select class="adm-select" style="max-width:190px;" onchange="state.orderStatus=this.value; window.admLoadSection('orders')">
            ${statuses.map(s => `<option value="${s}" ${state.orderStatus === s ? 'selected' : ''}>${s === 'all' ? 'All Order Statuses' : s}</option>`).join('')}
          </select>
          <select class="adm-select" style="max-width:195px;" onchange="state.orderPaymentStatus=this.value; window.admLoadSection('orders')">
            ${paymentStatuses.map(s => `<option value="${s}" ${state.orderPaymentStatus === s ? 'selected' : ''}>${s === 'all' ? 'All Payment Statuses' : 'Payment: ' + s}</option>`).join('')}
          </select>
        </div>
        <div class="adm-card adm-table-wrap">
          ${state.orders.length === 0 ? '<p style="color:#8A716A;margin:0;">No orders found.</p>' : `
            <table class="adm-table">
              <thead><tr><th>Order #</th><th>Customer</th><th>Payment &amp; Txn ID</th><th>Payment Status</th><th>Total</th><th>Order Status</th><th>Update Status</th><th>Details</th></tr></thead>
              <tbody>
                ${state.orders.map(o => `
                  <tr>
                    <td><strong>${esc(o.orderNumber)}</strong><div style="font-size:0.72rem;color:#8A716A;">${esc((o.createdAt || '').slice(0, 10))}</div></td>
                    <td>${esc(o.customerName)}<div style="font-size:0.74rem;color:#8A716A;">${esc(o.customerEmail)}</div></td>
                    <td>
                      <div style="font-weight:600;font-size:0.84rem;">${esc((o.paymentMethod || o.paymentMode || 'cod').toUpperCase())}</div>
                      <div style="font-size:0.72rem;color:#8A716A;">${o.razorpayPaymentId ? esc(o.razorpayPaymentId) : (o.paypalCaptureId ? esc(o.paypalCaptureId) : (o.razorpayOrderId ? esc(o.razorpayOrderId) : (o.paypalOrderId ? esc(o.paypalOrderId) : '—')))}</div>
                      <div style="font-size:0.7rem;color:#8A716A;">${esc((o.paymentDate || o.createdAt || '').slice(0, 10))}</div>
                    </td>
                    <td>${payPill(o.paymentStatus)}</td>
                    <td><strong>$${o.total.toFixed(2)}</strong>${o.paymentAmountInr ? `<div style="font-size:0.72rem;color:#8A716A;">₹${o.paymentAmountInr.toFixed(2)}</div>` : ''}</td>
                    <td><span class="adm-pill">${esc(o.status)}</span></td>
                    <td>
                      <select class="adm-select" style="min-width:130px;" onchange="window.admUpdateOrderStatus('${esc(o.id)}', this.value)">
                        ${['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                      </select>
                    </td>
                    <td><button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admViewOrder('${esc(o.id)}')">View</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      `;
      return;
    }

    if (sec === 'customers') {
      main.innerHTML = `
        <div class="adm-card adm-table-wrap">
          <h3 style="margin:0 0 1rem;">Registered Customers (${state.customers.length})</h3>
          <table class="adm-table">
            <thead><tr><th>Name</th><th>Email</th><th>Orders</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.customers.map(u => `
                <tr>
                  <td><strong>${esc(u.name)}</strong></td>
                  <td>${esc(u.email)}</td>
                  <td>${u.ordersCount}</td>
                  <td><span class="adm-pill ${u.isActive ? 'ok' : 'bad'}">${u.isActive ? 'Active' : 'Disabled'}</span></td>
                  <td>${esc((u.createdAt || '').slice(0, 10))}</td>
                  <td style="white-space:nowrap;">
                    <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admViewCustomer('${esc(u.id)}')">Profile & Orders</button>
                    <button class="adm-btn ${u.isActive ? 'adm-btn-danger' : 'adm-btn-sec'} adm-btn-sm" onclick="window.admToggleCustomer('${esc(u.id)}', ${!u.isActive})">${u.isActive ? 'Disable' : 'Activate'}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (sec === 'inventory') {
      main.innerHTML = `
        <div class="adm-card adm-table-wrap" style="margin-bottom:1.25rem;">
          <h3 style="margin:0 0 1rem;">Stock & Low-Stock Tracking (${state.inventory.length})</h3>
          <table class="adm-table">
            <thead><tr><th>Product</th><th>Brand</th><th>Stock</th><th>Threshold</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>
              ${state.inventory.map(p => `
                <tr>
                  <td><strong>${esc(p.name)}</strong></td>
                  <td>${esc(p.brandName)}</td>
                  <td><input class="adm-input" type="number" min="0" style="width:82px;" id="inv-stk-${esc(p.id)}" value="${p.stock}"></td>
                  <td><input class="adm-input" type="number" min="0" style="width:74px;" id="inv-thr-${esc(p.id)}" value="${p.lowStockThreshold}"></td>
                  <td><span class="adm-pill ${p.stock === 0 ? 'bad' : p.stock <= p.lowStockThreshold ? 'warn' : 'ok'}">${p.stock === 0 ? 'Out of Stock' : p.stock <= p.lowStockThreshold ? 'Low Stock' : 'In Stock'}</span></td>
                  <td><button class="adm-btn adm-btn-sm" onclick="window.admSaveInventory('${esc(p.id)}')">Save</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="adm-card adm-table-wrap">
          <h3 style="margin:0 0 1rem;">Recent Inventory History</h3>
          ${state.inventoryLogs.length === 0 ? '<p style="color:#8A716A;margin:0;">No inventory adjustments recorded yet.</p>' : `
            <table class="adm-table">
              <thead><tr><th>Date</th><th>Product</th><th>Delta</th><th>New Stock</th><th>Reason</th><th>By</th></tr></thead>
              <tbody>
                ${state.inventoryLogs.map(l => `<tr><td>${esc((l.created_at || '').slice(0, 19).replace('T', ' '))}</td><td>${esc(l.product_name || l.product_id)}</td><td>${l.delta >= 0 ? '+' + l.delta : l.delta}</td><td>${l.new_stock}</td><td>${esc(l.reason)}</td><td>${esc(l.admin_name || 'System')}</td></tr>`).join('')}
              </tbody>
            </table>
          `}
        </div>
      `;
      return;
    }

    if (sec === 'reviews') {
      main.innerHTML = `
        <div class="adm-card adm-table-wrap">
          <h3 style="margin:0 0 1rem;">Customer Reviews (${state.reviews.length})</h3>
          ${state.reviews.length === 0 ? '<p style="color:#8A716A;margin:0;">No reviews yet.</p>' : `
            <table class="adm-table">
              <thead><tr><th>Product</th><th>Author</th><th>Rating</th><th>Review</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${state.reviews.map(r => `
                  <tr>
                    <td><strong>${esc(r.product_name)}</strong></td>
                    <td>${esc(r.author_name)}</td>
                    <td>★ ${r.rating}</td>
                    <td style="max-width:340px;"><strong>${esc(r.title)}</strong><div style="font-size:0.78rem;color:#6B5751;">${esc(r.comment)}</div></td>
                    <td><span class="adm-pill ${r.status === 'approved' ? 'ok' : r.status === 'hidden' ? 'bad' : 'warn'}">${esc(r.status)}</span></td>
                    <td style="white-space:nowrap;">
                      <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admModerateReview('${esc(r.id)}', 'approved')">Approve</button>
                      <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admModerateReview('${esc(r.id)}', 'hidden')">Hide</button>
                      <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.admDeleteReview('${esc(r.id)}')">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      `;
      return;
    }

    if (sec === 'collections') {
      main.innerHTML = `
        <div class="adm-card" style="margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;">Skincare & Beauty Collections (${state.collections.length})</h3>
          <button class="adm-btn" onclick="window.admOpenCollectionModal(null)">+ Create Collection</button>
        </div>
        <div class="adm-grid-2">
          ${state.collections.map(c => `
            <div class="adm-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;margin-bottom:0.65rem;">
                <div>
                  <span class="adm-pill">${esc(c.id)}</span>
                  <h3 style="margin:0.4rem 0 0.15rem;font-size:1.15rem;">${esc(c.name)}</h3>
                  <div style="font-size:0.82rem;color:#B47578;font-weight:600;">${esc(c.tagline)}</div>
                </div>
                <span class="adm-pill ok">${c.productCount} products</span>
              </div>
              <p style="font-size:0.84rem;color:#6B5751;margin:0 0 1rem;">${esc(c.description)}</p>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button class="adm-btn adm-btn-sm" onclick="window.admOpenCollectionProductsModal('${esc(c.id)}')">Assign Products</button>
                <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admOpenCollectionModal('${esc(c.id)}')">Edit Banner & Details</button>
                <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.admDeleteCollection('${esc(c.id)}')">Delete</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      return;
    }

    if (sec === 'concerns') {
      main.innerHTML = `
        <div class="adm-card adm-table-wrap">
          <h3 style="margin:0 0 1rem;">Skincare Concerns Coverage (${state.concerns.length})</h3>
          <table class="adm-table">
            <thead><tr><th>Skincare Concern</th><th>Catalog Products</th><th>Customer Profiles</th></tr></thead>
            <tbody>
              ${state.concerns.map(c => `<tr><td><strong>${esc(c.concern)}</strong></td><td>${c.productCount} products</td><td>${c.customerCount} customers</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (sec === 'enquiries') {
      const st = state.enquiryStats || { total: 0, newCount: 0, repliedCount: 0, resolvedCount: 0 };
      const pg = state.enquiryPagination || { page: 1, totalPages: 1, totalFiltered: 0 };
      const enqPill = (s) => {
        if (s === 'RESOLVED') return '<span class="adm-pill ok">Resolved</span>';
        if (s === 'REPLIED') return '<span class="adm-pill info">Replied</span>';
        return '<span class="adm-pill warn">New</span>';
      };
      main.innerHTML = `
        <div class="adm-kpi-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
          <div class="adm-card"><div class="adm-kpi-label">Total Enquiries</div><div class="adm-kpi-val">${st.total}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">New Enquiries</div><div class="adm-kpi-val" style="color:#8A5300;">${st.newCount}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Replied Enquiries</div><div class="adm-kpi-val" style="color:#1D568C;">${st.repliedCount}</div></div>
          <div class="adm-card"><div class="adm-kpi-label">Resolved Enquiries</div><div class="adm-kpi-val" style="color:#20623A;">${st.resolvedCount}</div></div>
        </div>
        <div class="adm-card" style="margin-bottom:1rem;display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;">
          <input class="adm-input" style="max-width:280px;" id="admEnqSearchInp" placeholder="Search customer name or email..." value="${esc(state.enquirySearch)}">
          <select class="adm-select" style="max-width:170px;" onchange="state.enquiryStatus=this.value; state.enquiryPage=1; window.admLoadSection('enquiries')">
            ${['ALL', 'NEW', 'REPLIED', 'RESOLVED'].map(s => `<option value="${s}" ${state.enquiryStatus === s ? 'selected' : ''}>${s === 'ALL' ? 'All Statuses' : s}</option>`).join('')}
          </select>
          <select class="adm-select" style="max-width:170px;" onchange="state.enquirySort=this.value; state.enquiryPage=1; window.admLoadSection('enquiries')">
            <option value="newest" ${state.enquirySort === 'newest' ? 'selected' : ''}>Newest First</option>
            <option value="oldest" ${state.enquirySort === 'oldest' ? 'selected' : ''}>Oldest First</option>
          </select>
          <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="state.enquirySearch=document.getElementById('admEnqSearchInp').value.trim(); state.enquiryPage=1; window.admLoadSection('enquiries')">Search</button>
        </div>
        <div class="adm-card adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Customer</th><th>Subject</th><th>Message Preview</th><th>Status</th><th>Submitted</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.enquiries.map(e => `
                <tr>
                  <td><strong>${esc(e.customerName)}</strong><div style="font-size:0.76rem;color:#8A716A;">${esc(e.email)}${e.phone ? ' • ' + esc(e.phone) : ''}</div></td>
                  <td>${esc(e.subject)}</td>
                  <td style="max-width:280px;color:#6B5751;">${esc(e.message.length > 78 ? e.message.slice(0, 78) + '…' : e.message)}</td>
                  <td>${enqPill(e.status)}</td>
                  <td style="font-size:0.8rem;color:#8A716A;white-space:nowrap;">${new Date(e.createdAt).toLocaleString()}</td>
                  <td style="white-space:nowrap;">
                    <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admOpenEnquiryModal('${esc(e.id)}')">View</button>
                    <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.admDeleteEnquiry('${esc(e.id)}')">Delete</button>
                  </td>
                </tr>
              `).join('') || '<tr><td colspan="6" style="text-align:center;color:#8A716A;padding:2rem;">No customer enquiries found.</td></tr>'}
            </tbody>
          </table>
          ${pg.totalPages > 1 ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1rem;padding-top:0.75rem;border-top:1px solid #F3EAE0;font-size:0.82rem;color:#8A716A;">
              <span>Page ${pg.page} of ${pg.totalPages} (${pg.totalFiltered} matching)</span>
              <div style="display:flex;gap:0.4rem;">
                <button class="adm-btn adm-btn-sec adm-btn-sm" ${pg.page <= 1 ? 'disabled' : ''} onclick="state.enquiryPage=${pg.page - 1}; window.admLoadSection('enquiries')">Prev</button>
                <button class="adm-btn adm-btn-sec adm-btn-sm" ${pg.page >= pg.totalPages ? 'disabled' : ''} onclick="state.enquiryPage=${pg.page + 1}; window.admLoadSection('enquiries')">Next</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
      const enqInp = document.getElementById('admEnqSearchInp');
      if (enqInp) enqInp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') { state.enquirySearch = enqInp.value.trim(); state.enquiryPage = 1; loadSection('enquiries'); }
      });
      return;
    }

    if (sec === 'settings') {
      const s = state.settings || {};
      main.innerHTML = `
        <div class="adm-grid-2">
          <form class="adm-card" id="admStoreSettingsForm">
            <h3 style="margin:0 0 1rem;">Storefront Settings</h3>
            <div style="margin-bottom:0.85rem;"><label class="adm-kpi-label">Store Name</label><input class="adm-input" id="setStoreName" value="${esc(s.store_name || 'Dear Skin')}"></div>
            <div style="margin-bottom:0.85rem;"><label class="adm-kpi-label">Support Email</label><input class="adm-input" id="setSupportEmail" value="${esc(s.support_email || '')}"></div>
            <div style="margin-bottom:0.85rem;"><label class="adm-kpi-label">Free Shipping Threshold ($)</label><input class="adm-input" type="number" id="setShipThresh" value="${esc(s.free_shipping_threshold || '35')}"></div>
            <div style="margin-bottom:1rem;"><label class="adm-kpi-label">Announcement Bar Text</label><textarea class="adm-textarea" rows="2" id="setPromoText">${esc(s.promo_banner_text || '')}</textarea></div>
            <button type="submit" class="adm-btn">Save Store Settings</button>
          </form>
          <form class="adm-card" id="admPasswordChangeForm">
            <h3 style="margin:0 0 1rem;">Change Administrator Password</h3>
            <div style="margin-bottom:0.85rem;"><label class="adm-kpi-label">Current Password</label><input class="adm-input" type="password" id="setCurPw" required></div>
            <div style="margin-bottom:1rem;"><label class="adm-kpi-label">New Password (min 8 chars)</label><input class="adm-input" type="password" id="setNewPw" required></div>
            <button type="submit" class="adm-btn">Update Admin Password</button>
          </form>
        </div>
      `;
      document.getElementById('admStoreSettingsForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          await global.GloworaAPI.admin.updateSettings({
            store_name: document.getElementById('setStoreName').value,
            support_email: document.getElementById('setSupportEmail').value,
            free_shipping_threshold: document.getElementById('setShipThresh').value,
            promo_banner_text: document.getElementById('setPromoText').value
          });
          toast('Store settings saved.');
        } catch (err) { toast(err.message); }
      });
      document.getElementById('admPasswordChangeForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          await global.GloworaAPI.admin.updateSettings({
            currentPassword: document.getElementById('setCurPw').value,
            newPassword: document.getElementById('setNewPw').value
          });
          document.getElementById('setCurPw').value = '';
          document.getElementById('setNewPw').value = '';
          toast('Administrator password updated.');
        } catch (err) { toast(err.message); }
      });
    }
  }

  // Interactive Handlers
  let prodSearchTimer = null;
  global.admSearchProducts = (q) => {
    state.productSearch = q;
    clearTimeout(prodSearchTimer);
    prodSearchTimer = setTimeout(() => loadSection('products'), 250);
  };

  global.admOpenProductModal = (prodId) => {
    const p = prodId ? state.products.find(x => x.id === prodId) : null;
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
        <h2 style="margin:0;font-family:'DM Sans',system-ui,sans-serif;">${p ? 'Edit Product' : 'Add New Product'}</h2>
        <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admCloseModal()">✕</button>
      </div>
      <form id="admProdForm">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;margin-bottom:0.8rem;">
          <div><label class="adm-kpi-label">Product Name</label><input class="adm-input" id="pfName" value="${esc(p ? p.name : '')}" required></div>
          <div><label class="adm-kpi-label">Subtitle</label><input class="adm-input" id="pfSub" value="${esc(p ? p.subtitle : '')}"></div>
          <div><label class="adm-kpi-label">Brand</label><select class="adm-select" id="pfBrand">${state.brands.map(b => `<option value="${esc(b.id)}" ${p && p.brandId === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></div>
          <div><label class="adm-kpi-label">Category</label><select class="adm-select" id="pfCat">${state.categories.map(c => `<option value="${esc(c.id)}" ${p && p.categoryId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
          <div><label class="adm-kpi-label">Price ($)</label><input class="adm-input" type="number" step="0.01" id="pfPrice" value="${p ? p.price : '24'}" required></div>
          <div><label class="adm-kpi-label">Original Price ($)</label><input class="adm-input" type="number" step="0.01" id="pfOrig" value="${p && p.originalPrice ? p.originalPrice : ''}"></div>
          <div><label class="adm-kpi-label">Discount (%)</label><input class="adm-input" type="number" min="0" max="95" id="pfDisc" value="${p ? p.discountPercent : 0}"></div>
          <div><label class="adm-kpi-label">Stock Quantity</label><input class="adm-input" type="number" min="0" id="pfStock" value="${p ? p.stock : 25}" required></div>
          <div><label class="adm-kpi-label">Subcategory</label><input class="adm-input" id="pfSubcat" value="${esc(p ? p.subcategory : '')}"></div>
          <div><label class="adm-kpi-label">Skin Types (comma separated)</label><input class="adm-input" id="pfSkin" value="${esc(p ? (p.skinTypes || []).join(', ') : 'Dry, Normal, Combination')}"></div>
          <div style="grid-column:1/-1;"><label class="adm-kpi-label">Skincare Concerns (comma separated)</label><input class="adm-input" id="pfConcerns" value="${esc(p ? (p.concerns || []).join(', ') : 'Dryness & Dehydration')}"></div>
          <div style="grid-column:1/-1;"><label class="adm-kpi-label">Collections (comma separated IDs)</label><input class="adm-input" id="pfCols" value="${esc(p ? (p.collections || []).join(', ') : 'daily-skincare-essentials')}"></div>
          <div style="grid-column:1/-1;">
            <label class="adm-kpi-label">Product Image URL or Upload</label>
            <div style="display:flex;gap:0.5rem;align-items:center;">
              <input class="adm-input" id="pfImg" value="${esc(p ? p.image : 'assets/images/products/skin/klairs-supple-toner.jpg')}">
              <input type="file" id="pfFile" accept="image/png,image/jpeg,image/webp" style="max-width:200px;font-size:0.78rem;">
            </div>
          </div>
          <div style="grid-column:1/-1;"><label class="adm-kpi-label">Description</label><textarea class="adm-textarea" rows="3" id="pfDesc">${esc(p ? p.description : '')}</textarea></div>
        </div>
        <div style="display:flex;gap:1.25rem;margin-bottom:1.1rem;font-size:0.88rem;">
          <label><input type="checkbox" id="pfBest" ${p && p.isBestseller ? 'checked' : ''}> Featured / Bestseller</label>
          <label><input type="checkbox" id="pfNew" ${p && p.isNewArrival ? 'checked' : ''}> New Arrival</label>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="adm-btn adm-btn-sec" onclick="window.admCloseModal()">Cancel</button>
          <button type="submit" class="adm-btn">${p ? 'Save Changes' : 'Create Product'}</button>
        </div>
      </form>
    `);

    document.getElementById('pfFile').addEventListener('change', (ev) => {
      const file = ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const up = await global.GloworaAPI.admin.uploadImage(reader.result);
          if (up && up.url) {
            document.getElementById('pfImg').value = up.url;
            toast('Image uploaded cleanly.');
          }
        } catch (err) { toast(err.message); }
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('admProdForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const splitList = (v) => String(v || '').split(',').map(s => s.trim()).filter(Boolean);
      const payload = {
        name: document.getElementById('pfName').value.trim(),
        subtitle: document.getElementById('pfSub').value.trim(),
        brandId: document.getElementById('pfBrand').value,
        categoryId: document.getElementById('pfCat').value,
        price: Number(document.getElementById('pfPrice').value),
        originalPrice: document.getElementById('pfOrig').value ? Number(document.getElementById('pfOrig').value) : null,
        discountPercent: Number(document.getElementById('pfDisc').value || 0),
        stock: Number(document.getElementById('pfStock').value || 0),
        subcategory: document.getElementById('pfSubcat').value.trim(),
        skinTypes: splitList(document.getElementById('pfSkin').value),
        concerns: splitList(document.getElementById('pfConcerns').value),
        collections: splitList(document.getElementById('pfCols').value),
        image: document.getElementById('pfImg').value.trim(),
        description: document.getElementById('pfDesc').value.trim(),
        isBestseller: document.getElementById('pfBest').checked,
        isNewArrival: document.getElementById('pfNew').checked
      };
      try {
        if (p) await global.GloworaAPI.admin.updateProduct(p.id, payload);
        else await global.GloworaAPI.admin.createProduct(payload);
        closeModal();
        toast(p ? 'Product updated.' : 'Product created.');
        loadSection('products');
      } catch (err) { toast(err.message); }
    });
  };

  global.admDeleteProduct = async (id) => {
    if (!confirm('Delete this product from the catalog?')) return;
    try {
      await global.GloworaAPI.admin.deleteProduct(id);
      toast('Product deleted.');
      loadSection('products');
    } catch (err) { toast(err.message); }
  };

  global.admOpenCategoryModal = (catId) => {
    const c = catId ? state.categories.find(x => x.id === catId) : null;
    openModal(`
      <h2 style="margin-top:0;font-family:'DM Sans',system-ui,sans-serif;">${c ? 'Edit Category' : 'Add Category'}</h2>
      <form id="admCatForm">
        <div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Name</label><input class="adm-input" id="cfName" value="${esc(c ? c.name : '')}" required></div>
        <div style="margin-bottom:1rem;"><label class="adm-kpi-label">Description</label><textarea class="adm-textarea" id="cfDesc">${esc(c ? c.description : '')}</textarea></div>
        <div style="display:flex;justify-content:flex-end;gap:0.6rem;">
          <button type="button" class="adm-btn adm-btn-sec" onclick="window.admCloseModal()">Cancel</button>
          <button type="submit" class="adm-btn">Save Category</button>
        </div>
      </form>
    `);
    document.getElementById('admCatForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      try {
        const payload = { name: document.getElementById('cfName').value.trim(), description: document.getElementById('cfDesc').value.trim() };
        if (c) await global.GloworaAPI.admin.updateCategory(c.id, payload);
        else await global.GloworaAPI.admin.createCategory(payload);
        closeModal();
        toast('Category saved.');
        loadSection('categories');
      } catch (err) { toast(err.message); }
    });
  };

  global.admDeleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return;
    try {
      await global.GloworaAPI.admin.deleteCategory(id);
      toast('Category deleted.');
      loadSection('categories');
    } catch (err) { toast(err.message); }
  };

  global.admOpenBrandModal = (brandId) => {
    const b = brandId ? state.brands.find(x => x.id === brandId) : null;
    openModal(`
      <h2 style="margin-top:0;font-family:'DM Sans',system-ui,sans-serif;">${b ? 'Edit Brand' : 'Add Brand'}</h2>
      <form id="admBrandForm">
        <div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Brand Name</label><input class="adm-input" id="bfName" value="${esc(b ? b.name : '')}" required></div>
        <div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Origin</label><input class="adm-input" id="bfOrigin" value="${esc(b ? b.origin : '')}"></div>
        <div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Tagline</label><input class="adm-input" id="bfTag" value="${esc(b ? b.tagline : '')}"></div>
        <div style="margin-bottom:1rem;"><label class="adm-kpi-label">Description</label><textarea class="adm-textarea" id="bfDesc">${esc(b ? b.description : '')}</textarea></div>
        <div style="display:flex;justify-content:flex-end;gap:0.6rem;">
          <button type="button" class="adm-btn adm-btn-sec" onclick="window.admCloseModal()">Cancel</button>
          <button type="submit" class="adm-btn">Save Brand</button>
        </div>
      </form>
    `);
    document.getElementById('admBrandForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      try {
        const payload = {
          name: document.getElementById('bfName').value.trim(),
          origin: document.getElementById('bfOrigin').value.trim(),
          tagline: document.getElementById('bfTag').value.trim(),
          description: document.getElementById('bfDesc').value.trim()
        };
        if (b) await global.GloworaAPI.admin.updateBrand(b.id, payload);
        else await global.GloworaAPI.admin.createBrand(payload);
        closeModal();
        toast('Brand saved.');
        loadSection('brands');
      } catch (err) { toast(err.message); }
    });
  };

  global.admUpdateOrderStatus = async (orderId, status) => {
    try {
      await global.GloworaAPI.admin.updateOrderStatus(orderId, status);
      toast(`Order updated to ${status}.`);
      loadSection('orders');
    } catch (err) { toast(err.message); }
  };

  global.admViewOrder = async (orderId) => {
    try {
      const { order: o } = await global.GloworaAPI.admin.orderDetails(orderId);
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <h2 style="margin:0;font-family:'DM Sans',system-ui,sans-serif;">Order ${esc(o.orderNumber)}</h2>
          <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admCloseModal()">✕</button>
        </div>
        <p><strong>Customer:</strong> ${esc(o.customerName)} (${esc(o.customerEmail)})</p>
        <p><strong>Shipping:</strong> ${esc(o.shippingAddress)}, ${esc(o.cityZip)}</p>
        <p><strong>Payment:</strong> ${esc(o.paymentMethod)} • <strong>Status:</strong> ${esc(o.paymentStatus)}</p>
        ${o.razorpayOrderId ? `<p><strong>Razorpay Order ID:</strong> <code>${esc(o.razorpayOrderId)}</code>${o.razorpayPaymentId ? ` • <strong>Payment ID:</strong> <code>${esc(o.razorpayPaymentId)}</code>` : ''}</p>` : ''}
        ${o.paypalOrderId ? `<p><strong>PayPal Order ID:</strong> <code>${esc(o.paypalOrderId)}</code>${o.paypalCaptureId ? ` • <strong>Capture ID:</strong> <code>${esc(o.paypalCaptureId)}</code>` : ''}</p>` : ''}
        ${o.paymentVerifiedAt ? `<p><strong>Verified At:</strong> ${new Date(o.paymentVerifiedAt).toLocaleString()}</p>` : ''}
        <div class="adm-table-wrap"><table class="adm-table">
          <thead><tr><th>Item</th><th>Size</th><th>Qty</th><th>Total</th></tr></thead>
          <tbody>${(o.items || []).map(i => `<tr><td>${esc(i.brandName)} — ${esc(i.productName)}</td><td>${esc(i.size)}</td><td>${i.quantity}</td><td>$${i.lineTotal.toFixed(2)}</td></tr>`).join('')}</tbody>
        </table></div>
        <div style="text-align:right;margin-top:1rem;font-size:1rem;"><strong>Total: $${o.total.toFixed(2)}</strong></div>
      `);
    } catch (err) { toast(err.message); }
  };

  global.admViewCustomer = async (userId) => {
    try {
      const res = await global.GloworaAPI.admin.userDetails(userId);
      const u = res.user;
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <h2 style="margin:0;font-family:'DM Sans',system-ui,sans-serif;">${esc(u.name)}</h2>
          <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admCloseModal()">✕</button>
        </div>
        <p><strong>Email:</strong> ${esc(u.email)} • <strong>Skin Type:</strong> ${esc(u.skinType)} • <strong>Status:</strong> ${u.isActive ? 'Active' : 'Disabled'}</p>
        <h4 style="margin:1rem 0 0.5rem;">Order History (${(res.orders || []).length})</h4>
        ${(res.orders || []).length === 0 ? '<p style="color:#8A716A;">No orders placed yet.</p>' : res.orders.map(o => `<div style="padding:0.45rem 0;border-bottom:1px solid #F5EDE4;"><strong>${esc(o.orderNumber)}</strong> • $${o.total.toFixed(2)} • ${esc(o.status)}</div>`).join('')}
      `);
    } catch (err) { toast(err.message); }
  };

  global.admOpenEnquiryModal = async (id) => {
    try {
      const { enquiry: e } = await global.GloworaAPI.admin.enquiryDetails(id);
      const pill = e.status === 'RESOLVED' ? '<span class="adm-pill ok">Resolved</span>'
        : (e.status === 'REPLIED' ? '<span class="adm-pill info">Replied</span>' : '<span class="adm-pill warn">New</span>');
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;margin-bottom:1rem;">
          <div>
            <h2 style="margin:0;font-family:'DM Sans',system-ui,sans-serif;">${esc(e.subject)}</h2>
            <div style="font-size:0.82rem;color:#8A716A;margin-top:0.25rem;">Submitted ${new Date(e.createdAt).toLocaleString()}</div>
          </div>
          <div>${pill}</div>
        </div>
        <div style="background:#FFF9F2;border:1px solid #EDE2D6;border-radius:12px;padding:0.9rem 1rem;margin-bottom:1rem;font-size:0.88rem;">
          <div><strong>Customer:</strong> ${esc(e.customerName)}</div>
          <div><strong>Email:</strong> <a href="mailto:${esc(e.email)}" style="color:#A66F72;">${esc(e.email)}</a></div>
          ${e.phone ? `<div><strong>Phone:</strong> ${esc(e.phone)}</div>` : ''}
        </div>
        <div style="margin-bottom:1rem;">
          <div class="adm-kpi-label">Customer Message</div>
          <div style="background:#FFFFFF;border:1px solid #EDE2D6;border-radius:10px;padding:0.85rem 1rem;white-space:pre-wrap;line-height:1.55;font-size:0.9rem;">${esc(e.message)}</div>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:1rem;">
          <button type="button" class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admQuickEnquiryStatus('${esc(e.id)}', 'NEW')">Mark as New</button>
          <button type="button" class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admQuickEnquiryStatus('${esc(e.id)}', 'REPLIED')">Mark as Replied</button>
          <button type="button" class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admQuickEnquiryStatus('${esc(e.id)}', 'RESOLVED')">Mark as Resolved</button>
        </div>
        <form id="admEnqDetailForm">
          <div style="margin-bottom:0.85rem;">
            <label class="adm-kpi-label">Status</label>
            <select class="adm-select" id="enqStatusSel">
              <option value="NEW" ${e.status === 'NEW' ? 'selected' : ''}>NEW</option>
              <option value="REPLIED" ${e.status === 'REPLIED' ? 'selected' : ''}>REPLIED</option>
              <option value="RESOLVED" ${e.status === 'RESOLVED' ? 'selected' : ''}>RESOLVED</option>
            </select>
          </div>
          <div style="margin-bottom:0.85rem;">
            <label class="adm-kpi-label">Admin Response</label>
            <textarea class="adm-textarea" rows="3" id="enqResponseInp" placeholder="Record your reply to the customer...">${esc(e.adminResponse)}</textarea>
          </div>
          <div style="margin-bottom:1rem;">
            <label class="adm-kpi-label">Internal Notes</label>
            <textarea class="adm-textarea" rows="2" id="enqNotesInp" placeholder="Internal concierge notes (not shown to customer)...">${esc(e.internalNotes)}</textarea>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;flex-wrap:wrap;">
            <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.admDeleteEnquiry('${esc(e.id)}', true)">Delete Enquiry</button>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <a class="adm-btn adm-btn-sec adm-btn-sm" href="mailto:${esc(e.email)}?subject=${encodeURIComponent('Re: ' + e.subject)}" onclick="const r=document.getElementById('enqResponseInp').value; if(r) this.href='mailto:${esc(e.email)}?subject='+encodeURIComponent('Re: ${esc(e.subject)}')+'&body='+encodeURIComponent(r);">Send via Email ↗</a>
              <button type="submit" class="adm-btn adm-btn-sm">Save Changes</button>
            </div>
          </div>
        </form>
      `);
      document.getElementById('admEnqDetailForm').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        try {
          await global.GloworaAPI.admin.updateEnquiry(e.id, {
            status: document.getElementById('enqStatusSel').value,
            adminResponse: document.getElementById('enqResponseInp').value.trim(),
            internalNotes: document.getElementById('enqNotesInp').value.trim()
          });
          toast('Enquiry saved.');
          closeModal();
          loadSection('enquiries');
        } catch (err) { toast(err.message); }
      });
    } catch (err) { toast(err.message); }
  };

  global.admQuickEnquiryStatus = async (id, status) => {
    try {
      await global.GloworaAPI.admin.updateEnquiry(id, { status });
      toast(`Enquiry marked ${status}.`);
      closeModal();
      loadSection('enquiries');
    } catch (err) { toast(err.message); }
  };

  global.admDeleteEnquiry = async (id, fromModal = false) => {
    if (!confirm('Delete this customer enquiry permanently?')) return;
    try {
      await global.GloworaAPI.admin.deleteEnquiry(id);
      toast('Enquiry deleted.');
      if (fromModal) closeModal();
      loadSection('enquiries');
    } catch (err) { toast(err.message); }
  };

  global.admToggleCustomer = async (userId, isActive) => {
    try {
      await global.GloworaAPI.admin.updateUser(userId, { isActive });
      toast(isActive ? 'Customer account activated.' : 'Customer account disabled.');
      loadSection('customers');
    } catch (err) { toast(err.message); }
  };

  global.admSaveInventory = async (productId) => {
    const stock = Number(document.getElementById(`inv-stk-${productId}`).value);
    const lowStockThreshold = Number(document.getElementById(`inv-thr-${productId}`).value);
    try {
      await global.GloworaAPI.admin.updateInventory(productId, { stock, lowStockThreshold });
      toast('Inventory updated.');
      loadSection('inventory');
    } catch (err) { toast(err.message); }
  };

  global.admModerateReview = async (id, status) => {
    try {
      await global.GloworaAPI.admin.moderateReview(id, status);
      toast(`Review marked ${status}.`);
      loadSection('reviews');
    } catch (err) { toast(err.message); }
  };

  global.admDeleteReview = async (id) => {
    if (!confirm('Delete this review permanently?')) return;
    try {
      await global.GloworaAPI.admin.deleteReview(id);
      toast('Review deleted.');
      loadSection('reviews');
    } catch (err) { toast(err.message); }
  };

  global.admOpenCollectionModal = (colId) => {
    const c = colId ? state.collections.find(x => x.id === colId) : null;
    openModal(`
      <h2 style="margin-top:0;font-family:'DM Sans',system-ui,sans-serif;">${c ? 'Edit Collection' : 'Create Collection'}</h2>
      <form id="admColForm">
        ${c ? '' : '<div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Collection Slug</label><input class="adm-input" id="colIdInp" placeholder="e.g. winter-barrier-edit"></div>'}
        <div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Name</label><input class="adm-input" id="colName" value="${esc(c ? c.name : '')}" required></div>
        <div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Tagline</label><input class="adm-input" id="colTag" value="${esc(c ? c.tagline : '')}"></div>
        <div style="margin-bottom:0.8rem;"><label class="adm-kpi-label">Banner Image URL</label><input class="adm-input" id="colImg" value="${esc(c ? c.bannerImg : '')}"></div>
        <div style="margin-bottom:1rem;"><label class="adm-kpi-label">Description</label><textarea class="adm-textarea" rows="3" id="colDesc">${esc(c ? c.description : '')}</textarea></div>
        <div style="display:flex;justify-content:flex-end;gap:0.6rem;">
          <button type="button" class="adm-btn adm-btn-sec" onclick="window.admCloseModal()">Cancel</button>
          <button type="submit" class="adm-btn">Save Collection</button>
        </div>
      </form>
    `);
    document.getElementById('admColForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      try {
        const payload = {
          name: document.getElementById('colName').value.trim(),
          tagline: document.getElementById('colTag').value.trim(),
          bannerImg: document.getElementById('colImg').value.trim(),
          description: document.getElementById('colDesc').value.trim()
        };
        if (c) {
          await global.GloworaAPI.admin.updateCollection(c.id, payload);
        } else {
          const slugVal = document.getElementById('colIdInp').value.trim();
          if (slugVal) payload.id = slugVal;
          await global.GloworaAPI.admin.createCollection(payload);
        }
        closeModal();
        toast('Collection saved.');
        loadSection('collections');
      } catch (err) { toast(err.message); }
    });
  };

  global.admOpenCollectionProductsModal = (colId) => {
    const c = state.collections.find(x => x.id === colId);
    if (!c) return;
    const assignedIds = new Set((c.products || []).map(p => p.id));
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
        <h2 style="margin:0;font-family:'DM Sans',system-ui,sans-serif;">Assign Products — ${esc(c.name)}</h2>
        <button class="adm-btn adm-btn-sec adm-btn-sm" onclick="window.admCloseModal()">✕</button>
      </div>
      <div style="max-height:360px;overflow-y:auto;border:1px solid #EDE2D6;border-radius:12px;padding:0.75rem;margin-bottom:1rem;">
        ${state.products.map(p => `
          <label style="display:flex;align-items:center;gap:0.65rem;padding:0.42rem 0.25rem;border-bottom:1px solid #F7EFE7;cursor:pointer;">
            <input type="checkbox" class="adm-col-prod-cb" value="${esc(p.id)}" ${assignedIds.has(p.id) ? 'checked' : ''}>
            <span style="font-size:0.85rem;"><strong>${esc(p.brandName)}</strong> — ${esc(p.name)}</span>
          </label>
        `).join('')}
      </div>
      <div style="display:flex;justify-content:flex-end;gap:0.6rem;">
        <button type="button" class="adm-btn adm-btn-sec" onclick="window.admCloseModal()">Cancel</button>
        <button type="button" class="adm-btn" onclick="window.admSaveCollectionProducts('${esc(c.id)}')">Save Assigned Products</button>
      </div>
    `);
  };

  global.admSaveCollectionProducts = async (colId) => {
    const ids = Array.from(document.querySelectorAll('.adm-col-prod-cb:checked')).map(el => el.value);
    try {
      await global.GloworaAPI.admin.updateCollectionProducts(colId, ids);
      closeModal();
      toast('Collection products updated.');
      loadSection('collections');
    } catch (err) { toast(err.message); }
  };

  global.admDeleteCollection = async (id) => {
    if (!confirm('Delete this collection?')) return;
    try {
      await global.GloworaAPI.admin.deleteCollection(id);
      toast('Collection deleted.');
      loadSection('collections');
    } catch (err) { toast(err.message); }
  };

  document.addEventListener('DOMContentLoaded', async () => {
    document.querySelectorAll('#admSidebarNav .adm-nav-btn[data-sec]').forEach(btn => {
      btn.addEventListener('click', () => loadSection(btn.dataset.sec));
    });
    const logoutBtn = document.getElementById('admLogoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', handleAdminLogout);

    const mobileBtn = document.getElementById('admMobileMenuBtn');
    if (mobileBtn) mobileBtn.addEventListener('click', () => {
      document.getElementById('admSidebar').classList.toggle('open');
    });

    const modalBd = document.getElementById('admModalBackdrop');
    if (modalBd) modalBd.addEventListener('click', (e) => {
      if (e.target === modalBd) closeModal();
    });

    const ok = await verifyAdminSessionOrRedirect();
    if (ok) loadSection('overview');
  });
})(window);
