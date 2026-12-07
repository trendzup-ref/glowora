/**
 * Glowora Protected Admin Studio Controller
 * Strictly backed by server-side role-based access control (/api/admin/*).
 */
(function (global) {
  const adminState = {
    activeTab: 'overview',
    overview: null,
    products: [],
    categories: [],
    brands: [],
    inventory: [],
    orders: [],
    users: [],
    reviews: [],
    editingProduct: null,
    selectedUserHistory: null,
    productSearch: '',
    orderSearch: '',
    orderStatusFilter: 'all',
    uploadedImageUrl: ''
  };

  function toast(msg, icon = '✨') {
    if (typeof global.showToast === 'function') global.showToast(msg, icon);
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }

  async function refreshCatalogHook() {
    if (typeof global.refreshCatalogFromBackend === 'function') {
      await global.refreshCatalogFromBackend();
    }
  }

  async function renderAdminDashboard(tab = adminState.activeTab) {
    const container = document.getElementById('adminPortalContainer');
    if (!container) return;
    adminState.activeTab = tab;

    const currentUser = global.__gloworaAuthUser ? global.__gloworaAuthUser() : null;
    if (!currentUser || currentUser.role !== 'admin') {
      container.innerHTML = `
        <div class="card-elevated" style="padding:3.5rem 2rem;text-align:center;max-width:620px;margin:2rem auto;">
          <span class="eyebrow" style="color:var(--status-conflict-ink);">Protected Administration</span>
          <h2 style="font-size:2rem;margin:0.4rem 0 0.8rem;">Administrator Access Required</h2>
          <p style="color:var(--color-muted-brown);line-height:1.65;margin-bottom:1.6rem;">
            This studio is restricted to authorized Glowora administrators. Customer accounts and guests cannot access store management endpoints.
          </p>
          <div style="display:flex;justify-content:center;gap:0.8rem;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="window.openAuthModal('signin')">Sign In With Admin Account</button>
            <button class="btn btn-secondary" onclick="window.switchView('storefront')">Return to Storefront</button>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = `<div class="card-elevated" style="padding:3rem;text-align:center;color:var(--color-muted-brown);">Loading admin workspace...</div>`;

    try {
      if (tab === 'overview') {
        adminState.overview = await global.GloworaAPI.admin.overview();
      } else if (tab === 'products') {
        const [pRes, cRes, bRes] = await Promise.all([
          global.GloworaAPI.admin.products(adminState.productSearch),
          global.GloworaAPI.admin.categories(),
          global.GloworaAPI.admin.brands()
        ]);
        adminState.products = pRes.products || [];
        adminState.categories = cRes.categories || [];
        adminState.brands = bRes.brands || [];
      } else if (tab === 'inventory') {
        adminState.inventory = (await global.GloworaAPI.admin.inventory()).inventory || [];
      } else if (tab === 'categories') {
        const [cRes, bRes] = await Promise.all([
          global.GloworaAPI.admin.categories(),
          global.GloworaAPI.admin.brands()
        ]);
        adminState.categories = cRes.categories || [];
        adminState.brands = bRes.brands || [];
      } else if (tab === 'orders') {
        adminState.orders = (await global.GloworaAPI.admin.orders({
          q: adminState.orderSearch,
          status: adminState.orderStatusFilter
        })).orders || [];
      } else if (tab === 'users') {
        adminState.users = (await global.GloworaAPI.admin.users()).users || [];
      } else if (tab === 'reviews') {
        adminState.reviews = (await global.GloworaAPI.admin.reviews()).reviews || [];
      }
    } catch (err) {
      container.innerHTML = `
        <div class="card-elevated" style="padding:3rem;text-align:center;">
          <h3 style="color:var(--status-conflict-ink);">Unable to load Admin data</h3>
          <p style="color:var(--color-muted-brown);">${esc(err.message)}</p>
          <button class="btn btn-secondary" onclick="window.renderAdminDashboard('${tab}')">Retry</button>
        </div>
      `;
      return;
    }

    const tabs = [
      { id: 'overview', label: '📊 Overview' },
      { id: 'products', label: '🧴 Products' },
      { id: 'inventory', label: '📦 Inventory' },
      { id: 'categories', label: '🏷️ Categories & Brands' },
      { id: 'orders', label: '🛍️ Orders' },
      { id: 'users', label: '👥 Users' },
      { id: 'reviews', label: '⭐ Reviews' }
    ];

    container.innerHTML = `
      <!-- Admin Header -->
      <div style="background:linear-gradient(135deg, var(--color-blush-pink) 0%, var(--color-soft-peach) 100%);border:1px solid var(--color-warm-beige);border-radius:var(--radius-modal);padding:clamp(1.6rem, 3.5vw, 2.5rem);margin-bottom:2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
        <div>
          <span class="eyebrow" style="color:var(--color-deep-brown);">Glowora Operations & Catalog Console</span>
          <h1 style="font-size:clamp(1.8rem, 3.2vw, 2.5rem);margin:0.2rem 0 0.3rem;">Admin Management Studio</h1>
          <p style="margin:0;font-size:0.92rem;color:var(--color-deep-brown);">Signed in as <strong>${esc(currentUser.name)}</strong> (${esc(currentUser.email)})</p>
        </div>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="window.switchView('storefront')">View Live Storefront →</button>
          <button class="btn btn-secondary btn-sm" onclick="window.handleLogout()">Sign Out</button>
        </div>
      </div>

      <!-- Admin Tab Bar -->
      <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-bottom:2rem;">
        ${tabs.map(t => `
          <button type="button" class="btn ${tab === t.id ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="window.renderAdminDashboard('${t.id}')">
            ${t.label}
          </button>
        `).join('')}
      </div>

      <div id="adminTabBody">${renderAdminTabBody(tab)}</div>
    `;
  }

  function renderAdminTabBody(tab) {
    if (tab === 'overview') {
      const ov = adminState.overview;
      const m = ov.metrics;
      return `
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(190px, 1fr));gap:1.2rem;margin-bottom:2rem;">
          <div class="card-elevated" style="padding:1.4rem;">
            <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">Total Products</div>
            <div style="font-size:2.1rem;font-weight:800;color:var(--color-deep-brown);">${m.totalProducts}</div>
          </div>
          <div class="card-elevated" style="padding:1.4rem;">
            <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">Registered Customers</div>
            <div style="font-size:2.1rem;font-weight:800;color:var(--color-deep-brown);">${m.totalUsers}</div>
          </div>
          <div class="card-elevated" style="padding:1.4rem;">
            <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">Total Orders</div>
            <div style="font-size:2.1rem;font-weight:800;color:var(--color-deep-brown);">${m.totalOrders}</div>
          </div>
          <div class="card-elevated" style="padding:1.4rem;">
            <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">Total Revenue</div>
            <div style="font-size:2.1rem;font-weight:800;color:var(--color-deep-brown);">$${Number(m.totalRevenue).toFixed(2)}</div>
          </div>
          <div class="card-elevated" style="padding:1.4rem;">
            <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--status-caution-ink);">Low-Stock Alerts</div>
            <div style="font-size:2.1rem;font-weight:800;color:var(--status-caution-ink);">${m.lowStockCount}</div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:1.75rem;">
          <div class="card-elevated" style="padding:1.6rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
              <h3 style="margin:0;font-size:1.25rem;">Low-Stock Products</h3>
              <button class="btn btn-secondary btn-sm" onclick="window.renderAdminDashboard('inventory')">Manage Inventory →</button>
            </div>
            ${ov.lowStockProducts.length === 0 ? '<p style="color:var(--color-muted-brown);">All products are well stocked.</p>' : `
              <div style="display:flex;flex-direction:column;gap:0.7rem;">
                ${ov.lowStockProducts.map(p => `
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:0.7rem 0.9rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
                    <div>
                      <div style="font-weight:700;font-size:0.9rem;">${esc(p.name)}</div>
                      <div style="font-size:0.76rem;color:var(--color-muted-brown);">${esc(p.brandName)}</div>
                    </div>
                    <span class="badge" style="background:var(--status-caution-bg);color:var(--status-caution-ink);">${p.stock} left</span>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <div class="card-elevated" style="padding:1.6rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
              <h3 style="margin:0;font-size:1.25rem;">Recent Orders</h3>
              <button class="btn btn-secondary btn-sm" onclick="window.renderAdminDashboard('orders')">All Orders →</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:0.7rem;">
              ${ov.recentOrders.map(o => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:0.7rem 0.9rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);gap:0.5rem;">
                  <div>
                    <div style="font-weight:700;font-size:0.9rem;">#${esc(o.orderNumber)} • ${esc(o.customerName)}</div>
                    <div style="font-size:0.76rem;color:var(--color-muted-brown);">${o.itemsCount} item(s) • ${o.createdAt.slice(0, 10)}</div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-weight:800;">$${Number(o.total).toFixed(2)}</div>
                    <span class="badge badge-peach" style="font-size:0.7rem;">${esc(o.status)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (tab === 'products') {
      const ep = adminState.editingProduct;
      const previewImg = adminState.uploadedImageUrl || (ep && ep.image) || 'assets/images/products/cosrx-snail-mucin.jpg';
      return `
        <div class="card-elevated" style="padding:1.75rem;margin-bottom:2rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1.25rem;">
            <h3 style="margin:0;font-size:1.3rem;">${ep ? `Edit Product: ${esc(ep.name)}` : 'Add New Product'}</h3>
            ${ep ? `<button class="btn btn-secondary btn-sm" onclick="window.__adminCancelEditProduct()">Cancel Edit</button>` : ''}
          </div>
          <form onsubmit="event.preventDefault(); window.__adminSaveProduct(event);" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:1rem;">
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Product Name *</label>
              <input id="admProdName" required value="${ep ? esc(ep.name) : ''}" placeholder="e.g. Gentle Barrier Gel" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
            </div>
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Brand *</label>
              <select id="admProdBrand" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);background:var(--color-white);">
                ${adminState.brands.map(b => `<option value="${esc(b.id)}" ${ep && ep.brandId === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Category *</label>
              <select id="admProdCategory" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);background:var(--color-white);">
                ${adminState.categories.map(c => `<option value="${esc(c.id)}" ${ep && ep.categoryId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Price (USD) *</label>
              <input id="admProdPrice" type="number" step="0.01" min="0.5" required value="${ep ? ep.price : '24.00'}" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
            </div>
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Discount %</label>
              <input id="admProdDiscount" type="number" min="0" max="90" value="${ep ? ep.discountPercent : 0}" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
            </div>
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Stock Qty *</label>
              <input id="admProdStock" type="number" min="0" required value="${ep ? ep.stock : 25}" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
            </div>
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Status</label>
              <select id="admProdStatus" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);background:var(--color-white);">
                ${['active', 'draft', 'out_of_stock', 'archived'].map(st => `<option value="${st}" ${ep && ep.status === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </div>
            <div>
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Image URL or Upload File</label>
              <input id="admProdImage" value="${esc(previewImg)}" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);margin-bottom:0.35rem;">
              <input type="file" accept="image/png,image/jpeg,image/webp" onchange="window.__adminUploadImageFile(this)" style="font-size:0.78rem;">
            </div>
            <div style="grid-column:1/-1;">
              <label style="font-size:0.75rem;font-weight:800;display:block;margin-bottom:0.3rem;">Subtitle & Description</label>
              <input id="admProdSubtitle" value="${ep ? esc(ep.subtitle) : ''}" placeholder="Short tagline" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);margin-bottom:0.5rem;">
              <textarea id="admProdDesc" rows="2" placeholder="Full description" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">${ep ? esc(ep.description) : ''}</textarea>
            </div>
            <div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:0.75rem;">
              <button type="submit" class="btn btn-primary btn-sm">${ep ? 'Save Product Updates' : '+ Create Product'}</button>
            </div>
          </form>
        </div>

        <div class="card-elevated" style="padding:1.6rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1.2rem;">
            <h3 style="margin:0;font-size:1.25rem;">Catalog Products (${adminState.products.length})</h3>
            <input type="search" value="${esc(adminState.productSearch)}" placeholder="Filter products..." onchange="window.__adminFilterProducts(this.value)" style="padding:0.55rem 1rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-pill);min-width:220px;">
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:0.88rem;">
              <thead>
                <tr style="border-bottom:2px solid var(--color-warm-beige);text-align:left;color:var(--color-muted-rose);">
                  <th style="padding:0.7rem;">Product</th>
                  <th style="padding:0.7rem;">Brand</th>
                  <th style="padding:0.7rem;">Category</th>
                  <th style="padding:0.7rem;">Price</th>
                  <th style="padding:0.7rem;">Stock</th>
                  <th style="padding:0.7rem;">Status</th>
                  <th style="padding:0.7rem;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${adminState.products.map(p => `
                  <tr style="border-bottom:1px solid var(--color-warm-beige);">
                    <td style="padding:0.7rem;display:flex;align-items:center;gap:0.65rem;">
                      <img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:40px;height:40px;border-radius:6px;object-fit:cover;">
                      <strong style="max-width:240px;">${esc(p.name)}</strong>
                    </td>
                    <td style="padding:0.7rem;">${esc(p.brandName)}</td>
                    <td style="padding:0.7rem;">${esc(p.category)}</td>
                    <td style="padding:0.7rem;">$${Number(p.price).toFixed(2)}</td>
                    <td style="padding:0.7rem;">${p.stock}</td>
                    <td style="padding:0.7rem;"><span class="badge badge-peach" style="font-size:0.72rem;">${esc(p.status)}</span></td>
                    <td style="padding:0.7rem;white-space:nowrap;">
                      <button class="btn btn-secondary btn-sm" style="padding:0.3rem 0.65rem;font-size:0.75rem;" onclick="window.__adminEditProduct('${esc(p.id)}')">Edit</button>
                      <button class="btn btn-secondary btn-sm" style="padding:0.3rem 0.65rem;font-size:0.75rem;color:#B3261E;" onclick="window.__adminDeleteProduct('${esc(p.id)}')">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tab === 'inventory') {
      return `
        <div class="card-elevated" style="padding:1.6rem;">
          <h3 style="margin:0 0 1.2rem;font-size:1.3rem;">Inventory & Stock Thresholds</h3>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:0.88rem;">
              <thead>
                <tr style="border-bottom:2px solid var(--color-warm-beige);text-align:left;color:var(--color-muted-rose);">
                  <th style="padding:0.7rem;">Product</th>
                  <th style="padding:0.7rem;">Brand</th>
                  <th style="padding:0.7rem;">Stock Qty</th>
                  <th style="padding:0.7rem;">Alert Threshold</th>
                  <th style="padding:0.7rem;">Health</th>
                  <th style="padding:0.7rem;">Save</th>
                </tr>
              </thead>
              <tbody>
                ${adminState.inventory.map(item => {
                  const isLow = item.stock <= item.lowStockThreshold;
                  return `
                    <tr style="border-bottom:1px solid var(--color-warm-beige);">
                      <td style="padding:0.7rem;"><strong>${esc(item.name)}</strong></td>
                      <td style="padding:0.7rem;">${esc(item.brandName)}</td>
                      <td style="padding:0.7rem;">
                        <input id="invQty-${esc(item.id)}" type="number" min="0" value="${item.stock}" style="width:80px;padding:0.4rem;border:1px solid var(--color-warm-beige);border-radius:6px;">
                      </td>
                      <td style="padding:0.7rem;">
                        <input id="invThr-${esc(item.id)}" type="number" min="0" value="${item.lowStockThreshold}" style="width:80px;padding:0.4rem;border:1px solid var(--color-warm-beige);border-radius:6px;">
                      </td>
                      <td style="padding:0.7rem;">
                        <span class="badge" style="font-size:0.72rem;background:${item.stock === 0 ? 'var(--status-conflict-bg)' : isLow ? 'var(--status-caution-bg)' : 'var(--status-synergy-bg)'};color:${item.stock === 0 ? 'var(--status-conflict-ink)' : isLow ? 'var(--status-caution-ink)' : 'var(--status-synergy-ink)'};">
                          ${item.stock === 0 ? 'Out of Stock' : isLow ? 'Low Stock' : 'Healthy'}
                        </span>
                      </td>
                      <td style="padding:0.7rem;">
                        <button class="btn btn-primary btn-sm" style="padding:0.35rem 0.8rem;font-size:0.75rem;" onclick="window.__adminSaveInventory('${esc(item.id)}')">Save</button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tab === 'categories') {
      return `
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:1.75rem;">
          <div class="card-elevated" style="padding:1.6rem;">
            <h3 style="margin:0 0 1rem;font-size:1.25rem;">Categories (${adminState.categories.length})</h3>
            <form onsubmit="event.preventDefault(); window.__adminCreateCategory();" style="display:flex;gap:0.5rem;margin-bottom:1.2rem;flex-wrap:wrap;">
              <input id="admNewCatName" required placeholder="New category name" style="flex:1;padding:0.6rem 0.9rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
              <button type="submit" class="btn btn-primary btn-sm">+ Add</button>
            </form>
            <div style="display:flex;flex-direction:column;gap:0.65rem;">
              ${adminState.categories.map(c => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:0.65rem 0.85rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
                  <div>
                    <strong>${esc(c.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--color-muted-brown);margin-left:0.5rem;">(${c.product_count} products)</span>
                  </div>
                  <button class="btn btn-secondary btn-sm" style="padding:0.25rem 0.6rem;font-size:0.74rem;color:#B3261E;" onclick="window.__adminDeleteCategory('${esc(c.id)}')">Delete</button>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card-elevated" style="padding:1.6rem;">
            <h3 style="margin:0 0 1rem;font-size:1.25rem;">Brands (${adminState.brands.length})</h3>
            <form onsubmit="event.preventDefault(); window.__adminCreateBrand();" style="display:grid;grid-template-columns:1fr 1fr auto;gap:0.5rem;margin-bottom:1.2rem;">
              <input id="admNewBrandName" required placeholder="Brand name" style="padding:0.6rem 0.8rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
              <input id="admNewBrandOrigin" placeholder="Origin (e.g. Seoul)" style="padding:0.6rem 0.8rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
              <button type="submit" class="btn btn-primary btn-sm">+ Add</button>
            </form>
            <div style="display:flex;flex-direction:column;gap:0.6rem;max-height:420px;overflow-y:auto;">
              ${adminState.brands.map(b => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:0.6rem 0.85rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
                  <div>
                    <strong>${esc(b.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--color-muted-brown);margin-left:0.4rem;">${esc(b.origin)}</span>
                  </div>
                  <span class="badge badge-peach" style="font-size:0.72rem;">${b.product_count} items</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (tab === 'orders') {
      return `
        <div class="card-elevated" style="padding:1.6rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1.2rem;">
            <h3 style="margin:0;font-size:1.3rem;">All Customer Orders (${adminState.orders.length})</h3>
            <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
              <input type="search" value="${esc(adminState.orderSearch)}" placeholder="Search order # or customer..." onchange="window.__adminFilterOrders(this.value, '${esc(adminState.orderStatusFilter)}')" style="padding:0.55rem 0.9rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-pill);">
              <select onchange="window.__adminFilterOrders('${esc(adminState.orderSearch)}', this.value)" style="padding:0.55rem 0.9rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-pill);background:var(--color-white);">
                ${['all', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => `<option value="${s}" ${adminState.orderStatusFilter === s ? 'selected' : ''}>${s === 'all' ? 'All Statuses' : s}</option>`).join('')}
              </select>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:1rem;">
            ${adminState.orders.map(o => `
              <div style="padding:1.15rem 1.3rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;margin-bottom:0.6rem;">
                  <div>
                    <strong style="font-size:1rem;">#${esc(o.orderNumber)}</strong>
                    <span style="margin-left:0.6rem;font-size:0.86rem;color:var(--color-muted-brown);">${esc(o.customerName)} (${esc(o.customerEmail)}) • ${o.createdAt.slice(0, 10)}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:0.75rem;">
                    <strong>$${Number(o.total).toFixed(2)}</strong>
                    <select onchange="window.__adminUpdateOrderStatus('${esc(o.id)}', this.value)" style="padding:0.4rem 0.7rem;border-radius:var(--radius-pill);border:1px solid var(--color-warm-beige);background:var(--color-white);font-weight:700;font-size:0.8rem;">
                      ${['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div style="font-size:0.82rem;color:var(--color-muted-brown);">
                  Ship to: ${esc(o.shippingAddress)} • Payment: ${esc(o.paymentMode)} • Items: ${o.items.map(i => `${esc(i.name)} (${i.qty})`).join(', ')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (tab === 'users') {
      const detail = adminState.selectedUserHistory;
      return `
        <div class="card-elevated" style="padding:1.6rem;margin-bottom:1.5rem;">
          <h3 style="margin:0 0 1.2rem;font-size:1.3rem;">Registered Users (${adminState.users.length})</h3>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:0.88rem;">
              <thead>
                <tr style="border-bottom:2px solid var(--color-warm-beige);text-align:left;color:var(--color-muted-rose);">
                  <th style="padding:0.7rem;">Name</th>
                  <th style="padding:0.7rem;">Email</th>
                  <th style="padding:0.7rem;">Role</th>
                  <th style="padding:0.7rem;">Skin Type</th>
                  <th style="padding:0.7rem;">Orders</th>
                  <th style="padding:0.7rem;">Total Spent</th>
                  <th style="padding:0.7rem;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${adminState.users.map(u => `
                  <tr style="border-bottom:1px solid var(--color-warm-beige);">
                    <td style="padding:0.7rem;"><strong>${esc(u.name)}</strong></td>
                    <td style="padding:0.7rem;">${esc(u.email)}</td>
                    <td style="padding:0.7rem;"><span class="badge badge-peach" style="font-size:0.72rem;">${esc(u.role)}</span></td>
                    <td style="padding:0.7rem;">${esc(u.skinType)}</td>
                    <td style="padding:0.7rem;">${u.ordersCount}</td>
                    <td style="padding:0.7rem;">$${Number(u.totalSpent).toFixed(2)}</td>
                    <td style="padding:0.7rem;white-space:nowrap;">
                      <button class="btn btn-secondary btn-sm" style="padding:0.3rem 0.65rem;font-size:0.75rem;" onclick="window.__adminViewUser('${esc(u.id)}')">History</button>
                      ${u.role !== 'admin' ? `
                        <button class="btn btn-secondary btn-sm" style="padding:0.3rem 0.65rem;font-size:0.75rem;" onclick="window.__adminToggleUserActive('${esc(u.id)}', ${!u.isActive})">${u.isActive ? 'Deactivate' : 'Activate'}</button>
                      ` : ''}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        ${detail ? `
          <div class="card-elevated" style="padding:1.6rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
              <h4 style="margin:0;">Customer Orders: ${esc(detail.user.name)}</h4>
              <button class="btn btn-secondary btn-sm" onclick="window.__adminCloseUserDetail()">Close</button>
            </div>
            ${detail.orders.length === 0 ? '<p style="color:var(--color-muted-brown);">No orders placed yet.</p>' : detail.orders.map(o => `
              <div style="padding:0.6rem 0.9rem;border-bottom:1px solid var(--color-warm-beige);display:flex;justify-content:space-between;">
                <span>#${esc(o.orderNumber)} (${o.createdAt.slice(0, 10)})</span>
                <span><strong>$${Number(o.total).toFixed(2)}</strong> • ${esc(o.status)}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      `;
    }

    if (tab === 'reviews') {
      return `
        <div class="card-elevated" style="padding:1.6rem;">
          <h3 style="margin:0 0 1.2rem;font-size:1.3rem;">Product Review Moderation (${adminState.reviews.length})</h3>
          <div style="display:flex;flex-direction:column;gap:0.9rem;">
            ${adminState.reviews.map(r => `
              <div style="padding:1rem 1.2rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;">
                <div style="flex:1;min-width:240px;">
                  <div style="font-size:0.76rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">${esc(r.product_name)} • ★ ${r.rating}/5</div>
                  <div style="font-weight:700;margin:0.2rem 0;">"${esc(r.title)}" — ${esc(r.author_name)}</div>
                  <div style="font-size:0.85rem;color:var(--color-muted-brown);">${esc(r.comment)}</div>
                </div>
                <div style="display:flex;gap:0.5rem;align-items:center;">
                  <span class="badge badge-peach" style="font-size:0.72rem;">${esc(r.status)}</span>
                  <button class="btn btn-secondary btn-sm" style="padding:0.3rem 0.65rem;font-size:0.74rem;" onclick="window.__adminModerateReview('${esc(r.id)}', '${r.status === 'approved' ? 'hidden' : 'approved'}')">
                    ${r.status === 'approved' ? 'Hide' : 'Approve'}
                  </button>
                  <button class="btn btn-secondary btn-sm" style="padding:0.3rem 0.65rem;font-size:0.74rem;color:#B3261E;" onclick="window.__adminDeleteReview('${esc(r.id)}')">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    return '';
  }

  // Event handlers
  global.renderAdminDashboard = renderAdminDashboard;
  global.__adminCancelEditProduct = () => {
    adminState.editingProduct = null;
    adminState.uploadedImageUrl = '';
    renderAdminDashboard('products');
  };
  global.__adminEditProduct = (id) => {
    adminState.editingProduct = adminState.products.find(p => p.id === id) || null;
    adminState.uploadedImageUrl = '';
    renderAdminDashboard('products');
  };
  global.__adminFilterProducts = (q) => {
    adminState.productSearch = q;
    renderAdminDashboard('products');
  };
  global.__adminUploadImageFile = (input) => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await global.GloworaAPI.admin.uploadImage(reader.result);
        adminState.uploadedImageUrl = res.url;
        const imgInput = document.getElementById('admProdImage');
        if (imgInput) imgInput.value = res.url;
        toast('Product image uploaded cleanly!', '🖼️');
      } catch (err) {
        toast(err.message, '⚠️');
      }
    };
    reader.readAsDataURL(file);
  };
  global.__adminSaveProduct = async () => {
    const payload = {
      name: document.getElementById('admProdName').value.trim(),
      brandId: document.getElementById('admProdBrand').value,
      categoryId: document.getElementById('admProdCategory').value,
      price: Number(document.getElementById('admProdPrice').value),
      discountPercent: Number(document.getElementById('admProdDiscount').value || 0),
      stock: Number(document.getElementById('admProdStock').value || 0),
      status: document.getElementById('admProdStatus').value,
      image: document.getElementById('admProdImage').value.trim(),
      subtitle: document.getElementById('admProdSubtitle').value.trim(),
      description: document.getElementById('admProdDesc').value.trim()
    };
    try {
      if (adminState.editingProduct) {
        await global.GloworaAPI.admin.updateProduct(adminState.editingProduct.id, payload);
        toast('Product updated.', '✅');
      } else {
        await global.GloworaAPI.admin.createProduct(payload);
        toast('New product added to catalog.', '✅');
      }
      adminState.editingProduct = null;
      adminState.uploadedImageUrl = '';
      await refreshCatalogHook();
      renderAdminDashboard('products');
    } catch (err) {
      toast(err.message, '⚠️');
    }
  };
  global.__adminDeleteProduct = async (id) => {
    try {
      await global.GloworaAPI.admin.deleteProduct(id);
      toast('Product deleted.', '🗑️');
      await refreshCatalogHook();
      renderAdminDashboard('products');
    } catch (err) {
      toast(err.message, '⚠️');
    }
  };
  global.__adminSaveInventory = async (id) => {
    const stock = Number(document.getElementById(`invQty-${id}`).value);
    const lowStockThreshold = Number(document.getElementById(`invThr-${id}`).value);
    try {
      await global.GloworaAPI.admin.updateInventory(id, { stock, lowStockThreshold });
      toast('Stock level updated.', '📦');
      await refreshCatalogHook();
      renderAdminDashboard('inventory');
    } catch (err) {
      toast(err.message, '⚠️');
    }
  };
  global.__adminCreateCategory = async () => {
    try {
      await global.GloworaAPI.admin.createCategory({ name: document.getElementById('admNewCatName').value.trim() });
      toast('Category created.', '🏷️');
      renderAdminDashboard('categories');
    } catch (err) { toast(err.message, '⚠️'); }
  };
  global.__adminDeleteCategory = async (id) => {
    try {
      await global.GloworaAPI.admin.deleteCategory(id);
      toast('Category removed.', '🗑️');
      renderAdminDashboard('categories');
    } catch (err) { toast(err.message, '⚠️'); }
  };
  global.__adminCreateBrand = async () => {
    try {
      await global.GloworaAPI.admin.createBrand({
        name: document.getElementById('admNewBrandName').value.trim(),
        origin: document.getElementById('admNewBrandOrigin').value.trim()
      });
      toast('Brand added.', '🏷️');
      renderAdminDashboard('categories');
    } catch (err) { toast(err.message, '⚠️'); }
  };
  global.__adminFilterOrders = (q, status) => {
    adminState.orderSearch = q;
    adminState.orderStatusFilter = status;
    renderAdminDashboard('orders');
  };
  global.__adminUpdateOrderStatus = async (id, status) => {
    try {
      await global.GloworaAPI.admin.updateOrderStatus(id, status);
      toast(`Order updated to ${status}.`, '📦');
      renderAdminDashboard('orders');
    } catch (err) { toast(err.message, '⚠️'); }
  };
  global.__adminViewUser = async (id) => {
    try {
      adminState.selectedUserHistory = await global.GloworaAPI.admin.userDetails(id);
      renderAdminDashboard('users');
    } catch (err) { toast(err.message, '⚠️'); }
  };
  global.__adminCloseUserDetail = () => {
    adminState.selectedUserHistory = null;
    renderAdminDashboard('users');
  };
  global.__adminToggleUserActive = async (id, isActive) => {
    try {
      await global.GloworaAPI.admin.updateUser(id, { isActive });
      toast(isActive ? 'Customer account activated.' : 'Customer account deactivated.', '👤');
      renderAdminDashboard('users');
    } catch (err) { toast(err.message, '⚠️'); }
  };
  global.__adminModerateReview = async (id, status) => {
    try {
      await global.GloworaAPI.admin.moderateReview(id, status);
      toast(`Review marked as ${status}.`, '⭐');
      await refreshCatalogHook();
      renderAdminDashboard('reviews');
    } catch (err) { toast(err.message, '⚠️'); }
  };
  global.__adminDeleteReview = async (id) => {
    try {
      await global.GloworaAPI.admin.deleteReview(id);
      toast('Review deleted.', '🗑️');
      await refreshCatalogHook();
      renderAdminDashboard('reviews');
    } catch (err) { toast(err.message, '⚠️'); }
  };
})(window);
