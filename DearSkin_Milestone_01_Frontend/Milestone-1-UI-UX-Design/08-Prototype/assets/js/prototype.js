/**
 * GLOWORA MULTI-BRAND BEAUTY MARKETPLACE PROTOTYPE CONTROLLER
 * Complete Interactive Logic for All Marketplace Flows & Inner Pages
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global Application State
  const state = {
    currentView: 'storefront',
    cart: [
      { product: GLOWORA_DATA.products[0], quantity: 1 }, // COSRX Snail Mucin
      { product: GLOWORA_DATA.products[1], quantity: 1 }  // Beauty of Joseon Relief Sun
    ],
    wishlist: [GLOWORA_DATA.products[2].id, GLOWORA_DATA.products[3].id], // Laneige Lip & Paula's BHA
    activeBrandFilter: 'all',
    activeCategoryFilter: 'all',
    activeConcernFilter: 'all',
    activeSort: 'featured',
    userProfile: {
      name: "Elena Vance",
      email: "elena.vance@glowora.com",
      skinType: "Combination Dehydrated",
      barrierScore: 78,
      skinStreak: 18,
      climate: "Temperate Urban"
    },
    quizStep: 1,
    quizAnswers: {},
    activeRoutineTab: 'am',
    amRoutine: [
      { step: "Cleanser", prodId: "prod-cosrx-snail", time: "1 min" },
      { step: "Toner", prodId: "prod-klairs-toner", time: "1 min" },
      { step: "Serum", prodId: "prod-vilvah-milk", time: "1 min" },
      { step: "Moisturizer", prodId: "prod-drjart-ceramide", time: "1 min" },
      { step: "Sunscreen", prodId: "prod-boj-sun", time: "1 min" }
    ],
    pmRoutine: [
      { step: "Cleanser", prodId: "prod-cosrx-snail", time: "2 min" },
      { step: "Treatment Serum", prodId: "prod-paula-bha", time: "1 min" },
      { step: "Moisturizer", prodId: "prod-drjart-ceramide", time: "1 min" },
      { step: "Night Care", prodId: "prod-laneige-lip", time: "1 min" }
    ],
    todayChecklist: {
      am: [true, true, true, false, false],
      pm: [false, false, false, false]
    }
  };

  // UI Element Selectors
  const viewSections = document.querySelectorAll('.view-section');
  const cartDrawerBackdrop = document.getElementById('cartDrawerBackdrop');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartTriggerBtns = document.querySelectorAll('.cart-trigger-btn');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const pdpModalBackdrop = document.getElementById('pdpModalBackdrop');
  const pdpModalCloseBtn = document.getElementById('pdpModalCloseBtn');

  // Search Elements
  const navbarSearchInput = document.getElementById('navbarSearchInput');
  const searchDropdown = document.getElementById('searchSuggestionsDropdown');
  const searchResultsPreview = document.getElementById('searchResultsPreview');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchOverlayDrawer = document.getElementById('searchOverlayDrawer');
  const searchDrawerCloseBtn = document.getElementById('searchDrawerCloseBtn');
  const siteHeader = document.getElementById('siteHeader');

  // Header scroll & transparent mode manager
  function updateHeaderAppearance() {
    if (!siteHeader) return;
    const isStorefront = state.currentView === 'storefront';
    const isScrolled = window.scrollY > 40;

    if (!isStorefront) {
      siteHeader.classList.add('solid-header');
      siteHeader.classList.remove('hero-transparent-header');
    } else {
      siteHeader.classList.remove('solid-header');
      siteHeader.classList.add('hero-transparent-header');
    }

    if (isScrolled) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderAppearance);

  // Navigation Controller for All Views & Inner Pages
  function switchView(viewName, filterParam = null) {
    if (viewName === 'profile') viewName = 'dashboard';
    state.currentView = viewName;

    if (filterParam && filterParam.brand) state.activeBrandFilter = filterParam.brand;
    if (filterParam && filterParam.category) state.activeCategoryFilter = filterParam.category;
    if (filterParam && filterParam.concern) state.activeConcernFilter = filterParam.concern;

    viewSections.forEach(section => {
      section.classList.toggle('active', section.dataset.view === viewName);
    });

    // Update active state in category strip & navbar editorial links
    document.querySelectorAll('.cat-nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.viewLink === viewName);
    });
    document.querySelectorAll('.nav-editorial-link').forEach(link => {
      link.classList.toggle('active', link.dataset.viewLink === viewName);
    });

    // Close search dropdown & overlay
    if (searchDropdown) searchDropdown.classList.remove('open');
    if (searchOverlayDrawer) searchOverlayDrawer.classList.remove('open');

    updateHeaderAppearance();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Hook specific view updates
    if (viewName === 'shop') renderMarketplaceShop();
    if (viewName === 'brands') renderBrandStorefront(state.activeBrandFilter);
    if (viewName === 'dossier') renderDossier();
    if (viewName === 'checker') evaluateCompatibility();
    if (viewName === 'routine') renderRoutineBuilder();
    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'wishlist') renderWishlist();
    if (viewName === 'cart-view') renderFullCartPage();
  }

  // Search Toggle Drawer Handling
  if (searchToggleBtn && searchOverlayDrawer) {
    searchToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = searchOverlayDrawer.classList.toggle('open');
      if (isOpen && navbarSearchInput) {
        navbarSearchInput.focus();
        renderSearchSuggestions(navbarSearchInput.value.trim().toLowerCase());
      }
    });
  }

  if (searchDrawerCloseBtn && searchOverlayDrawer) {
    searchDrawerCloseBtn.addEventListener('click', () => {
      searchOverlayDrawer.classList.remove('open');
    });
  }

  document.addEventListener('click', (e) => {
    if (
      searchOverlayDrawer &&
      searchOverlayDrawer.classList.contains('open') &&
      !searchOverlayDrawer.contains(e.target) &&
      searchToggleBtn &&
      !searchToggleBtn.contains(e.target)
    ) {
      searchOverlayDrawer.classList.remove('open');
    }
  });

  // Interactive Live Search with Suggestions
  if (navbarSearchInput && searchDropdown) {
    navbarSearchInput.addEventListener('focus', () => {
      searchDropdown.classList.add('open');
      renderSearchSuggestions('');
    });

    navbarSearchInput.addEventListener('input', (e) => {
      searchDropdown.classList.add('open');
      renderSearchSuggestions(e.target.value.trim().toLowerCase());
    });

    document.addEventListener('click', (e) => {
      if (!navbarSearchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
        searchDropdown.classList.remove('open');
      }
    });

    navbarSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        searchDropdown.classList.remove('open');
        switchView('shop');
      }
    });
  }

  function renderSearchSuggestions(query) {
    if (!searchResultsPreview) return;

    if (!query) {
      searchResultsPreview.innerHTML = `
        <div style="font-size:0.85rem;color:var(--color-muted-brown);padding:0.5rem 0;">
          Start typing to search over 450+ authentic skincare products, clinical actives & brands...
        </div>
      `;
      return;
    }

    const matched = GLOWORA_DATA.products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.brandName.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.actives.some(a => a.toLowerCase().includes(query))
    );

    if (matched.length === 0) {
      searchResultsPreview.innerHTML = `
        <div style="padding: 1rem 0; font-size: 0.9rem; color: var(--color-muted-brown);">
          No products found matching "<strong>${query}</strong>". Explore our popular categories below.
        </div>
      `;
      return;
    }

    searchResultsPreview.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:0.75rem;max-height:240px;overflow-y:auto;">
        ${matched.slice(0, 4).map(prod => `
          <div style="display:flex;align-items:center;gap:1rem;padding:0.5rem;border-radius:var(--radius-sm);cursor:pointer;transition:background 0.2s;" onmouseover="this.style.background='var(--color-cream)'" onmouseout="this.style.background='transparent'" onclick="window.openPdpModal('${prod.id}')">
            <img src="${prod.image}" alt="${prod.name}" style="width:44px;height:44px;border-radius:var(--radius-sm);object-fit:cover;">
            <div style="flex-grow:1;">
              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);">${prod.brandName}</div>
              <div style="font-weight:600;font-size:0.88rem;color:var(--color-deep-espresso);">${prod.name}</div>
            </div>
            <div style="font-weight:700;font-size:0.95rem;color:var(--color-deep-espresso);">$${prod.price}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // Shopping Bag / Cart Drawer Logic
  function openCart() {
    renderCart();
    if (cartDrawerBackdrop && cartDrawer) {
      cartDrawerBackdrop.classList.add('open');
      cartDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCart() {
    if (cartDrawerBackdrop && cartDrawer) {
      cartDrawerBackdrop.classList.remove('open');
      cartDrawer.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  cartTriggerBtns.forEach(btn => btn.addEventListener('click', openCart));
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartDrawerBackdrop) {
    cartDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === cartDrawerBackdrop) closeCart();
    });
  }

  function renderCart() {
    const cartContainer = document.getElementById('cartItemsContainer');
    const cartCountBadges = document.querySelectorAll('.cart-count-badge');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const thresholdBarEl = document.getElementById('freeGiftProgressBar');
    const thresholdTextEl = document.getElementById('freeGiftThresholdText');

    const totalCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCountBadges.forEach(badge => badge.textContent = totalCount);

    const subtotal = state.cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    // $65 threshold for complimentary K-Beauty Deluxe Mini
    const threshold = 65;
    const progressPercent = Math.min(100, (subtotal / threshold) * 100);
    if (thresholdBarEl) thresholdBarEl.style.width = `${progressPercent}%`;

    if (thresholdTextEl) {
      if (subtotal >= threshold) {
        thresholdTextEl.innerHTML = `<span style="color:#2B4E36;font-weight:700;">✓ Complimentary K-Beauty Mini Unlocked ($18 Value)!</span>`;
      } else {
        const remaining = (threshold - subtotal).toFixed(2);
        thresholdTextEl.textContent = `Add $${remaining} more to unlock a Complimentary K-Beauty Mini ($18 Value)`;
      }
    }

    if (!cartContainer) return;

    if (state.cart.length === 0) {
      cartContainer.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem;">
          <p style="font-size: 1.1rem; margin-bottom: 1rem;">Your shopping bag is currently empty.</p>
          <button class="btn btn-primary" onclick="window.switchView('shop'); window.closeCart();">Explore Marketplace</button>
        </div>
      `;
      return;
    }

    cartContainer.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-item-row" style="display:flex;gap:1rem;padding-bottom:1.2rem;border-bottom:1px solid var(--color-warm-beige);">
        <img src="${item.product.image}" alt="${item.product.name}" style="width:72px;height:72px;border-radius:var(--radius-sm);object-fit:cover;background:#FAF6F0;">
        <div style="flex-grow:1;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="font-size:0.7rem;text-transform:uppercase;font-weight:800;color:var(--color-muted-rose);">${item.product.brandName}</div>
              <h5 style="font-size:0.95rem;font-weight:600;color:var(--color-deep-espresso);margin-bottom:0.2rem;">${item.product.name}</h5>
            </div>
            <button class="cart-remove-btn" data-index="${idx}" style="background:none;border:none;cursor:pointer;color:var(--color-muted-brown);font-size:0.85rem;">✕</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.6rem;">
            <div style="display:flex;align-items:center;border:1px solid var(--color-warm-beige);border-radius:var(--radius-pill);background:var(--color-white);">
              <button class="cart-qty-btn" data-delta="-1" data-index="${idx}" style="background:none;border:none;padding:0.2rem 0.6rem;cursor:pointer;">-</button>
              <span style="font-size:0.8rem;padding:0 0.4rem;font-weight:600;">${item.quantity}</span>
              <button class="cart-qty-btn" data-delta="1" data-index="${idx}" style="background:none;border:none;padding:0.2rem 0.6rem;cursor:pointer;">+</button>
            </div>
            <div style="font-weight:700;color:var(--color-deep-espresso);">$${(item.product.price * item.quantity).toFixed(2)}</div>
          </div>
        </div>
      </div>
    `).join('');

    // Cart Actions
    document.querySelectorAll('.cart-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cart.splice(parseInt(btn.dataset.index), 1);
        renderCart();
      });
    });

    document.querySelectorAll('.cart-qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        const delta = parseInt(btn.dataset.delta);
        state.cart[idx].quantity += delta;
        if (state.cart[idx].quantity <= 0) {
          state.cart.splice(idx, 1);
        }
        renderCart();
      });
    });
  }

  window.addToCart = function (productId) {
    const prod = GLOWORA_DATA.products.find(p => p.id === productId);
    if (!prod) return;
    const existing = state.cart.find(i => i.product.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({ product: prod, quantity: 1 });
    }
    openCart();
  };

  window.toggleWishlist = function (productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      alert('Removed from your Curated Wishlist.');
    } else {
      state.wishlist.push(productId);
      alert('Saved to your Curated Wishlist!');
    }
    renderWishlist();
  };

  window.switchView = switchView;
  window.closeCart = closeCart;

  // ==========================================================================
  // SHOP ALL PRODUCTS WITH FACETED FILTERS (INNER PAGE 1)
  // ==========================================================================
  function renderMarketplaceShop() {
    const container = document.getElementById('shopProductsGrid');
    const filterBrandSelect = document.getElementById('shopBrandFilter');
    const filterCategorySelect = document.getElementById('shopCategoryFilter');
    const filterConcernSelect = document.getElementById('shopConcernFilter');
    const sortSelect = document.getElementById('shopSortSelect');

    // Sync select element values with current state
    if (filterBrandSelect && state.activeBrandFilter) filterBrandSelect.value = state.activeBrandFilter;
    if (filterCategorySelect && state.activeCategoryFilter) filterCategorySelect.value = state.activeCategoryFilter;
    if (filterConcernSelect && state.activeConcernFilter) filterConcernSelect.value = state.activeConcernFilter;
    if (sortSelect && state.activeSort) sortSelect.value = state.activeSort;

    let filtered = [...GLOWORA_DATA.products];

    if (state.activeBrandFilter && state.activeBrandFilter !== 'all') {
      filtered = filtered.filter(p => p.brandId === state.activeBrandFilter);
    }
    if (state.activeCategoryFilter && state.activeCategoryFilter !== 'all') {
      filtered = filtered.filter(p => p.category.toLowerCase().includes(state.activeCategoryFilter.toLowerCase()));
    }
    if (state.activeConcernFilter && state.activeConcernFilter !== 'all') {
      filtered = filtered.filter(p => p.concerns.some(c => c.toLowerCase().includes(state.activeConcernFilter.toLowerCase())));
    }

    // Sorting
    if (state.activeSort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.activeSort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.activeSort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (!container) return;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
          <h3>No formulations matched your specific filters.</h3>
          <p style="margin: 0.8rem 0 1.5rem;">Try resetting your filters or exploring another brand.</p>
          <button class="btn btn-secondary btn-sm" onclick="state.activeBrandFilter='all'; state.activeCategoryFilter='all'; state.activeConcernFilter='all'; renderMarketplaceShop();">Reset All Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(prod => `
      <div class="product-marketplace-card">
        <div class="product-img-box" onclick="window.openPdpModal('${prod.id}')">
          <img src="${prod.image}" alt="${prod.name}">
          ${prod.discount ? `<span class="product-tag-discount">${prod.discount}</span>` : ''}
          <button class="product-wishlist-icon" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')" title="Save to Wishlist">
            ${state.wishlist.includes(prod.id) ? '❤️' : '♡'}
          </button>
        </div>
        <div class="product-info-box">
          <div class="product-brand-tag">${prod.brandName}</div>
          <h4 class="product-title-h4" onclick="window.openPdpModal('${prod.id}')">${prod.name}</h4>
          <div class="product-rating-row">
            <span style="color:#B88728;">★ ${prod.rating}</span>
            <span style="color:var(--color-muted-brown);">(${prod.reviewsCount})</span>
          </div>
          <div class="product-price-row">
            <div>
              <span class="current-price">$${prod.price}.00</span>
              ${prod.originalPrice ? `<span class="original-price">$${prod.originalPrice}.00</span>` : ''}
            </div>
            <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}')">+ Add to Bag</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================================================
  // BRAND STOREFRONT PAGE (INNER PAGE 3)
  // ==========================================================================
  function renderBrandStorefront(brandId) {
    const container = document.getElementById('brandStorefrontContent');
    if (!container) return;

    const brand = GLOWORA_DATA.brands.find(b => b.id === brandId) || GLOWORA_DATA.brands[0];
    const brandProducts = GLOWORA_DATA.products.filter(p => p.brandId === brand.id);

    container.innerHTML = `
      <div style="background:linear-gradient(135deg, #F3DDE0 0%, #F6D8C8 100%); border-radius:var(--radius-modal); padding: clamp(2rem, 5vw, 4rem); margin-bottom: 3.5rem; border: 1px solid var(--color-warm-beige);">
        <div style="max-width:720px;">
          <span class="eyebrow" style="color:var(--color-deep-espresso);margin-bottom:0.5rem;">Official Marketplace Brand Store</span>
          <h1 style="font-size:3.5rem;margin-bottom:0.6rem;">${brand.name}</h1>
          <p style="font-size:1.15rem;font-weight:600;color:var(--color-deep-espresso);margin-bottom:1rem;">"${brand.tagline}" • Origin: ${brand.origin}</p>
          <p style="font-size:1.05rem;line-height:1.7;margin-bottom:1.8rem;">${brand.desc}</p>
          <div style="display:flex;gap:1.5rem;align-items:center;">
            <span class="badge badge-rose" style="font-size:0.8rem;padding:0.4rem 1rem;">★ ${brand.rating} Rating (100% Genuine)</span>
            <span style="font-weight:700;font-size:0.9rem;">${brandProducts.length} Curated Formulations</span>
          </div>
        </div>
      </div>
      <h3 style="margin-bottom: 2rem;">Bestsellers by ${brand.name}</h3>
      <div class="product-marketplace-grid">
        ${brandProducts.map(prod => `
          <div class="product-marketplace-card">
            <div class="product-img-box" onclick="window.openPdpModal('${prod.id}')">
              <img src="${prod.image}" alt="${prod.name}">
              ${prod.discount ? `<span class="product-tag-discount">${prod.discount}</span>` : ''}
              <button class="product-wishlist-icon" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')">
                ${state.wishlist.includes(prod.id) ? '❤️' : '♡'}
              </button>
            </div>
            <div class="product-info-box">
              <div class="product-brand-tag">${prod.brandName}</div>
              <h4 class="product-title-h4" onclick="window.openPdpModal('${prod.id}')">${prod.name}</h4>
              <div class="product-rating-row">
                <span style="color:#B88728;">★ ${prod.rating}</span>
                <span style="color:var(--color-muted-brown);">(${prod.reviewsCount})</span>
              </div>
              <div class="product-price-row">
                <span class="current-price">$${prod.price}.00</span>
                <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}')">+ Add</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ==========================================================================
  // PRODUCT DETAIL PAGE (PDP MODAL & VIEW - INNER PAGE 4)
  // ==========================================================================
  window.openPdpModal = function (productId) {
    const prod = GLOWORA_DATA.products.find(p => p.id === productId);
    if (!prod || !pdpModalBackdrop) return;

    const modalBody = document.getElementById('pdpModalContentBody');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:3rem;align-items:start;">
        <div>
          <div style="background:#FAF4EE;border-radius:var(--radius-lg);overflow:hidden;margin-bottom:1.2rem;height:420px;border:1px solid var(--color-warm-beige);">
            <img src="${prod.image}" alt="${prod.name}" style="width:100%;height:100%;object-fit:cover;">
          </div>
          <div style="background:var(--color-cream);padding:1.2rem;border-radius:var(--radius-md);border:1px solid var(--color-warm-beige);">
            <span class="eyebrow" style="margin-bottom:0.4rem;">Marketplace Guarantee</span>
            <p style="font-size:0.85rem;margin:0;line-height:1.5;">100% Guaranteed Authentic Formulation with verifiable manufacturer batch codes. Carbon-neutral fulfillment.</p>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
            <a href="#" style="font-weight:800;font-size:0.85rem;text-transform:uppercase;color:var(--color-muted-rose);letter-spacing:0.1em;text-decoration:none;" onclick="event.preventDefault(); window.closePdpModal(); window.switchView('brands', {brand:'${prod.brandId}'});">${prod.brandName} Storefront →</a>
            <span class="badge badge-peach">★ ${prod.rating} (${prod.reviewsCount} Reviews)</span>
          </div>
          <h2 style="font-size:2.4rem;line-height:1.15;margin-bottom:0.5rem;">${prod.name}</h2>
          <p style="font-size:1.05rem;color:var(--color-muted-brown);margin-bottom:1.2rem;">${prod.subtitle}</p>
          <div style="font-size:1.9rem;font-weight:800;color:var(--color-deep-espresso);margin-bottom:1.8rem;">
            $${prod.price}.00 USD ${prod.originalPrice ? `<span style="font-size:1.1rem;text-decoration:line-through;color:#9C8983;font-weight:400;margin-left:0.5rem;">$${prod.originalPrice}.00</span>` : ''}
          </div>

          <div style="display:flex;gap:1rem;margin-bottom:2rem;">
            <button class="btn btn-primary" style="flex:1;" onclick="window.addToCart('${prod.id}'); window.closePdpModal();">Add to Shopping Bag</button>
            <button class="btn btn-secondary" onclick="window.toggleWishlist('${prod.id}')">${state.wishlist.includes(prod.id) ? '❤️ Saved' : '♡ Save'}</button>
          </div>

          <!-- Suitable Skin Types & Concerns -->
          <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);padding:1.4rem;margin-bottom:1.5rem;">
            <div style="margin-bottom:0.8rem;">
              <span class="eyebrow" style="margin-bottom:0.3rem;">Targeted Skin Concerns</span>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                ${prod.concerns.map(c => `<span class="badge badge-peach">${c}</span>`).join('')}
              </div>
            </div>
            <div>
              <span class="eyebrow" style="margin-bottom:0.3rem;">Clinically Active Ingredients</span>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                ${prod.actives.map(a => `<span class="badge" style="background:var(--color-cream);">${a}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    pdpModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closePdpModal = function () {
    if (pdpModalBackdrop) pdpModalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (pdpModalCloseBtn) pdpModalCloseBtn.addEventListener('click', window.closePdpModal);
  if (pdpModalBackdrop) {
    pdpModalBackdrop.addEventListener('click', (e) => {
      if (e.target === pdpModalBackdrop) window.closePdpModal();
    });
  }

  // ==========================================================================
  // INGREDIENT COMPATIBILITY CHECKER (INNER PAGE 7)
  // ==========================================================================
  function evaluateCompatibility() {
    const activeASelect = document.getElementById('activeASelect');
    const activeBSelect = document.getElementById('activeBSelect');
    const verdictContainer = document.getElementById('compatibilityVerdictContainer');
    if (!activeASelect || !activeBSelect || !verdictContainer) return;

    const ingA = activeASelect.value;
    const ingB = activeBSelect.value;

    if (ingA === ingB) {
      verdictContainer.className = 'compatibility-verdict-box caution';
      verdictContainer.innerHTML = `
        <h4>Duplicate Active Selected</h4>
        <p>Doubling up on the exact same active concentration risks barrier saturation. Select two distinct actives to verify layering harmony.</p>
      `;
      return;
    }

    if ((ingA === 'retinol' && ingB === 'glycolic') || (ingA === 'glycolic' && ingB === 'retinol')) {
      verdictContainer.className = 'compatibility-verdict-box conflict';
      verdictContainer.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <span class="badge badge-conflict">✕ LAYERING COLLISION DETECTED</span>
          <strong>Score: 25/100</strong>
        </div>
        <h3 style="margin-bottom:0.5rem;">Retinoid + Glycolic Acid (AHA) Collision</h3>
        <p style="margin-bottom:1rem;">Concurrent application can destabilize the epidermal pH, leading to barrier thinning, redness, and micro-peeling.</p>
        <div style="background:rgba(255,255,255,0.7);padding:1rem;border-radius:var(--radius-sm);border-left:3px solid var(--color-deep-espresso);">
          <strong>Cosmetic Guidance:</strong> Alternate evenings. Use AHA exfoliant on Mon/Thu; use Retinoid on Tue/Fri/Sun. Follow with Ceramide Barrier Cream.
        </div>
      `;
    } else {
      verdictContainer.className = 'compatibility-verdict-box synergy';
      verdictContainer.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <span class="badge badge-synergy">✓ HARMONIOUS COMBINATION</span>
          <strong>Score: 98/100</strong>
        </div>
        <h3 style="margin-bottom:0.5rem;">Safe & Synergistic Layering Pair</h3>
        <p>These active ingredients operate across non-competing cellular targets with compatible physiological pH windows. Apply from thinnest liquid essence to richest cream.</p>
      `;
    }
  }

  const activeASelect = document.getElementById('activeASelect');
  const activeBSelect = document.getElementById('activeBSelect');
  if (activeASelect && activeBSelect) {
    activeASelect.addEventListener('change', evaluateCompatibility);
    activeBSelect.addEventListener('change', evaluateCompatibility);
  }

  // ==========================================================================
  // ROUTINE BUILDER (INNER PAGE 8)
  // ==========================================================================
  function renderRoutineBuilder() {
    const listContainer = document.getElementById('routineStepList');
    if (!listContainer) return;

    const isAm = state.activeRoutineTab === 'am';
    const routine = isAm ? state.amRoutine : state.pmRoutine;

    listContainer.innerHTML = routine.map((item, idx) => {
      const product = GLOWORA_DATA.products.find(p => p.id === item.prodId);
      return `
        <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-card);padding:1.4rem 2rem;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;box-shadow:var(--shadow-subtle);">
          <div style="display:flex;align-items:center;gap:1.2rem;">
            <div style="width:38px;height:38px;border-radius:50%;background:var(--color-blush-pink);font-weight:700;display:flex;align-items:center;justify-content:center;color:var(--color-deep-espresso);">${idx + 1}</div>
            <img src="${product?.image}" alt="${product?.name}" style="width:56px;height:56px;border-radius:var(--radius-sm);object-fit:cover;">
            <div>
              <span class="eyebrow" style="margin-bottom:0.1rem;">${item.step} • ${product?.brandName}</span>
              <h4 style="margin:0 0 0.2rem;color:var(--color-deep-espresso);">${product?.name}</h4>
              <span style="font-size:0.8rem;color:var(--color-muted-brown);">$${product?.price}.00</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.8rem;">
            <button class="btn btn-secondary btn-sm" onclick="window.openPdpModal('${item.prodId}')">View Product</button>
            <button class="btn btn-primary btn-sm" onclick="window.addToCart('${item.prodId}')">+ Buy</button>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================================================
  // WISHLIST VIEW (INNER PAGE 10)
  // ==========================================================================
  function renderWishlist() {
    const container = document.getElementById('wishlistItemsContainer');
    if (!container) return;

    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem;">
          <h3>Your curated wishlist is empty.</h3>
          <p style="margin: 0.8rem 0 1.5rem;">Explore our multi-brand beauty marketplace and save your favorites.</p>
          <button class="btn btn-primary" onclick="window.switchView('shop')">Explore All Products</button>
        </div>
      `;
      return;
    }

    const prods = GLOWORA_DATA.products.filter(p => state.wishlist.includes(p.id));
    container.innerHTML = prods.map(prod => `
      <div class="product-marketplace-card">
        <div class="product-img-box" onclick="window.openPdpModal('${prod.id}')">
          <img src="${prod.image}" alt="${prod.name}">
        </div>
        <div class="product-info-box">
          <div class="product-brand-tag">${prod.brandName}</div>
          <h4 class="product-title-h4">${prod.name}</h4>
          <div class="product-price-row">
            <span class="current-price">$${prod.price}.00</span>
            <div style="display:flex;gap:0.5rem;">
              <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}')">Add to Bag</button>
              <button class="btn btn-secondary btn-sm" onclick="window.toggleWishlist('${prod.id}')">Remove</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================================================
  // DASHBOARD VIEW (INNER PAGE 9)
  // ==========================================================================
  function renderDashboard() {
    initComparisonSlider();
  }

  function initComparisonSlider() {
    const sliderContainer = document.getElementById('skinComparisonSlider');
    const overlay = document.getElementById('comparisonOverlay');
    const handle = document.getElementById('comparisonHandle');
    if (!sliderContainer || !overlay || !handle) return;

    let isDragging = false;
    function updateSlider(x) {
      const rect = sliderContainer.getBoundingClientRect();
      let pos = (x - rect.left) / rect.width;
      if (pos < 0) pos = 0;
      if (pos > 1) pos = 1;
      overlay.style.width = `${pos * 100}%`;
      handle.style.left = `${pos * 100}%`;
    }

    sliderContainer.addEventListener('mousedown', (e) => { isDragging = true; updateSlider(e.clientX); });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => { if (isDragging) updateSlider(e.clientX); });
  }

  // Bind shop filter events
  const filterBrandEl = document.getElementById('shopBrandFilter');
  const filterCatEl = document.getElementById('shopCategoryFilter');
  const filterConcernEl = document.getElementById('shopConcernFilter');
  const sortEl = document.getElementById('shopSortSelect');

  if (filterBrandEl) {
    filterBrandEl.addEventListener('change', (e) => {
      state.activeBrandFilter = e.target.value;
      renderMarketplaceShop();
    });
  }
  if (filterCatEl) {
    filterCatEl.addEventListener('change', (e) => {
      state.activeCategoryFilter = e.target.value;
      renderMarketplaceShop();
    });
  }
  if (filterConcernEl) {
    filterConcernEl.addEventListener('change', (e) => {
      state.activeConcernFilter = e.target.value;
      renderMarketplaceShop();
    });
  }
  if (sortEl) {
    sortEl.addEventListener('change', (e) => {
      state.activeSort = e.target.value;
      renderMarketplaceShop();
    });
  }

  // ==========================================================================
  // AUTHENTICATION MODAL & TOAST SYSTEM (INNER PAGE 12)
  // ==========================================================================
  const authModalBackdrop = document.getElementById('authModalBackdrop');
  const authModalCloseBtn = document.getElementById('authModalCloseBtn');

  window.openAuthModal = function (tab = 'signin') {
    if (authModalBackdrop) {
      authModalBackdrop.classList.add('open');
      window.switchAuthTab(tab);
    }
  };

  window.closeAuthModal = function () {
    if (authModalBackdrop) authModalBackdrop.classList.remove('open');
  };

  if (authModalCloseBtn) authModalCloseBtn.addEventListener('click', window.closeAuthModal);
  if (authModalBackdrop) {
    authModalBackdrop.addEventListener('click', (e) => {
      if (e.target === authModalBackdrop) window.closeAuthModal();
    });
  }

  window.switchAuthTab = function (tab) {
    const isRegister = tab === 'register';

    // Page view tabs
    const pageTabSignIn = document.getElementById('authTabSignIn');
    const pageTabRegister = document.getElementById('authTabRegister');
    const pageNameField = document.getElementById('authNameField');
    const pageTitle = document.getElementById('authPageTitle');
    const pageSubtitle = document.getElementById('authPageSubtitle');
    const pageSubmitBtn = document.getElementById('authSubmitBtn');

    // Modal tabs
    const modalTabSignIn = document.getElementById('modalAuthTabSignIn');
    const modalTabRegister = document.getElementById('modalAuthTabRegister');
    const modalNameField = document.getElementById('modalAuthNameField');
    const modalTitle = document.getElementById('authModalTitle');
    const modalSubtitle = document.getElementById('authModalSubtitle');
    const modalSubmitBtn = document.getElementById('modalAuthSubmitBtn');

    if (pageTabSignIn && pageTabRegister) {
      pageTabSignIn.style.background = isRegister ? 'transparent' : 'var(--color-white)';
      pageTabSignIn.style.color = isRegister ? 'var(--color-muted-brown)' : 'var(--color-deep-espresso)';
      pageTabSignIn.style.boxShadow = isRegister ? 'none' : '0 2px 8px rgba(0,0,0,0.06)';

      pageTabRegister.style.background = isRegister ? 'var(--color-white)' : 'transparent';
      pageTabRegister.style.color = isRegister ? 'var(--color-deep-espresso)' : 'var(--color-muted-brown)';
      pageTabRegister.style.boxShadow = isRegister ? '0 2px 8px rgba(0,0,0,0.06)' : 'none';

      if (pageNameField) pageNameField.style.display = isRegister ? 'flex' : 'none';
      if (pageTitle) pageTitle.textContent = isRegister ? 'Create Your Sanctuary Account' : 'Welcome Back';
      if (pageSubtitle) pageSubtitle.textContent = isRegister ? 'Register your skin profile to track regimens and unlock clinical compatibility insights.' : 'Access your personalized routine dossier, clinical compatibility tracking, and order history from authorized global brands.';
      if (pageSubmitBtn) pageSubmitBtn.textContent = isRegister ? 'Create Glowora Sanctuary Account →' : 'Sign In to Glowora Sanctuary →';
    }

    if (modalTabSignIn && modalTabRegister) {
      modalTabSignIn.style.background = isRegister ? 'transparent' : 'var(--color-white)';
      modalTabSignIn.style.color = isRegister ? 'var(--color-muted-brown)' : 'var(--color-deep-espresso)';
      modalTabSignIn.style.boxShadow = isRegister ? 'none' : '0 2px 6px rgba(0,0,0,0.06)';

      modalTabRegister.style.background = isRegister ? 'var(--color-white)' : 'transparent';
      modalTabRegister.style.color = isRegister ? 'var(--color-deep-espresso)' : 'var(--color-muted-brown)';
      modalTabRegister.style.boxShadow = isRegister ? '0 2px 6px rgba(0,0,0,0.06)' : 'none';

      if (modalNameField) modalNameField.style.display = isRegister ? 'flex' : 'none';
      if (modalTitle) modalTitle.textContent = isRegister ? 'Join Glowora' : 'Welcome Back';
      if (modalSubtitle) modalSubtitle.textContent = isRegister ? 'Register to earn +25 My Glow points & save routines.' : 'Sign in to access your personal routine regimen & Glow Score.';
      if (modalSubmitBtn) modalSubmitBtn.textContent = isRegister ? 'Register Account →' : 'Sign In →';
    }
  };

  window.showToast = function (msg, icon = '✨') {
    const toast = document.getElementById('glowToast');
    const toastIcon = document.getElementById('glowToastIcon');
    const toastMsg = document.getElementById('glowToastMsg');
    if (!toast) return;
    if (toastIcon) toastIcon.textContent = icon;
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  };

  window.simulateSocialLogin = function (provider) {
    window.closeAuthModal();
    window.showToast(`Connected via ${provider}. Welcome back, Sophia!`, '🌿');
    switchView('dashboard');
  };

  window.handleAuthSubmit = function (e) {
    e.preventDefault();
    window.closeAuthModal();
    window.showToast('Authentication verified! Routine & Glow Score synchronized.', '✨');
    switchView('dashboard');
  };

  // Global click delegations for data-view-link
  document.querySelectorAll('[data-view-link]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(el.dataset.viewLink);
    });
  });

  // Shop by Category Carousel Controller (Nykaa Style Horizontal Scroll)
  window.scrollCategoryCarousel = function (direction) {
    const track = document.getElementById('categoryCompactTrack');
    if (!track) return;
    const cardWidth = 162 + 18; // card width + gap
    const scrollAmount = direction * cardWidth * 3; // scroll 3 cards at a time
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  function updateCategoryCarouselButtons() {
    const track = document.getElementById('categoryCompactTrack');
    if (!track) return;
    const isAtStart = track.scrollLeft <= 5;
    const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;

    const prevBtns = [document.getElementById('catCarouselPrev'), document.getElementById('trackArrowPrev')];
    const nextBtns = [document.getElementById('catCarouselNext'), document.getElementById('trackArrowNext')];

    prevBtns.forEach(btn => {
      if (btn) btn.classList.toggle('disabled', isAtStart);
    });
    nextBtns.forEach(btn => {
      if (btn) btn.classList.toggle('disabled', isAtEnd);
    });
  }

  const catTrack = document.getElementById('categoryCompactTrack');
  if (catTrack) {
    catTrack.addEventListener('scroll', updateCategoryCarouselButtons, { passive: true });
    setTimeout(updateCategoryCarouselButtons, 120);
  }

  // Hero Campaign Product Click Handler
  window.handleHeroProductClick = function (productId) {
    if (typeof window.openPdpModal === 'function') {
      window.openPdpModal(productId);
    }
  };

  // 3-Slide Animated Skincare Campaign Hero Carousel Controller
  function initHeroCarousel() {
    const heroSection = document.getElementById('heroSection');
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-carousel-dots .carousel-dot');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');

    if (!slides.length) return;

    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoplayTimer = null;
    let isHovered = false;

    function goToSlide(index) {
      currentSlide = (index + totalSlides) % totalSlides;

      slides.forEach((slide, i) => {
        const isActive = i === currentSlide;
        slide.classList.toggle('active', isActive);
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });

      dots.forEach((dot, i) => {
        const isActive = i === currentSlide;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    function startAutoplay() {
      stopAutoplay();
      if (!isHovered) {
        autoplayTimer = setInterval(() => {
          nextSlide();
        }, 5000);
      }
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function resetAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.preventDefault();
        prevSlide();
        resetAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.preventDefault();
        nextSlide();
        resetAutoplay();
      });
    }

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function (e) {
        e.preventDefault();
        goToSlide(index);
        resetAutoplay();
      });
    });

    if (heroSection) {
      heroSection.addEventListener('mouseenter', function () {
        isHovered = true;
        stopAutoplay();
      });

      heroSection.addEventListener('mouseleave', function () {
        isHovered = false;
        startAutoplay();
      });
    }

    window.goToHeroSlide = function (index) {
      goToSlide(index);
      resetAutoplay();
    };

    goToSlide(0);
    startAutoplay();
  }

  initHeroCarousel();

  // Initial renders
  renderCart();
  updateHeaderAppearance();
});
