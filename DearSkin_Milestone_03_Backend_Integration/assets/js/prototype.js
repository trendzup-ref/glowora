/**
 * Dear Skin MULTI-BRAND BEAUTY MARKETPLACE
 * Complete Frontend Application Controller (Milestone 2)
 */

document.addEventListener('DOMContentLoaded', function () {
  // ==========================================================================
  // 1. GLOBAL STATE & PERSISTENCE
  // ==========================================================================
  const defaultUser = {
    name: 'Elena Vance',
    email: 'elena.vance@example.com',
    skinType: 'Combination Dehydrated',
    concerns: ['Dryness & Dehydration', 'Dullness & Lack of Glow'],
    barrierScore: 82,
    streak: 18,
    loyaltyPoints: 340,
    shippingAddress: '452 MG Road, Indiranagar, Bengaluru, KA 560038'
  };

  const defaultAmRoutine = [
    { step: 'Step 1: Cleanse', category: 'Cleanser', prodId: 'prod-cerave-cleanser', duration: '60s', purpose: 'Gentle ceramide cleanse without stripping acid mantle', completed: true },
    { step: 'Step 2: Balance', category: 'Toner', prodId: 'prod-klairs-toner', duration: '30s', purpose: 'Restores skin pH 5.5 and infuses botanical hydration', completed: true },
    { step: 'Step 3: Treat', category: 'Serum', prodId: 'prod-cosrx-snail', duration: '45s', purpose: '96.3% snail secretion filtrate for cellular barrier repair', completed: true },
    { step: 'Step 4: Nourish', category: 'Moisturizer', prodId: 'prod-laneige-cream', duration: '30s', purpose: '100-hour blue hyaluronic acid moisture barrier seal', completed: false },
    { step: 'Step 5: Defend', category: 'Sunscreen', prodId: 'prod-boj-sun', duration: '60s', purpose: 'Broad spectrum SPF 50+ PA++++ with fermented grain probiotics', completed: false }
  ];

  const defaultPmRoutine = [
    { step: 'Step 1: Cleanse', category: 'Cleanser', prodId: 'prod-cetaphil-cleanser', duration: '90s', purpose: 'Melt airborne pollutants, SPF, and surface sebum', completed: true },
    { step: 'Step 2: Exfoliate', category: 'Treatment', prodId: 'prod-paula-bha', duration: '60s', purpose: '2% BHA clarifies pore congestion and smooths texture', completed: true },
    { step: 'Step 3: Deep Serum', category: 'Serum', prodId: 'prod-caudalie-serum', duration: '45s', purpose: 'Patented Viniferine corrects discoloration and dark spots', completed: false },
    { step: 'Step 4: Barrier Coat', category: 'Moisturizer', prodId: 'prod-drjart-ceramide', duration: '45s', purpose: '5-Ceramide complex reinforces night moisture mantle', completed: false },
    { step: 'Step 5: Lip Treatment', category: 'Lip Care', prodId: 'prod-laneige-lip', duration: '30s', purpose: 'Berry Fruit Complex delivers overnight lip plumping', completed: false }
  ];

  const state = {
    activeView: 'storefront',
    cart: JSON.parse(localStorage.getItem('glowora_cart') || 'null') || [
      { id: 'prod-cosrx-snail', size: '100ml', quantity: 1 },
      { id: 'prod-boj-sun', size: '50ml', quantity: 1 }
    ],
    wishlist: JSON.parse(localStorage.getItem('glowora_wishlist') || 'null') || [
      'prod-ordinary-niacinamide',
      'prod-drjart-ceramide'
    ],
    user: JSON.parse(localStorage.getItem('glowora_user') || 'null') || defaultUser,
    activeBrandFilter: 'all',
    activeCategoryFilter: 'all',
    activeCollectionFilter: null,
    activeConcernFilter: 'all',
    activeSkinTypeFilter: 'all',
    activePriceFilter: 'all',
    activeRatingFilter: 'all',
    activeIngredientFilter: 'all',
    activeSearchQuery: '',
    activeSort: 'recommended',
    appliedPromo: null,
    discountPercent: 0,
    activeRoutineTab: 'am',
    activeRoutineMode: 'builder',
    amRoutine: JSON.parse(localStorage.getItem('glowora_am_routine') || 'null') || defaultAmRoutine,
    pmRoutine: JSON.parse(localStorage.getItem('glowora_pm_routine') || 'null') || defaultPmRoutine,
    routineTrackerDate: localStorage.getItem('glowora_tracker_date') || new Date().toISOString().slice(0, 10),
    routineHistory: [],
    dashboardTab: 'overview',
    shopPage: 1,
    shopPageSize: 20,
    collectionsFilter: {
      category: 'all',
      subcategory: 'all',
      brand: 'all',
      priceRange: 'all',
      productType: 'all',
      skinType: 'all',
      concern: 'all',
      search: '',
      sort: 'recommended',
      page: 1,
      pageSize: 12
    },
    activeBrandId: 'brand-cosrx',
    brandDropdownOpen: false,
    brandPageFilter: {
      category: 'all',
      skinType: 'all',
      priceRange: 'all',
      search: '',
      sort: 'recommended'
    },
    authUser: null,
    orders: [],
    userRewards: [],
    pdpReviewsMap: {},
    selectedCheckerActives: ['retinol', 'bha'],
    checkerSearchQuery: '',
    routinePickerQuery: '',
    routinePickerCategory: 'all',
    quiz: JSON.parse(localStorage.getItem('glowora_quiz') || 'null') || {
      step: 0,
      feelAfterCleansing: '',
      middayShine: '',
      poreTexture: '',
      reactivity: '',
      selectedConcerns: ['target-dryness', 'target-glow'],
      diagnosedType: 'Combination Dehydrated',
      barrierScore: 82,
      completedAt: null
    }
  };

  window.__gloworaAuthUser = () => state.authUser;

  // Daily tracker reset check when date rolls over
  const todayStr = new Date().toISOString().slice(0, 10);
  if (state.routineTrackerDate !== todayStr) {
    state.amRoutine.forEach(s => { s.completed = false; });
    state.pmRoutine.forEach(s => { s.completed = false; });
    state.routineTrackerDate = todayStr;
    localStorage.setItem('glowora_tracker_date', todayStr);
  }

  function saveState() {
    localStorage.setItem('glowora_cart', JSON.stringify(state.cart));
    localStorage.setItem('glowora_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('glowora_user', JSON.stringify(state.user));
    localStorage.setItem('glowora_am_routine', JSON.stringify(state.amRoutine));
    localStorage.setItem('glowora_pm_routine', JSON.stringify(state.pmRoutine));
    localStorage.setItem('glowora_quiz', JSON.stringify(state.quiz));
    localStorage.setItem('glowora_tracker_date', state.routineTrackerDate || todayStr);
  }

  function syncAuthUI() {
    const u = state.authUser;
    const isAuth = Boolean(u);

    const scoreEl = document.getElementById('navBarrierScore');
    if (scoreEl) scoreEl.textContent = isAuth ? (u.barrierScore || 82) : 'Sign In';

    const annLink = document.getElementById('announcementAuthLink');
    if (annLink) {
      annLink.textContent = isAuth ? `Hi, ${u.name.split(' ')[0]} • Sign Out` : 'Sign In / Join';
    }

    const mobBtn = document.getElementById('mobileAuthActionBtn');
    if (mobBtn) {
      mobBtn.textContent = isAuth ? `Sign Out (${u.name.split(' ')[0]})` : 'Sign In / Join Collective';
    }

    const sideAvatar = document.getElementById('dashSidebarAvatar');
    const sideName = document.getElementById('dashSidebarName');
    const sideTier = document.getElementById('dashSidebarTier');
    if (sideName) sideName.textContent = isAuth ? u.name : 'Guest Member';
    if (sideAvatar) {
      const initials = isAuth
        ? u.name.trim().split(/\s+/).slice(0, 2).map(p => p[0] || '').join('').toUpperCase() || 'GL'
        : 'G';
      sideAvatar.textContent = initials;
    }
    if (sideTier) {
      sideTier.textContent = isAuth ? 'Glow Collective Member' : 'Sign In Required';
    }
  }

  window.openAccountOrDashboard = function () {
    if (!state.authUser) {
      window.openAuthModal('signin');
    } else {
      window.switchView('dashboard');
    }
  };

  window.openAuthOrAccount = function () {
    if (!state.authUser) {
      window.openAuthModal('signin');
    } else {
      window.openLogoutConfirm();
    }
  };

  window.refreshCatalogFromBackend = async function () {
    if (!window.GloworaAPI) return;
    try {
      const [prodRes, brandRes, ingRes] = await Promise.all([
        window.GloworaAPI.catalog.products({}),
        window.GloworaAPI.catalog.brands(),
        window.GloworaAPI.catalog.ingredients('')
      ]);
      const LEGACY_LOWRES_RE = /(?:luxury-brands\/clean-[^/]+\.png|spotlight-brands\/products\/(?:mars|pantene|schwarzkopf|biolage|isdin)-hero\.png)$/;
      const staticMetaById = new Map((GLOWORA_DATA.products || []).map(sp => [sp.id, sp]));
      if (Array.isArray(prodRes.items) && prodRes.items.length > 0) {
        GLOWORA_DATA.products = prodRes.items.map(p => {
          const st = staticMetaById.get(p.id) || {};
          const useStaticImage = !p.image || (LEGACY_LOWRES_RE.test(p.image) && st.image);
          return {
            ...st,
            ...p,
            image: useStaticImage ? st.image : p.image,
            gallery: useStaticImage && st.gallery && st.gallery.length ? st.gallery : (p.gallery || st.gallery || [p.image]),
            subcategory: p.subcategory || st.subcategory || '',
            productType: p.productType || st.productType || p.category || '',
            shades: (p.shades && p.shades.length ? p.shades : st.shades) || [],
            variants: (p.variants && p.variants.length ? p.variants : st.variants) || (p.sizes && p.sizes.length ? p.sizes : st.sizes) || [],
            availabilityStatus: p.availabilityStatus || st.availabilityStatus || (p.stock > 0 && p.status !== 'out_of_stock' ? 'In Stock' : 'Out of Stock'),
            inStock: p.stock > 0 && p.status !== 'out_of_stock',
            rating: p.rating != null && Number(p.rating) > 0 ? Number(p.rating) : (st.rating != null && Number(st.rating) > 0 ? Number(st.rating) : null),
            reviewsCount: Number(p.reviewsCount !== undefined ? p.reviewsCount : (st.reviewsCount || 0)),
            naturalOrganic: Boolean(p.naturalOrganic || st.naturalOrganic),
            badge: p.badge || st.badge || '',
            isBestseller: p.isBestseller !== undefined ? Boolean(p.isBestseller) : Boolean(st.isBestseller),
            isNew: p.isNew !== undefined ? p.isNew : Boolean(st.isNew || p.isNewArrival),
            collection: (p.collections && p.collections.length ? p.collections : st.collection) || []
          };
        });
      }
      if (Array.isArray(brandRes.brands) && brandRes.brands.length > 0) {
        const staticBrandById = new Map((GLOWORA_DATA.brands || []).map(sb => [sb.id, sb]));
        GLOWORA_DATA.brands = brandRes.brands.map(b => {
          const sb = staticBrandById.get(b.id) || {};
          return {
            ...sb,
            ...b,
            heroImg: (b.heroImg && !/^https?:\/\/images\.unsplash\.com/i.test(b.heroImg)) ? b.heroImg : (sb.heroImg || b.heroImg || ''),
            bannerImg: sb.bannerImg || '',
            bannerStyle: sb.bannerStyle || '',
            bannerBg: sb.bannerBg || '',
            bestseller: b.bestseller || sb.bestseller || '',
            certifications: (b.certifications && b.certifications.length ? b.certifications : sb.certifications) || []
          };
        });
      }
      if (Array.isArray(ingRes.ingredients) && ingRes.ingredients.length > 0) {
        GLOWORA_DATA.ingredientCatalog = ingRes.ingredients;
      }
      if (state.activeView === 'shop') renderMarketplaceShop();
      if (state.activeView === 'collections') renderCollectionsView();
      if (state.activeView === 'brands') renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
      if (state.activeView === 'pdp' && state.activePdpId) renderPdpView(state.activePdpId);
    } catch (_) {
      // Keep bundled catalog gracefully if API unavailable
    } finally {
      window.__gloworaCatalogSynced = true;
    }
  };

  async function syncAccountDataFromBackend() {
    if (!window.GloworaAPI) return;
    try {
      const meRes = await window.GloworaAPI.auth.me();
      if (!meRes.authenticated || !meRes.user) {
        state.authUser = null;
        syncAuthUI();
        const curPath = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
        if (curPath === '/account' || curPath === '/dashboard' || curPath === '/admin') {
          switchView('auth', { skipUrlSync: true });
        }
        return;
      }
      const u = meRes.user;
      state.authUser = u;
      state.user = {
        ...state.user,
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        skinType: u.skinType || state.user.skinType,
        barrierScore: u.barrierScore || 82,
        concerns: u.concerns || [],
        ingredientPreferences: u.ingredientPreferences || [],
        avoidIngredients: u.avoidIngredients || [],
        loyaltyPoints: u.loyaltyPoints || 0,
        streak: u.streak || 1,
        shippingAddress: u.shippingAddress || ''
      };
      if (u.quizAnswers) {
        state.quiz = {
          ...state.quiz,
          ...u.quizAnswers,
          diagnosedType: u.skinType,
          barrierScore: u.barrierScore,
          completedAt: u.quizCompletedAt
        };
      }

      const [cartRes, wishRes, trackRes, ordRes, rewRes] = await Promise.all([
        window.GloworaAPI.commerce.getCart().catch(() => null),
        window.GloworaAPI.commerce.getWishlist().catch(() => null),
        window.GloworaAPI.routines.getTracking(state.routineTrackerDate).catch(() => null),
        window.GloworaAPI.commerce.getOrders().catch(() => null),
        window.GloworaAPI.commerce.getRewards().catch(() => null)
      ]);

      if (cartRes && Array.isArray(cartRes.items)) {
        state.cart = cartRes.items.map(i => ({ id: i.productId || i.id, size: i.size, quantity: i.quantity }));
        state.appliedPromo = cartRes.promoCode || null;
        state.discountPercent = (cartRes.discountPercent || 0) / 100;
      }
      if (wishRes && Array.isArray(wishRes.productIds)) {
        state.wishlist = wishRes.productIds;
      }
      if (trackRes) {
        state.amRoutine = trackRes.am || [];
        state.pmRoutine = trackRes.pm || [];
        state.routineHistory = trackRes.history || [];
      }
      if (ordRes && Array.isArray(ordRes.orders)) {
        state.orders = ordRes.orders;
      }
      if (rewRes && Array.isArray(rewRes.rewards)) {
        state.userRewards = rewRes.rewards;
      }

      saveState();
      syncAuthUI();
      updateBadges();
      syncHomepageWishlistButtons();
      renderCart();
      if (state.activeView === 'wishlist') renderWishlist();
      if (state.activeView === 'collections') renderCollectionsView();
      if (state.activeView === 'brands') renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
      if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
      if (state.activeView === 'dossier') renderDossier();
      const curPath = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
      if ((curPath === '/account' || curPath === '/dashboard') && state.activeView !== 'dashboard') {
        switchView('dashboard', { skipUrlSync: true });
      }
    } catch (_) {
      syncAuthUI();
    }
  }
  window.__syncAccountDataFromBackend = syncAccountDataFromBackend;

  // ==========================================================================
  // 2. TOAST NOTIFICATIONS (Milestone 2 Requirement 11)
  // ==========================================================================
  window.showToast = function (msg, icon = '✨') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    while (container.children.length >= 2) {
      container.firstElementChild.remove();
    }
    const toast = document.createElement('div');
    toast.className = 'glowora-toast';
    toast.innerHTML = `<span style="font-size:1.3rem;">${icon}</span> <span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };

  // ==========================================================================
  // 3. NAVBAR, MOBILE DRAWER & SEARCH DRAWER (Milestone 2 Requirements 1, 11, 12)
  // ==========================================================================
  const siteHeader = document.getElementById('siteHeader');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchOverlayDrawer = document.getElementById('searchOverlayDrawer');
  const searchDrawerCloseBtn = document.getElementById('searchDrawerCloseBtn');
  const navbarSearchInput = document.getElementById('navbarSearchInput');
  const searchResultsPreview = document.getElementById('searchResultsPreview');
  const cartDrawerBackdrop = document.getElementById('cartDrawerBackdrop');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const pdpModalBackdrop = document.getElementById('pdpModalBackdrop');
  const pdpModalCloseBtn = document.getElementById('pdpModalCloseBtn');
  const authModalBackdrop = document.getElementById('authModalBackdrop');
  const authModalCloseBtn = document.getElementById('authModalCloseBtn');
  const mobileMenuToggleBtn = document.getElementById('mobileMenuToggleBtn');
  const mobileDrawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  function updateHeaderAppearance() {
    if (!siteHeader) return;
    if (state.activeView === 'storefront') {
      siteHeader.classList.remove('solid-header');
      if (window.scrollY > 40) {
        siteHeader.classList.add('scrolled');
        siteHeader.classList.remove('hero-transparent-header');
      } else {
        siteHeader.classList.remove('scrolled');
        siteHeader.classList.add('hero-transparent-header');
      }
    } else {
      siteHeader.classList.add('solid-header');
      siteHeader.classList.remove('hero-transparent-header');
      if (window.scrollY > 40) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', updateHeaderAppearance);

  // Mobile Menu Drawer
  window.toggleMobileMenu = function () {
    if (mobileNavDrawer && mobileDrawerBackdrop) {
      const isOpen = mobileNavDrawer.classList.contains('open');
      if (isOpen) {
        window.closeMobileMenu();
      } else {
        mobileNavDrawer.classList.add('open');
        mobileDrawerBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    }
  };

  window.closeMobileMenu = function () {
    if (mobileNavDrawer && mobileDrawerBackdrop) {
      mobileNavDrawer.classList.remove('open');
      mobileDrawerBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (mobileMenuToggleBtn) {
    mobileMenuToggleBtn.addEventListener('click', window.toggleMobileMenu);
  }

  // Search Drawer
  function openSearchDrawer() {
    if (searchOverlayDrawer) {
      searchOverlayDrawer.classList.add('open');
      if (navbarSearchInput) {
        setTimeout(() => navbarSearchInput.focus(), 150);
      }
    }
  }

  function closeSearchDrawer() {
    if (searchOverlayDrawer) {
      searchOverlayDrawer.classList.remove('open');
    }
  }

  if (searchToggleBtn) searchToggleBtn.addEventListener('click', openSearchDrawer);
  if (searchDrawerCloseBtn) searchDrawerCloseBtn.addEventListener('click', closeSearchDrawer);

  if (navbarSearchInput) {
    navbarSearchInput.addEventListener('input', function (e) {
      renderSearchSuggestions(e.target.value.trim());
    });
    navbarSearchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        closeSearchDrawer();
        window.switchView('shop', { search: navbarSearchInput.value.trim() });
      }
    });
  }

  function renderSearchSuggestions(query) {
    if (!searchResultsPreview) return;
    if (!query) {
      searchResultsPreview.innerHTML = `<p style="font-size:0.85rem;color:var(--color-muted-brown);">Start typing to find authentic products, brands, or clinical actives.</p>`;
      return;
    }
    const q = query.toLowerCase();
    const allMatches = GLOWORA_DATA.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.actives.some(a => a.toLowerCase().includes(q))
    );
    const matches = allMatches.slice(0, 4);

    if (allMatches.length === 0) {
      searchResultsPreview.innerHTML = `
        <p style="font-size:0.85rem;color:var(--color-muted-brown);margin:0.5rem 0;">No formulations found matching "<strong>${query.replace(/</g, '&lt;')}</strong>".</p>
        <button class="btn btn-secondary btn-sm" onclick="window.closeSearchDrawer(); window.switchView('shop', {reset:true});">Browse All Products →</button>
      `;
      return;
    }

    const safeQuery = query.replace(/'/g, "\\'");
    searchResultsPreview.innerHTML = matches.map(prod => `
      <div style="display:flex;align-items:center;gap:1rem;padding:0.75rem 0;border-bottom:1px solid var(--color-warm-beige);cursor:pointer;" onclick="window.closeSearchDrawer(); window.openPdpModal('${prod.id}')">
        <img src="${prod.image}" alt="${prod.name}" style="width:44px;height:44px;border-radius:var(--radius-sm);object-fit:cover;">
        <div style="flex:1;">
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);">${prod.brandName}</div>
          <div style="font-weight:600;font-size:0.9rem;color:var(--color-deep-brown);">${prod.name}</div>
        </div>
        <div style="font-weight:700;font-size:0.95rem;color:var(--color-deep-brown);">$${prod.price}.00</div>
      </div>
    `).join('') + `
      <div style="text-align:center;padding-top:0.8rem;">
        <button class="btn btn-secondary btn-sm" onclick="window.closeSearchDrawer(); window.switchView('shop', {search: '${safeQuery}', reset: true})">View All ${allMatches.length} Results in Formulary →</button>
      </div>
    `;
  }
  window.closeSearchDrawer = closeSearchDrawer;

  // ==========================================================================
  // 4. VIEW ROUTING & SWITCHER (Milestone 2 Requirement 1)
  // ==========================================================================
  function resetAllShopFiltersState() {
    state.activeBrandFilter = 'all';
    state.activeCategoryFilter = 'all';
    state.activeCollectionFilter = null;
    state.activeConcernFilter = 'all';
    state.activeSkinTypeFilter = 'all';
    state.activePriceFilter = 'all';
    state.activeRatingFilter = 'all';
    state.activeIngredientFilter = 'all';
    state.activeSearchQuery = '';
    state.activeSort = 'recommended';
    state.shopPage = 1;
  }

  const SKINCARE_CATEGORY_LIST = [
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
  ];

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

  function normalizeSkincareCategoryName(cat) {
    const raw = String(cat || '').trim();
    if (!raw || raw.toLowerCase() === 'all') return 'all';
    const low = raw.toLowerCase();
    if (low === 'face wash & cleansers' || low === 'face wash / cleanser' || low === 'face cleansers' || low === 'cleanser' || low === 'cleansers') return 'Face Wash & Cleansers';
    if (low === 'serums & essences' || low === 'serum' || low === 'serums' || low === 'face oils') return 'Serums & Essences';
    if (low === 'moisturizers' || low === 'moisturizer') return 'Moisturizers';
    if (low === 'sunscreen' || low === 'sunscreens' || low === 'sunscreens (spf)') return 'Sunscreen';
    if (low === 'toners' || low === 'toner' || low === 'toners & mists') return 'Toners';
    if (low === 'face masks' || low === 'face mask') return 'Face Masks';
    if (low === 'exfoliators' || low === 'exfoliator') return 'Exfoliators';
    if (low === 'eye care') return 'Eye Care';
    if (low === 'acne care') return 'Acne Care';
    if (low === 'lip care') return 'Lip Care';
    return raw;
  }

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

  function productMatchesSkincareCategory(prod, targetCategory) {
    if (!isSkincareOnlyProduct(prod)) return false;
    const normTarget = normalizeSkincareCategoryName(targetCategory);
    if (!normTarget || normTarget === 'all') return true;
    const cat = String(prod.category || '').trim().toLowerCase();
    const explicit = String(prod.subcategory || '').trim().toLowerCase();
    const hay = `${prod.name || ''} ${prod.subtitle || ''} ${prod.subcategory || ''} ${prod.productType || ''} ${(prod.concernTags || prod.concerns || []).join(' ')}`.toLowerCase();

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

  const FEATURED_BRAND_NAMES = [
    'COSRX', 'The Ordinary', 'CeraVe', 'Cetaphil',
    'Minimalist', 'Plum', 'Dot & Key', 'Mamaearth',
    'Bioderma', 'La Roche-Posay', 'Neutrogena', 'Kama Ayurveda'
  ];

  const BRAND_SLUG_ALIASES = {
    'dot-and-key': 'dot-key',
    'paulas-choice': 'paulass-choice'
  };

  function slugifyBrandName(str) {
    return String(str || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function resolveBrandByKey(key) {
    const brands = GLOWORA_DATA.brands || [];
    if (!brands.length) return null;
    const raw = String(key || '').trim();
    if (!raw) return brands.find(b => b.name === 'COSRX') || brands[0];
    const lower = BRAND_SLUG_ALIASES[raw.toLowerCase()] || raw.toLowerCase();
    return (
      brands.find(b => b.id === raw) ||
      brands.find(b => slugifyBrandName(b.name) === lower) ||
      brands.find(b => String(b.slug || '').toLowerCase() === lower) ||
      brands.find(b => b.id === `brand-${lower}`) ||
      brands.find(b => b.name === 'COSRX') ||
      brands[0]
    );
  }

  function syncBrandUrl(brand, replace = false) {
    if (!brand) return;
    const slug = slugifyBrandName(brand.name);
    const targetUrl = `/brands/${slug}`;
    if (window.location.pathname === targetUrl && !replace) return;
    try {
      const method = replace ? 'replaceState' : 'pushState';
      window.history[method]({ view: 'brands', brandId: brand.id, brandSlug: slug }, '', targetUrl);
    } catch (_) {}
  }

  function resetBrandPageFilterState() {
    state.brandPageFilter = {
      categories: [],
      skinTypes: [],
      minPrice: null,
      maxPrice: null,
      minDiscount: 0,
      minRating: 0,
      availability: 'all',
      search: '',
      sort: 'popularity',
      limit: 12,
      mobileDrawerOpen: false
    };
  }

  function applyBrandFromUrl() {
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (cleanPath === '/brands') {
      const defaultBrand = resolveBrandByKey('cosrx');
      if (defaultBrand) {
        resetBrandPageFilterState();
        state.activeBrandId = defaultBrand.id;
        syncBrandUrl(defaultBrand, true);
        switchView('brands', { brand: defaultBrand.id, skipUrlSync: true });
        return true;
      }
    }
    const m = cleanPath.match(/^\/brands\/([^/]+)$/i);
    if (m) {
      const matchedBrand = resolveBrandByKey(decodeURIComponent(m[1]));
      if (matchedBrand) {
        resetBrandPageFilterState();
        state.activeBrandId = matchedBrand.id;
        switchView('brands', { brand: matchedBrand.id, skipUrlSync: true });
        return true;
      }
    }
    return false;
  }

  function getRouteUrlForView(viewName, filterParam = null) {
    if (viewName === 'storefront') return '/';
    if (viewName === 'shop') {
      if (filterParam && filterParam.collection) {
        const col = String(filterParam.collection).toLowerCase();
        if (col === 'bridal-glow') return '/bridal-glow';
        if (col === 'skincare-starter-kit' || col === 'everyday-glow-kit') return '/everyday-glow-kit';
        if (col === 'hydration-essentials' || col === 'hydration-collection') return '/hydration-collection';
        return `/shop?collection=${encodeURIComponent(filterParam.collection)}`;
      }
      if (filterParam && filterParam.routePath) return filterParam.routePath;
      if (filterParam && filterParam.category && String(filterParam.category).toLowerCase() !== 'all') {
        if (String(filterParam.category).toLowerCase() === 'makeup') return '/makeup';
        return `/shop?category=${encodeURIComponent(filterParam.category)}`;
      }
      if (filterParam && filterParam.brand && filterParam.brand !== 'all') {
        return `/shop?brand=${encodeURIComponent(filterParam.brand)}`;
      }
      if (filterParam && filterParam.concern && filterParam.concern !== 'all') {
        return `/shop?concern=${encodeURIComponent(filterParam.concern)}`;
      }
      if (filterParam && filterParam.ingredient && filterParam.ingredient !== 'all') {
        return `/shop?ingredient=${encodeURIComponent(filterParam.ingredient)}`;
      }
      if (filterParam && filterParam.search) {
        return `/shop?q=${encodeURIComponent(filterParam.search)}`;
      }
      return '/shop';
    }
    if (viewName === 'pdp') {
      const pid = (filterParam && filterParam.productId) || 'prod-cosrx-snail';
      return `/product/${encodeURIComponent(pid)}`;
    }
    if (viewName === 'quiz') return '/skin-finder';
    if (viewName === 'dossier') return '/recommendations';
    if (viewName === 'checker') return '/ingredient-lab';
    if (viewName === 'wishlist') return '/wishlist';
    if (viewName === 'cart-view') return '/cart';
    if (viewName === 'dashboard') return '/account';
    if (viewName === 'auth') {
      const curPath = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
      return curPath === '/account' ? '/account' : '/login';
    }
    if (viewName === 'journal') return '/journal';
    if (viewName === 'about') return '/about';
    if (viewName === 'contact') return '/contact';
    return '/';
  }

  function syncRouteUrl(viewName, filterParam = null, replace = false) {
    if (viewName === 'collections' || viewName === 'brands') return;
    const targetUrl = getRouteUrlForView(viewName, filterParam);
    const currentFull = window.location.pathname + window.location.search;
    if (currentFull === targetUrl && !replace) return;
    try {
      const method = replace ? 'replaceState' : 'pushState';
      window.history[method]({ view: viewName, filterParam: filterParam || null }, '', targetUrl);
    } catch (_) {}
  }

  function applyRouteFromUrl(isResolvedAuth = true) {
    const cleanPath = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
    const params = new URLSearchParams(window.location.search);

    if (cleanPath === '/collections' || (cleanPath === '/' && params.get('category'))) {
      return applyCollectionsFromUrl();
    }
    if (cleanPath === '/makeup') {
      resetCollectionsFiltersState('makeup');
      switchView('collections', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/brands' || /^\/brands\/[^/]+$/i.test(cleanPath)) {
      return applyBrandFromUrl();
    }
    if (cleanPath === '/skincare') {
      switchView('shop', { reset: true, routePath: '/skincare', skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/bridal-glow') {
      switchView('shop', { collection: 'bridal-glow', skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/everyday-glow-kit') {
      switchView('shop', { collection: 'skincare-starter-kit', skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/hydration-collection') {
      switchView('shop', { collection: 'hydration-essentials', skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/shop') {
      const shopParams = { skipUrlSync: true };
      if (params.get('collection')) shopParams.collection = params.get('collection');
      if (params.get('category')) shopParams.category = params.get('category');
      if (params.get('brand')) shopParams.brand = params.get('brand');
      if (params.get('concern')) shopParams.concern = params.get('concern');
      if (params.get('ingredient')) shopParams.ingredient = params.get('ingredient');
      if (params.get('q')) shopParams.search = params.get('q');
      if (Object.keys(shopParams).length === 1) shopParams.reset = true;
      switchView('shop', shopParams);
      return true;
    }
    if (cleanPath === '/wishlist') {
      switchView('wishlist', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/cart') {
      switchView('cart-view', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/account' || cleanPath === '/dashboard') {
      if (state.authUser) {
        switchView('dashboard', { skipUrlSync: true });
      } else if (isResolvedAuth) {
        switchView('auth', { skipUrlSync: true });
      } else {
        // Keep current shell briefly until syncAccountDataFromBackend resolves session
        switchView('auth', { skipUrlSync: true });
      }
      return true;
    }
    if (cleanPath === '/skin-finder' || cleanPath === '/quiz') {
      switchView('quiz', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/recommendations' || cleanPath === '/dossier') {
      switchView('dossier', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/ingredient-lab' || cleanPath === '/checker') {
      switchView('checker', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/login' || cleanPath === '/auth') {
      switchView('auth', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/journal') {
      switchView('journal', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/about') {
      switchView('about', { skipUrlSync: true });
      return true;
    }
    if (cleanPath === '/contact') {
      switchView('contact', { skipUrlSync: true });
      return true;
    }
    const prodMatch = window.location.pathname.replace(/\/+$/, '').match(/^\/product\/([^/]+)$/i);
    if (prodMatch) {
      switchView('pdp', { productId: decodeURIComponent(prodMatch[1]), skipUrlSync: true });
      return true;
    }
    switchView('storefront', { skipUrlSync: true });
    return true;
  }

  function switchView(viewName, filterParam = null) {
    state.activeView = viewName;
    if (
      viewName !== 'collections' &&
      viewName !== 'brands' &&
      (!filterParam || !filterParam.skipUrlSync)
    ) {
      syncRouteUrl(viewName, filterParam, Boolean(filterParam && filterParam.replaceUrl));
    }
    const viewSections = document.querySelectorAll('.view-section');
    viewSections.forEach(section => {
      if (section.dataset.view === viewName) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });

    // Update nav links active indicator
    const navLinks = document.querySelectorAll('.nav-editorial-link');
    navLinks.forEach(link => {
      const target = link.dataset.viewLink;
      if (target === viewName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    updateHeaderAppearance();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Handle view-specific initializations
    if (viewName === 'shop') {
      if (filterParam) {
        if (filterParam.reset || (!filterParam.keepFilters && (filterParam.category || filterParam.collection || filterParam.brand || filterParam.concern || filterParam.ingredient || filterParam.search))) {
          resetAllShopFiltersState();
        }
        if (filterParam.category) state.activeCategoryFilter = normalizeSkincareCategoryName(filterParam.category);
        if (filterParam.collection) state.activeCollectionFilter = filterParam.collection;
        if (filterParam.brand) state.activeBrandFilter = filterParam.brand;
        if (filterParam.concern) state.activeConcernFilter = filterParam.concern;
        if (filterParam.ingredient) state.activeIngredientFilter = filterParam.ingredient;
        if (filterParam.search) state.activeSearchQuery = filterParam.search;
      } else {
        resetAllShopFiltersState();
      }
      renderMarketplaceShop();
    } else if (viewName === 'collections') {
      closeCollectionsMegaMenu();
      if (!filterParam || (filterParam.reset && !filterParam.category)) {
        resetCollectionsFiltersState('all');
      } else if (filterParam && typeof filterParam === 'object') {
        if (filterParam.reset) resetCollectionsFiltersState(filterParam.category || 'all');
        if (filterParam.category) state.collectionsFilter.category = filterParam.category;
        if (filterParam.subcategory) state.collectionsFilter.subcategory = filterParam.subcategory;
        if (filterParam.brand) state.collectionsFilter.brand = filterParam.brand;
      }
      if (!filterParam || !filterParam.skipUrlSync) {
        syncCollectionsUrl(Boolean(filterParam && filterParam.replaceUrl));
      }
      syncCollectionMenuHighlights();
      renderCollectionsView();
    } else if (viewName === 'brands') {
      const requestedKey = (filterParam && (filterParam.brand || filterParam.slug)) || state.activeBrandId || 'brand-cosrx';
      const resolvedBrand = resolveBrandByKey(requestedKey);
      const targetBrandId = resolvedBrand ? resolvedBrand.id : 'brand-cosrx';
      if (state.activeBrandId !== targetBrandId) {
        resetBrandPageFilterState();
      }
      state.activeBrandId = targetBrandId;
      state.brandDropdownOpen = false;
      if (!filterParam || !filterParam.skipUrlSync) {
        syncBrandUrl(resolvedBrand, Boolean(filterParam && filterParam.replaceUrl));
      }
      renderBrandStorefront(targetBrandId);
    } else if (viewName === 'pdp') {
      const prodId = filterParam && filterParam.productId ? filterParam.productId : 'prod-cosrx-snail';
      renderPdpView(prodId);
    } else if (viewName === 'quiz') {
      renderSkinQuiz();
    } else if (viewName === 'dossier') {
      renderDossier();
    } else if (viewName === 'routine') {
      switchView('shop', { reset: true });
      return;
    } else if (viewName === 'dashboard') {
      if (!state.authUser) {
        const dashContent = document.getElementById('dashboardTabContent');
        if (dashContent) dashContent.innerHTML = '';
        state.activeView = 'auth';
        viewSections.forEach(section => {
          section.classList.toggle('active', section.dataset.view === 'auth');
        });
        updateHeaderAppearance();
        if (typeof window.switchAuthTab === 'function') window.switchAuthTab('signin');
        window.showToast('Please sign in to access your My Account sanctuary.', '🔒');
        return;
      }
      const tab = filterParam && filterParam.tab ? filterParam.tab : 'overview';
      renderDashboard(tab);
    } else if (viewName === 'wishlist') {
      renderWishlist();
    } else if (viewName === 'cart-view') {
      state.lastPlacedOrder = null;
      renderCartPage();
    } else if (viewName === 'checker') {
      evaluateCompatibility();
    } else if (viewName === 'auth') {
      if (typeof window.updateAuthPendingRewardBanner === 'function') {
        window.updateAuthPendingRewardBanner();
      }
    }
  }

  window.switchView = switchView;

  // Global view link click delegate
  document.addEventListener('click', function (e) {
    const link = e.target.closest('[data-view-link]');
    if (link) {
      e.preventDefault();
      const target = link.dataset.viewLink;
      const collection = link.dataset.collection;
      const category = link.dataset.category || link.dataset.filterCategory;
      const brand = link.dataset.brand;
      const concern = link.dataset.concern;
      const ingredient = link.dataset.ingredient;
      const reset = link.dataset.resetFilters === 'true';
      const hrefAttr = (link.getAttribute('href') || '').trim().toLowerCase();
      const params = {};
      if (collection) params.collection = collection;
      if (category) params.category = category;
      if (brand) params.brand = brand;
      if (concern) params.concern = concern;
      if (ingredient) params.ingredient = ingredient;
      if (reset) params.reset = true;
      if (target === 'shop' && hrefAttr === '#skincare' && !collection && !category && !brand && !concern && !ingredient) {
        params.routePath = '/skincare';
      }
      switchView(target, Object.keys(params).length ? params : null);
    }
  });

  // ==========================================================================
  // 5. SHOPPING CART & WISHLIST LOGIC (Milestone 2 Requirement 6)
  // ==========================================================================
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

  window.openCart = openCart;
  window.closeCart = closeCart;

  document.querySelectorAll('.cart-trigger-btn').forEach(btn => {
    btn.addEventListener('click', openCart);
  });
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartDrawerBackdrop) cartDrawerBackdrop.addEventListener('click', closeCart);

  window.addToCart = function (productId, quantity = 1, size = null) {
    const prod = GLOWORA_DATA.products.find(p => p.id === productId);
    if (!prod) return;
    if ((prod.stock !== undefined && prod.stock <= 0) || prod.status === 'out_of_stock') {
      window.showToast(`Sorry, "${prod.name}" is currently out of stock.`, '⚠️');
      return;
    }
    const itemSize = size || prod.selectedSize || (prod.sizes && prod.sizes[0]) || 'Standard';

    const existingIndex = state.cart.findIndex(i => i.id === productId && i.size === itemSize);
    const nextQty = (existingIndex > -1 ? state.cart[existingIndex].quantity : 0) + quantity;
    if (prod.stock !== undefined && nextQty > prod.stock) {
      window.showToast(`Only ${prod.stock} unit(s) available in stock for "${prod.name}".`, '⚠️');
      return;
    }

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity = nextQty;
    } else {
      state.cart.push({ id: productId, size: itemSize, quantity: quantity });
    }
    saveState();
    renderCart();
    window.showToast(`Added "${prod.name}" to Bag`, '🛍️');

    if (state.authUser && window.GloworaAPI) {
      window.GloworaAPI.commerce.addCartItem(productId, itemSize, quantity).catch(err => {
        window.showToast(err.message, '⚠️');
      });
    }
  };

  window.updateCartQuantity = function (productId, delta, size) {
    const item = state.cart.find(i => i.id === productId && i.size === size);
    if (!item) return;
    const prod = GLOWORA_DATA.products.find(p => p.id === productId);
    const targetQty = item.quantity + delta;
    if (targetQty <= 0) {
      window.removeFromCart(productId, size);
      return;
    }
    if (prod && prod.stock !== undefined && targetQty > prod.stock) {
      window.showToast(`Maximum available stock (${prod.stock}) reached.`, '⚠️');
      return;
    }
    item.quantity = targetQty;
    saveState();
    renderCart();
    if (state.activeView === 'cart-view') renderCartPage();

    if (state.authUser && window.GloworaAPI) {
      window.GloworaAPI.commerce.updateCartItem(productId, size, targetQty).catch(err => {
        window.showToast(err.message, '⚠️');
      });
    }
  };

  window.removeFromCart = function (productId, size) {
    state.cart = state.cart.filter(i => !(i.id === productId && i.size === size));
    saveState();
    renderCart();
    if (state.activeView === 'cart-view') renderCartPage();
    window.showToast('Item removed from shopping bag', '🗑️');

    if (state.authUser && window.GloworaAPI) {
      window.GloworaAPI.commerce.removeCartItem(productId, size).catch(() => {});
    }
  };

  window.toggleWishlist = function (productId) {
    const prod = GLOWORA_DATA.products.find(p => p.id === productId);
    const index = state.wishlist.indexOf(productId);
    const wasInWishlist = index > -1;
    if (wasInWishlist) {
      state.wishlist.splice(index, 1);
      window.showToast(`Removed "${prod ? prod.name : 'Item'}" from Wishlist`, '♡');
    } else {
      state.wishlist.push(productId);
      window.showToast(`Saved "${prod ? prod.name : 'Item'}" to Wishlist`, '❤️');
    }
    saveState();
    updateBadges();
    syncHomepageWishlistButtons();
    if (state.activeView === 'shop') renderMarketplaceShop();
    if (state.activeView === 'collections') renderCollectionsView();
    if (state.activeView === 'brands') renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
    if (state.activeView === 'wishlist') renderWishlist();
    if (state.activeView === 'pdp' && state.activePdpId) renderPdpView(state.activePdpId);
    if (state.activeView === 'quiz') renderSkinQuiz();
    if (state.activeView === 'dossier') renderDossier();
    if (state.activeView === 'dashboard' && (state.dashboardTab === 'wishlist' || state.dashboardTab === 'recommendations')) {
      renderDashboard(state.dashboardTab);
    }

    if (state.authUser && window.GloworaAPI) {
      const fn = wasInWishlist ? window.GloworaAPI.commerce.removeWishlist : window.GloworaAPI.commerce.addWishlist;
      fn(productId).catch(() => {});
    }
  };

  window.togglePdpWishlist = function (btnEl, productId) {
    window.toggleWishlist(productId);
    const isSaved = state.wishlist.includes(productId);
    if (btnEl) {
      btnEl.innerHTML = isSaved ? '❤️ Saved' : '♡ Save';
    }
  };

  function syncHomepageWishlistButtons() {
    document.querySelectorAll('.new-arrival-card-v2 .card-wishlist-btn').forEach(btn => {
      const handler = btn.getAttribute('onclick') || '';
      const match = handler.match(/toggleWishlist\('([^']+)'\)/);
      if (match && match[1]) {
        const isSaved = state.wishlist.includes(match[1]);
        btn.textContent = isSaved ? '❤️' : '♡';
        btn.classList.toggle('active', isSaved);
        btn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
      }
    });
  }

  function updateBadges() {
    const cartCountEl = document.getElementById('navCartCount');
    const drawerCountEl = document.getElementById('cartDrawerCountBadge');
    const wishlistCountEl = document.getElementById('navWishlistCount');
    const totalCartItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cartCountEl) {
      cartCountEl.textContent = totalCartItems;
      cartCountEl.style.display = totalCartItems > 0 ? 'inline-flex' : 'none';
    }
    if (drawerCountEl) {
      drawerCountEl.textContent = totalCartItems;
    }
    if (wishlistCountEl) {
      wishlistCountEl.textContent = state.wishlist.length;
      wishlistCountEl.style.display = state.wishlist.length > 0 ? 'inline-flex' : 'none';
    }
  }

  function calculateCartTotals() {
    let subtotal = 0;
    state.cart.forEach(item => {
      const product = GLOWORA_DATA.products.find(p => p.id === item.id);
      if (product) {
        subtotal += product.price * item.quantity;
      }
    });

    const discountAmount = state.discountPercent ? Math.round(subtotal * state.discountPercent * 100) / 100 : 0;
    const isFreeShipPromo = state.appliedPromo === 'FREESHIP' || (state.appliedPromo && state.appliedPromo.includes('FREESHIP'));
    const shipping = subtotal === 0 ? 0 : ((subtotal >= 35 || isFreeShipPromo) ? 0 : 5.00);
    const taxable = Math.max(0, subtotal - discountAmount);
    const tax = Math.round(taxable * 0.05 * 100) / 100;
    const total = Math.max(0, Math.round((taxable + shipping + tax) * 100) / 100);

    return { subtotal, discountAmount, shipping, tax, total };
  }

  function renderCart() {
    updateBadges();
    const container = document.getElementById('cartItemsContainer');
    const subtotalEl = document.getElementById('cartSubtotal');
    const thresholdTextEl = document.getElementById('freeGiftThresholdText');
    const progressBarEl = document.getElementById('freeGiftProgressBar');
    if (!container) return;

    const giftThreshold = 65;
    const totals = calculateCartTotals();
    const remainingForGift = Math.max(0, giftThreshold - totals.subtotal);
    const giftProgress = Math.min(100, Math.round((totals.subtotal / giftThreshold) * 100));

    if (thresholdTextEl) {
      thresholdTextEl.textContent = totals.subtotal === 0
        ? `Add $${giftThreshold}.00 to unlock Complimentary K-Beauty Mini + Free Shipping`
        : remainingForGift === 0
          ? '✨ You unlocked Complimentary K-Beauty Minis + Free Express Shipping!'
          : `Add $${remainingForGift.toFixed(2)} more to unlock a Complimentary K-Beauty Mini ($18 Value)`;
    }
    if (progressBarEl) {
      progressBarEl.style.width = `${giftProgress}%`;
    }

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:4rem 1.5rem;">
          <div style="font-size:3rem;margin-bottom:1rem;color:var(--color-muted-rose);">🛍️</div>
          <h3 style="font-size:1.4rem;margin-bottom:0.5rem;">Your Shopping Bag is Empty</h3>
          <p style="font-size:0.92rem;color:var(--color-muted-brown);margin-bottom:2rem;">Explore 100% verified authentic formulations tailored to your skin barrier.</p>
          <button class="btn btn-primary" onclick="window.closeCart(); window.switchView('shop', {reset:true});">Explore Marketplace →</button>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = '$0.00';
      return;
    }

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:1.2rem;">
        ${state.cart.map(item => {
          const product = GLOWORA_DATA.products.find(p => p.id === item.id);
          if (!product) return '';
          return `
            <div style="display:flex;gap:1.2rem;background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-card);padding:1rem;box-shadow:var(--shadow-subtle);align-items:center;">
              <img src="${product.image}" alt="${product.name}" style="width:68px;height:68px;border-radius:var(--radius-sm);object-fit:cover;cursor:pointer;" onclick="window.closeCart(); window.openPdpModal('${product.id}');">
              <div style="flex:1;min-width:0;">
                <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">${product.brandName}</div>
                <h4 style="font-size:0.95rem;margin:0.2rem 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;" onclick="window.closeCart(); window.openPdpModal('${product.id}');">${product.name}</h4>
                <div style="font-size:0.82rem;color:var(--color-muted-brown);margin-bottom:0.4rem;">Size: ${item.size}</div>
                <div style="font-weight:700;font-size:0.98rem;color:var(--color-deep-brown);">$${product.price}.00 ${product.discount ? `<span style="font-size:0.75rem;color:var(--color-muted-rose);margin-left:0.3rem;">${product.discount}</span>` : ''}</div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.5rem;">
                <button onclick="window.removeFromCart('${product.id}', '${item.size}')" style="background:none;border:none;color:#9C8983;cursor:pointer;font-size:0.9rem;" title="Remove" aria-label="Remove item">✕</button>
                <div style="display:flex;align-items:center;border:1px solid var(--color-warm-beige);border-radius:var(--radius-pill);background:var(--color-cream);overflow:hidden;">
                  <button onclick="window.updateCartQuantity('${product.id}', -1, '${item.size}')" style="background:none;border:none;padding:0.25rem 0.6rem;cursor:pointer;font-weight:700;color:var(--color-deep-brown);" aria-label="Decrease quantity">-</button>
                  <span style="font-size:0.85rem;font-weight:700;min-width:18px;text-align:center;">${item.quantity}</span>
                  <button onclick="window.updateCartQuantity('${product.id}', 1, '${item.size}')" style="background:none;border:none;padding:0.25rem 0.6rem;cursor:pointer;font-weight:700;color:var(--color-deep-brown);" aria-label="Increase quantity">+</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    if (subtotalEl) {
      subtotalEl.textContent = `$${totals.subtotal.toFixed(2)}`;
    }
  }

  // ==========================================================================
  // 6. PRODUCT LISTING PAGES (PLP) & FACETED FILTERS (Milestone 2 Requirements 2, 4, 5)
  // ==========================================================================
  window.setShopFilter = function (type, value) {
    if (type === 'brand') state.activeBrandFilter = value;
    if (type === 'category') state.activeCategoryFilter = normalizeSkincareCategoryName(value);
    if (type === 'concern') state.activeConcernFilter = value;
    if (type === 'skinType') state.activeSkinTypeFilter = value;
    if (type === 'priceRange') state.activePriceFilter = value;
    if (type === 'rating') state.activeRatingFilter = value;
    if (type === 'ingredient') state.activeIngredientFilter = value;
    state.shopPage = 1;
    renderMarketplaceShop();
  };

  window.handleShopSearch = function (val) {
    state.activeSearchQuery = val.trim();
    state.shopPage = 1;
    renderMarketplaceShop();
  };

  window.handleShopSort = function (val) {
    state.activeSort = val;
    state.shopPage = 1;
    renderMarketplaceShop();
  };

  window.setShopPage = function (p) {
    state.shopPage = Math.max(1, p);
    renderMarketplaceShop();
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  window.resetShopFilters = function () {
    state.activeBrandFilter = 'all';
    state.activeCategoryFilter = 'all';
    state.activeCollectionFilter = null;
    state.activeConcernFilter = 'all';
    state.activeSkinTypeFilter = 'all';
    state.activePriceFilter = 'all';
    state.activeRatingFilter = 'all';
    state.activeIngredientFilter = 'all';
    state.activeSearchQuery = '';
    state.activeSort = 'recommended';

    const searchInput = document.getElementById('shopSearchInput');
    if (searchInput) searchInput.value = '';

    renderMarketplaceShop();
    window.showToast('All filters have been reset', '🔄');
  };

  window.clearShopCollectionFilter = function () {
    state.activeCollectionFilter = null;
    renderMarketplaceShop();
  };

  window.scrollToSkincareCatalog = function () {
    const target =
      document.querySelector('.view-section[data-view="shop"] .shop-controls-wrapper') ||
      document.getElementById('shopProductsGrid');
    if (!target) return;
    const headerHeight = 84;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  function renderMarketplaceShop() {
    const container = document.getElementById('shopProductsGrid');
    const heroCampaign = document.getElementById('skincareCampaignHero');
    const bridalBanner = document.getElementById('bridalCampaignBanner');
    const everydayBanner = document.getElementById('everydayGlowCampaignBanner');
    const hydrationBanner = document.getElementById('hydrationCampaignBanner');
    const banner = document.getElementById('shopHeaderBanner');
    const titleEl = document.getElementById('shopHeaderTitle');
    const descEl = document.getElementById('shopHeaderDesc');
    const eyebrowEl = document.getElementById('shopHeaderEyebrow');
    const breadcrumbCurrent = document.getElementById('shopBreadcrumbCurrent');
    const resultsCountEl = document.getElementById('shopResultsCount');
    const pillsContainer = document.getElementById('shopActiveFiltersPills');

    // Sync input and selects
    const searchInput = document.getElementById('shopSearchInput');
    const catSelect = document.getElementById('shopCategoryFilter');
    const brandSelect = document.getElementById('shopBrandFilter');
    const concernSelect = document.getElementById('shopConcernFilter');
    const skinTypeSelect = document.getElementById('shopSkinTypeFilter');
    const priceSelect = document.getElementById('shopPriceFilter');
    const ratingSelect = document.getElementById('shopRatingFilter');
    const ingredientSelect = document.getElementById('shopIngredientFilter');
    const sortSelect = document.getElementById('shopSortSelect');

    const activeCatNorm = normalizeSkincareCategoryName(state.activeCategoryFilter);
    if (state.activeCategoryFilter !== activeCatNorm) {
      state.activeCategoryFilter = activeCatNorm;
    }

    const rawColSlug = state.activeCollectionFilter || '';
    const resolvedColId = rawColSlug === 'hydration-collection'
      ? 'hydration-essentials'
      : rawColSlug === 'everyday-glow-kit'
        ? 'skincare-starter-kit'
        : rawColSlug;

    const skincareProducts = (GLOWORA_DATA.products || []).filter(isSkincareOnlyProduct);
    const skincareBrandsSet = new Set(skincareProducts.map(p => p.brandId));
    const isNonSkincareExplicitScope =
      Boolean(resolvedColId && !['korean-skincare', 'hydration-essentials', 'skincare-starter-kit', 'barrier-repair', 'acne-solutions', 'brightening'].includes(resolvedColId)) ||
      Boolean(activeCatNorm !== 'all' && NON_SKINCARE_RAW_CATEGORIES.has(activeCatNorm.toLowerCase())) ||
      Boolean(state.activeBrandFilter && state.activeBrandFilter !== 'all' && !skincareBrandsSet.has(state.activeBrandFilter));

    const isBridalGlowActive = resolvedColId === 'bridal-glow';
    const isEverydayGlowActive = resolvedColId === 'skincare-starter-kit';
    const isHydrationActive = resolvedColId === 'hydration-essentials';
    const hasDedicatedCampaignBanner = isBridalGlowActive || isEverydayGlowActive || isHydrationActive;
    const showSkincareHero = !isNonSkincareExplicitScope && !resolvedColId;
    if (heroCampaign) heroCampaign.style.display = showSkincareHero ? '' : 'none';
    if (bridalBanner) bridalBanner.style.display = isBridalGlowActive ? '' : 'none';
    if (everydayBanner) everydayBanner.style.display = isEverydayGlowActive ? '' : 'none';
    if (hydrationBanner) hydrationBanner.style.display = isHydrationActive ? '' : 'none';
    if (banner) banner.style.display = (showSkincareHero || hasDedicatedCampaignBanner) ? 'none' : '';

    if (brandSelect && Array.isArray(GLOWORA_DATA.brands)) {
      const brandPool = isNonSkincareExplicitScope
        ? GLOWORA_DATA.brands
        : GLOWORA_DATA.brands.filter(b => skincareBrandsSet.has(b.id));
      const sortedBrands = [...brandPool].sort((a, b) => a.name.localeCompare(b.name));
      brandSelect.innerHTML = `<option value="all">All Brands</option>` +
        sortedBrands.map(b => `<option value="${b.id}">${b.name}</option>`).join('');
    }

    if (searchInput) searchInput.value = state.activeSearchQuery;
    if (catSelect) catSelect.value = state.activeCategoryFilter;
    if (brandSelect) brandSelect.value = state.activeBrandFilter;
    if (concernSelect) concernSelect.value = state.activeConcernFilter;
    if (skinTypeSelect) skinTypeSelect.value = state.activeSkinTypeFilter;
    if (priceSelect) priceSelect.value = state.activePriceFilter;
    if (ratingSelect) ratingSelect.value = state.activeRatingFilter;
    if (ingredientSelect) ingredientSelect.value = state.activeIngredientFilter;
    if (sortSelect) sortSelect.value = state.activeSort;

    // Filter logic: strictly skincare-only in the Skincare section unless an explicit non-skincare collection/brand/category was opened from homepage
    let list = isNonSkincareExplicitScope ? [...(GLOWORA_DATA.products || [])] : [...skincareProducts];

    // Collection filter (with friendly slug alias fallback)
    if (resolvedColId) {
      list = list.filter(p => p.collection && p.collection.includes(resolvedColId));
      const colObj = GLOWORA_DATA.collections.find(c => c.id === resolvedColId);
      if (colObj) {
        if (titleEl) titleEl.textContent = colObj.name;
        if (descEl) descEl.textContent = colObj.desc;
        if (eyebrowEl) eyebrowEl.textContent = colObj.tagline.toUpperCase();
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = colObj.name;
        if (banner) banner.style.background = `linear-gradient(135deg, var(--color-cream) 0%, ${colObj.accent} 100%)`;
      }
    } else if (activeCatNorm && activeCatNorm !== 'all') {
      if (isNonSkincareExplicitScope) {
        list = list.filter(p => (p.category || '').toLowerCase().includes(activeCatNorm.toLowerCase()));
      } else {
        list = list.filter(p => productMatchesSkincareCategory(p, activeCatNorm));
      }
      if (titleEl) titleEl.textContent = activeCatNorm;
      if (descEl) descEl.textContent = `Browse dermatologist-tested ${activeCatNorm} formulated specifically for daily skincare.`;
      if (eyebrowEl) eyebrowEl.textContent = 'SKINCARE CATEGORY';
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = activeCatNorm;
      if (banner) banner.style.background = 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-soft-peach) 100%)';
    } else if (state.activeBrandFilter && state.activeBrandFilter !== 'all') {
      list = list.filter(p => p.brandId === state.activeBrandFilter);
      const bObj = GLOWORA_DATA.brands.find(b => b.id === state.activeBrandFilter);
      if (bObj) {
        if (titleEl) titleEl.textContent = isNonSkincareExplicitScope ? `${bObj.name} Formulations` : `${bObj.name} Skincare`;
        if (descEl) descEl.textContent = bObj.desc;
        if (eyebrowEl) eyebrowEl.textContent = `VERIFIED BRAND PARTNER • ${bObj.origin.toUpperCase()}`;
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = bObj.name;
      }
      if (banner) banner.style.background = 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-soft-peach) 100%)';
    } else if (state.activeConcernFilter && state.activeConcernFilter !== 'all') {
      list = list.filter(p => (p.concerns || []).some(c => c.toLowerCase().includes(state.activeConcernFilter.toLowerCase())));
      if (titleEl) titleEl.textContent = `Skincare for ${state.activeConcernFilter}`;
      if (descEl) descEl.textContent = 'Targeted, multi-brand skincare active ingredients engineered to restore balance without barrier disruption.';
      if (eyebrowEl) eyebrowEl.textContent = 'CONCERN REGIMEN';
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = state.activeConcernFilter;
      if (banner) banner.style.background = 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-soft-peach) 100%)';
    } else {
      if (titleEl) titleEl.textContent = 'Explore Skincare Formulations.';
      if (descEl) descEl.textContent = 'Discover authentic cleansers, serums, moisturizers, SPF, and targeted treatments—strictly pure skincare formulations.';
      if (eyebrowEl) eyebrowEl.textContent = 'SKINCARE ONLY FORMULARY';
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'All Skincare';
      if (banner) banner.style.background = 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-soft-peach) 100%)';
    }

    // Additional filters
    if (resolvedColId && activeCatNorm && activeCatNorm !== 'all') {
      if (isNonSkincareExplicitScope) {
        list = list.filter(p =>
          productMatchesSkincareCategory(p, activeCatNorm) ||
          (p.category || '').toLowerCase().includes(activeCatNorm.toLowerCase())
        );
      } else {
        list = list.filter(p => productMatchesSkincareCategory(p, activeCatNorm));
      }
    }
    if (state.activeBrandFilter && state.activeBrandFilter !== 'all' && (resolvedColId || (activeCatNorm && activeCatNorm !== 'all'))) {
      list = list.filter(p => p.brandId === state.activeBrandFilter);
    }
    if (state.activeConcernFilter && state.activeConcernFilter !== 'all' && (resolvedColId || (activeCatNorm && activeCatNorm !== 'all') || (state.activeBrandFilter && state.activeBrandFilter !== 'all'))) {
      list = list.filter(p => (p.concerns || []).some(c => c.toLowerCase().includes(state.activeConcernFilter.toLowerCase())));
    }
    if (state.activeSkinTypeFilter && state.activeSkinTypeFilter !== 'all') {
      list = list.filter(p => (p.skinTypes || []).some(t => t.toLowerCase().includes(state.activeSkinTypeFilter.toLowerCase()) || t.toLowerCase().includes('all')));
    }
    if (state.activePriceFilter && state.activePriceFilter !== 'all') {
      if (state.activePriceFilter === 'under-15') list = list.filter(p => p.price < 15);
      if (state.activePriceFilter === '15-25') list = list.filter(p => p.price >= 15 && p.price <= 25);
      if (state.activePriceFilter === '25-45') list = list.filter(p => p.price > 25 && p.price <= 45);
      if (state.activePriceFilter === 'over-45') list = list.filter(p => p.price > 45);
    }
    if (state.activeRatingFilter && state.activeRatingFilter !== 'all') {
      const minR = parseFloat(state.activeRatingFilter);
      list = list.filter(p => (p.rating || 0) >= minR);
    }
    if (state.activeIngredientFilter && state.activeIngredientFilter !== 'all') {
      const ing = state.activeIngredientFilter.toLowerCase();
      list = list.filter(p =>
        (p.actives || []).some(a => a.toLowerCase().includes(ing)) ||
        (p.fullIngredients && p.fullIngredients.some(f => f.toLowerCase().includes(ing)))
      );
    }
    if (state.activeSearchQuery) {
      const q = state.activeSearchQuery.toLowerCase();
      list = list.filter(p =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.brandName || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
        (p.actives || []).some(a => a.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (state.activeSort === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (state.activeSort === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (state.activeSort === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (state.activeSort === 'newest') {
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (state.activeSort === 'bestseller') {
      list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    // Active pills
    if (pillsContainer) {
      const activePills = [];
      if (resolvedColId) {
        const col = GLOWORA_DATA.collections.find(c => c.id === resolvedColId);
        activePills.push(`<span class="shop-filter-chip" onclick="window.clearShopCollectionFilter()">${col ? col.name : 'Collection'} ✕</span>`);
      }
      if (state.activeCategoryFilter !== 'all') {
        activePills.push(`<span class="shop-filter-chip" onclick="window.setShopFilter('category', 'all')">${state.activeCategoryFilter} ✕</span>`);
      }
      if (state.activeBrandFilter !== 'all') {
        const b = GLOWORA_DATA.brands.find(b => b.id === state.activeBrandFilter);
        activePills.push(`<span class="shop-filter-chip" onclick="window.setShopFilter('brand', 'all')">${b ? b.name : 'Brand'} ✕</span>`);
      }
      if (state.activeSkinTypeFilter !== 'all') {
        activePills.push(`<span class="shop-filter-chip" onclick="window.setShopFilter('skinType', 'all')">${state.activeSkinTypeFilter} Skin ✕</span>`);
      }
      if (state.activeConcernFilter !== 'all') {
        activePills.push(`<span class="shop-filter-chip" onclick="window.setShopFilter('concern', 'all')">${state.activeConcernFilter} ✕</span>`);
      }
      if (state.activePriceFilter !== 'all') {
        activePills.push(`<span class="shop-filter-chip" onclick="window.setShopFilter('priceRange', 'all')">${state.activePriceFilter} ✕</span>`);
      }
      if (state.activeRatingFilter !== 'all') {
        activePills.push(`<span class="shop-filter-chip" onclick="window.setShopFilter('rating', 'all')">★ ${state.activeRatingFilter}+ ✕</span>`);
      }
      if (state.activeIngredientFilter !== 'all') {
        activePills.push(`<span class="shop-filter-chip" onclick="window.setShopFilter('ingredient', 'all')">${state.activeIngredientFilter} ✕</span>`);
      }
      if (state.activeSearchQuery) {
        activePills.push(`<span class="shop-filter-chip" onclick="window.handleShopSearch('')">"${state.activeSearchQuery.replace(/</g, '&lt;')}" ✕</span>`);
      }
      pillsContainer.innerHTML = activePills.length > 0 ? activePills.join('') : '<span style="font-size:0.8rem;color:var(--color-muted-brown);">No filters applied</span>';
    }

    if (resultsCountEl) {
      resultsCountEl.textContent = `Showing ${list.length} Formulation${list.length === 1 ? '' : 's'}`;
    }

    if (!container) return;

    const pagEl = document.getElementById('shopPaginationBar');

    if (list.length === 0) {
      if (pagEl) pagEl.innerHTML = '';
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 5rem 1.5rem; background: var(--color-white); border-radius: var(--radius-card); border: 1px solid var(--color-warm-beige);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <h3 style="font-size: 1.6rem; margin-bottom: 0.6rem;">No formulations matched your specific criteria.</h3>
          <p style="color: var(--color-muted-brown); max-width: 500px; margin: 0 auto 1.8rem; line-height: 1.6;">
            Try broadening your filter criteria, clearing active search keywords, or exploring another brand partner.
          </p>
          <div style="display:flex; justify-content:center; gap:0.8rem; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="window.resetShopFilters()">Reset All Filters</button>
          </div>
        </div>
      `;
      return;
    }

    const pageSize = state.shopPageSize || 20;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    const currentPage = Math.min(totalPages, Math.max(1, state.shopPage || 1));
    state.shopPage = currentPage;
    const pagedList = list.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    if (pagEl) {
      if (totalPages <= 1) {
        pagEl.innerHTML = '';
      } else {
        const btns = [];
        btns.push(`<button type="button" class="btn btn-secondary btn-sm" ${currentPage <= 1 ? 'disabled style="opacity:0.4;"' : ''} onclick="window.setShopPage(${currentPage - 1})">← Previous</button>`);
        for (let p = 1; p <= totalPages; p++) {
          btns.push(`<button type="button" class="btn ${p === currentPage ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="window.setShopPage(${p})">${p}</button>`);
        }
        btns.push(`<button type="button" class="btn btn-secondary btn-sm" ${currentPage >= totalPages ? 'disabled style="opacity:0.4;"' : ''} onclick="window.setShopPage(${currentPage + 1})">Next →</button>`);
        pagEl.innerHTML = btns.join('');
      }
    }

    container.innerHTML = pagedList.map(renderProductCardHtml).join('');
  }

  function getProductDiscountPercent(prod) {
    const orig = Number(prod && prod.originalPrice || 0);
    const cur = Number(prod && prod.price || 0);
    if (orig > cur && orig > 0) {
      return Math.round(((orig - cur) / orig) * 100);
    }
    const m = String((prod && prod.discount) || '').match(/(\d+)\s*%/);
    return m ? Number(m[1]) : 0;
  }

  function getProductImageFrameInfo(src) {
    const cleanSrc = String(src || '');
    const isPackshot =
      /\/products\//i.test(cleanSrc) ||
      /\/spotlight-brands\/products\/(?:tirtir-hero\.png|morphe-hero\.png|faces-canada-hero\.png|mars-hero\.jpg|mars-supporting\.jpg|biolage-hero\.jpg|pantene-hero\.jpg|schwarzkopf-hero\.jpg|medicube-hero\.png|vaseline-hero\.png|bioderma-hero\.png|the-derma-co-supporting\.jpg)$/i.test(cleanSrc) ||
      /\/new-arrivals\/(?:dermaco-vitc|plum-moisturizer|foxtale-vitc)\.jpg$/i.test(cleanSrc) ||
      /\/collections\/cutouts\//i.test(cleanSrc);
    const isCaudalieScene = /skincare-campaign-banner\.jpg$/i.test(cleanSrc);
    return {
      boxClass: isPackshot ? ' is-packshot' : '',
      imgClass: '',
      imgStyle: isCaudalieScene ? 'object-position: 62% center;' : ''
    };
  }

  function renderProductCardHtml(prod, idx = 0) {
    const isWishlisted = state.wishlist.includes(prod.id);
    const outOfStock = (prod.stock !== undefined && prod.stock <= 0) || prod.status === 'out_of_stock';
    const discountPct = getProductDiscountPercent(prod);
    const discountLabel = discountPct > 0 ? `${discountPct}% OFF` : (prod.discount || '');
    const showNewTag = !outOfStock && !discountLabel && (prod.isNew || prod.isNewArrival);
    const frame = getProductImageFrameInfo(prod.image);
    const hasVerifiedRating = prod.rating !== null && prod.rating !== undefined && Number(prod.rating) > 0 && Number(prod.reviewsCount || 0) > 0;
    const isAboveFold = idx < 12;
    const imgLoadingAttr = isAboveFold ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    const heartSvg = isWishlisted
      ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="#C98F91" stroke="#C98F91" stroke-width="1.8" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
      : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#382824" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

    return `
      <article class="product-marketplace-card">
        <div class="product-img-box${frame.boxClass}" onclick="window.switchView('pdp', {productId:'${prod.id}'})">
          <img src="${prod.image}" alt="${prod.brandName} ${prod.name}" width="1000" height="1000" class="${frame.imgClass.trim()}" style="${frame.imgStyle}" ${imgLoadingAttr} decoding="async">
          ${outOfStock
            ? `<span class="product-tag-discount is-soldout">Out of Stock</span>`
            : discountLabel
            ? `<span class="product-tag-discount">${discountLabel}</span>`
            : showNewTag
            ? `<span class="product-tag-discount is-new">NEW</span>`
            : (prod.badge ? `<span class="product-tag-discount is-editorial">${prod.badge}</span>` : '')}
          <button type="button" class="product-wishlist-icon ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')" title="${isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}" aria-label="${isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}">
            ${heartSvg}
          </button>
          <button type="button" class="product-quick-view-btn" onclick="event.stopPropagation(); window.openPdpModal('${prod.id}')" aria-label="Quick view ${prod.name}">
            Quick View
          </button>
        </div>
        <div class="product-info-box">
          <div class="product-card-meta-top">
            <span class="product-brand-tag" onclick="event.stopPropagation(); window.switchView('brands', {brand:'${prod.brandId}'})">${prod.brandName}</span>
            <span class="product-category-label">${prod.subcategory || prod.category}</span>
          </div>
          <h4 class="product-title-h4" onclick="window.switchView('pdp', {productId:'${prod.id}'})">${prod.name}</h4>
          <div class="product-rating-row">
            ${hasVerifiedRating
              ? `<span class="product-rating-stars">★ ${Number(prod.rating).toFixed(1)}</span><span class="product-rating-count">(${Number(prod.reviewsCount).toLocaleString()})</span>`
              : `<span class="product-rating-unrated">New • No reviews yet</span>`}
          </div>
          <div class="product-price-row">
            <div class="product-price-block">
              <span class="current-price">$${Number(prod.price).toFixed(2)}</span>
              ${prod.originalPrice && Number(prod.originalPrice) > Number(prod.price) ? `<span class="original-price">$${Number(prod.originalPrice).toFixed(2)}</span>` : ''}
              ${discountPct > 0 ? `<span class="product-discount-inline">${discountPct}% OFF</span>` : ''}
            </div>
            <button type="button" class="btn btn-primary btn-sm product-add-btn" ${outOfStock ? 'disabled' : ''} onclick="window.addToCart('${prod.id}')">${outOfStock ? 'Sold Out' : 'Add to Bag'}</button>
          </div>
        </div>
      </article>
    `;
  }

  // ==========================================================================
  // 7. PRODUCT DETAIL PAGES (PDP) - MODAL & VIEW (Milestone 2 Requirement 3)
  // ==========================================================================
  function generatePdpLayoutHtml(prod, isModal = false) {
    const isWishlisted = state.wishlist.includes(prod.id);
    const relatedProducts = GLOWORA_DATA.products.filter(p => p.id !== prod.id && (p.brandId === prod.brandId || p.category === prod.category)).slice(0, 3);
    const galleryImages = prod.gallery && prod.gallery.length > 0 ? prod.gallery : [prod.image];

    return `
      <div class="pdp-layout-grid">
        <!-- Left: Image Gallery with Interactive Thumbnails -->
        <div>
          <div class="pdp-gallery-main${getProductImageFrameInfo(galleryImages[0]).boxClass}" id="pdpMainImageContainer">
            <img src="${galleryImages[0]}" alt="${prod.name}" id="pdpActiveImage">
          </div>
          <div class="pdp-thumbnail-row">
            ${galleryImages.map((img, idx) => `
              <img src="${img}" alt="${prod.name} view ${idx+1}" class="pdp-thumb ${idx === 0 ? 'active' : ''}" onclick="window.switchPdpImage('${img}', this)">
            `).join('')}
          </div>
          <div style="background:var(--color-cream);padding:1.2rem;border-radius:var(--radius-md);border:1px solid var(--color-warm-beige);margin-top:1.5rem;">
            <span class="eyebrow" style="margin-bottom:0.4rem;">Dear Skin Authenticity Guarantee</span>
            <p style="font-size:0.86rem;margin:0;line-height:1.6;color:var(--color-muted-brown);">
              100% Guaranteed Authentic Formulation direct from authorized laboratories. Verifiable batch codes and climate-controlled storage.
            </p>
          </div>
        </div>

        <!-- Right: Formulation Details & Controls -->
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem;flex-wrap:wrap;gap:0.5rem;">
            <a href="#" style="font-weight:800;font-size:0.88rem;text-transform:uppercase;color:var(--color-muted-rose);letter-spacing:0.1em;text-decoration:none;" onclick="event.preventDefault(); ${isModal ? 'window.closePdpModal();' : ''} window.switchView('brands', {brand:'${prod.brandId}'});">${prod.brandName} Official Storefront →</a>
            <span class="badge badge-peach">${prod.rating && Number(prod.rating) > 0 && Number(prod.reviewsCount || 0) > 0 ? `★ ${Number(prod.rating).toFixed(1)} (${Number(prod.reviewsCount).toLocaleString()} Verified Reviews)` : 'New Arrival • No reviews yet'}</span>
          </div>

          <h1 style="font-size:clamp(1.9rem, 3.2vw, 2.6rem);line-height:1.2;margin:0 0 0.6rem;">${prod.name}</h1>
          <p style="font-size:1.05rem;color:var(--color-muted-brown);line-height:1.6;margin-bottom:1.4rem;">${prod.subtitle}</p>

          <!-- Price, Discount & Stock Status -->
          <div style="display:flex;align-items:baseline;gap:0.8rem;margin-bottom:0.8rem;flex-wrap:wrap;">
            <span style="font-size:2rem;font-weight:800;color:var(--color-deep-brown);">$${Number(prod.price).toFixed(2)} USD</span>
            ${prod.originalPrice ? `<span style="font-size:1.2rem;text-decoration:line-through;color:#9C8983;">$${Number(prod.originalPrice).toFixed(2)}</span>` : ''}
            ${prod.discount ? `<span class="badge badge-rose">${prod.discount}</span>` : ''}
          </div>
          <div style="margin-bottom:1.4rem;font-size:0.85rem;font-weight:700;">
            ${(prod.stock !== undefined && prod.stock <= 0) || prod.status === 'out_of_stock'
              ? '<span style="color:var(--status-conflict-ink);">● Out of Stock</span>'
              : prod.stock !== undefined && prod.stock <= 8
              ? `<span style="color:var(--status-caution-ink);">● Low Stock — Only ${prod.stock} left</span>`
              : `<span style="color:var(--status-synergy-ink);">● In Stock${prod.stock !== undefined ? ` (${prod.stock} ready to ship)` : ''}</span>`}
          </div>

          <!-- Product Sizes / Shade Selector -->
          ${prod.sizes && prod.sizes.length > 0 ? `
            <div style="margin-bottom:1.5rem;">
              <span class="eyebrow" style="margin-bottom:0.5rem;">${(prod.shades && prod.shades.length > 0) || prod.category === 'Makeup' ? 'Available Shade / Variant' : 'Available Volume'}</span>
              <div style="display:flex;gap:0.6rem;flex-wrap:wrap;" id="pdpSizeButtons">
                ${prod.sizes.map((s, idx) => `
                  <button type="button" class="pdp-size-btn ${idx === 0 ? 'active' : ''}" onclick="window.selectPdpSize('${s.replace(/'/g, "\\'")}', this)">${s}</button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Quantity Selector & Action Buttons -->
          <div style="display:flex;gap:1rem;margin-bottom:2rem;align-items:center;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-pill);background:var(--color-white);overflow:hidden;">
              <button type="button" class="qty-stepper-btn" onclick="window.stepPdpQty(-1)">-</button>
              <span id="pdpSelectedQty" style="font-weight:700;font-size:1rem;min-width:36px;text-align:center;">1</span>
              <button type="button" class="qty-stepper-btn" onclick="window.stepPdpQty(1)">+</button>
            </div>
            <button class="btn btn-primary" ${(prod.stock !== undefined && prod.stock <= 0) || prod.status === 'out_of_stock' ? 'disabled style="flex:1;min-width:180px;opacity:0.45;"' : 'style="flex:1;min-width:180px;"'} onclick="window.handlePdpAddToCart('${prod.id}')">${(prod.stock !== undefined && prod.stock <= 0) || prod.status === 'out_of_stock' ? 'Out of Stock' : 'Add to Shopping Bag'}</button>
            <button class="btn btn-secondary" ${(prod.stock !== undefined && prod.stock <= 0) || prod.status === 'out_of_stock' ? 'disabled style="opacity:0.45;"' : ''} onclick="window.handlePdpBuyNow('${prod.id}')">Buy Now</button>
            <button class="btn btn-secondary" onclick="window.togglePdpWishlist(this, '${prod.id}')">
              ${isWishlisted ? '❤️ Saved' : '♡ Save'}
            </button>
          </div>

          <!-- Suitable Skin Types & Targets -->
          <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);padding:1.4rem;margin-bottom:1.8rem;box-shadow:var(--shadow-subtle);">
            <div style="margin-bottom:1rem;">
              <span class="eyebrow" style="margin-bottom:0.35rem;">Optimal Skin Types</span>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                ${prod.skinTypes.map(st => `<span class="badge" style="background:var(--color-cream);color:var(--color-deep-brown);border:1px solid var(--color-warm-beige);">${st}</span>`).join('')}
              </div>
            </div>
            <div>
              <span class="eyebrow" style="margin-bottom:0.35rem;">Primary Skin Targets</span>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                ${prod.concerns.map(c => `<span class="badge badge-peach">${c}</span>`).join('')}
              </div>
            </div>
          </div>

          <!-- Product Description & Key Benefits -->
          <div style="margin-bottom:1.8rem;">
            <h3 style="font-size:1.3rem;margin-bottom:0.6rem;">Product Description</h3>
            <p style="font-size:0.95rem;line-height:1.7;color:var(--color-muted-brown);margin-bottom:1.2rem;">${prod.description}</p>
            <span class="eyebrow" style="margin-bottom:0.5rem;">Key Clinical Benefits</span>
            <ul style="padding-left:1.2rem;margin:0;font-size:0.92rem;line-height:1.8;color:var(--color-muted-brown);">
              ${(prod.benefits || [
                'Strengthens and repairs compromised skin barrier mantle',
                'Hydrates deeply without occlusive heaviness or greasy feel',
                'Non-comedogenic and dermatologist tested on sensitive skin'
              ]).map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>

          <!-- Ingredients Tab / Section -->
          <div style="margin-bottom:1.8rem;background:var(--color-cream);padding:1.4rem;border-radius:var(--radius-md);border:1px solid var(--color-warm-beige);">
            <h3 style="font-size:1.25rem;margin-bottom:0.6rem;">Clinical Actives & Ingredients</h3>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:1rem;">
              ${prod.actives.map(a => `<span class="badge badge-rose">${a}</span>`).join('')}
            </div>
            <div style="font-size:0.82rem;line-height:1.6;color:var(--color-muted-brown);word-break:break-word;">
              <strong>Full INCI Formulation:</strong> ${(prod.fullIngredients || ['Aqua', 'Glycerin', 'Niacinamide', 'Sodium Hyaluronate', 'Panthenol', 'Ceramide NP', 'Allantoin']).join(', ')}.
            </div>
          </div>

          <!-- How to Use -->
          <div style="margin-bottom:2rem;">
            <h3 style="font-size:1.25rem;margin-bottom:0.6rem;">How to Use</h3>
            <p style="font-size:0.92rem;line-height:1.7;color:var(--color-muted-brown);">${prod.howToUse || 'Apply after cleansing and toning. Gently smooth across face and neck morning and evening.'}</p>
          </div>
        </div>
      </div>

      ${!isModal ? `
        <!-- Live Verified Customer Reviews & Review Submission -->
        <div id="pdpReviewsSection" style="margin-top:3.5rem;padding-top:2.5rem;border-top:1px solid var(--color-warm-beige);">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem;">
            <div>
              <span class="eyebrow">Customer Reviews & Ratings</span>
              <h2 style="font-size:2rem;margin:0;">Reviews for ${prod.name}</h2>
            </div>
            <span class="badge badge-peach" style="font-size:0.9rem;">${prod.rating && Number(prod.rating) > 0 && Number(prod.reviewsCount || 0) > 0 ? `★ ${Number(prod.rating).toFixed(1)} Average • ${Number(prod.reviewsCount).toLocaleString()} Reviews` : 'New Arrival • 0 Verified Reviews'}</span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:2rem;align-items:start;">
            <div id="pdpReviewsList" style="display:flex;flex-direction:column;gap:1rem;">
              <div style="padding:1.2rem;color:var(--color-muted-brown);background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);">Loading verified reviews...</div>
            </div>

            <div class="card-elevated" style="padding:1.6rem;">
              <h3 style="font-size:1.25rem;margin:0 0 0.8rem;">Write a Product Review</h3>
              ${state.authUser ? `
                <form onsubmit="event.preventDefault(); window.submitProductReview('${prod.id}');" style="display:flex;flex-direction:column;gap:0.85rem;">
                  <div>
                    <label for="revRating" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;display:block;margin-bottom:0.25rem;">Star Rating *</label>
                    <select id="revRating" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);background:var(--color-white);">
                      <option value="5">★★★★★ (5 — Excellent)</option>
                      <option value="4">★★★★☆ (4 — Very Good)</option>
                      <option value="3">★★★☆☆ (3 — Good)</option>
                      <option value="2">★★☆☆☆ (2 — Fair)</option>
                      <option value="1">★☆☆☆☆ (1 — Poor)</option>
                    </select>
                  </div>
                  <div>
                    <label for="revTitle" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;display:block;margin-bottom:0.25rem;">Headline *</label>
                    <input id="revTitle" required placeholder="Summarize your experience" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
                  </div>
                  <div>
                    <label for="revComment" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;display:block;margin-bottom:0.25rem;">Your Review *</label>
                    <textarea id="revComment" rows="3" required placeholder="How did it feel for your skin type?" style="width:100%;padding:0.7rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);"></textarea>
                  </div>
                  <div id="revSubmitError" style="display:none;color:var(--status-conflict-ink);font-size:0.84rem;font-weight:600;"></div>
                  <button type="submit" class="btn btn-primary btn-sm">Submit Review</button>
                </form>
              ` : `
                <p style="font-size:0.9rem;color:var(--color-muted-brown);line-height:1.6;margin:0 0 1rem;">Sign in to your customer account to share your review and star rating.</p>
                <button type="button" class="btn btn-primary btn-sm" onclick="window.openAuthModal('signin')">Sign In to Review</button>
              `}
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Related Products Section -->
      ${relatedProducts.length > 0 ? `
        <div style="margin-top:4rem;padding-top:3rem;border-top:1px solid var(--color-warm-beige);">
          <div style="margin-bottom:2rem;">
            <span class="eyebrow">Complementary Formulations</span>
            <h2 style="font-size:2.2rem;">Related Skincare Products</h2>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:1.5rem;">
            ${relatedProducts.map(rp => `
              <div class="product-marketplace-card">
                <div class="product-img-box" onclick="${isModal ? 'window.closePdpModal();' : ''} window.switchView('pdp', {productId:'${rp.id}'})" style="cursor:pointer;">
                  <img src="${rp.image}" alt="${rp.name}">
                  <button class="product-wishlist-icon" onclick="event.stopPropagation(); window.toggleWishlist('${rp.id}'); this.textContent = this.textContent.trim() === '❤️' ? '♡' : '❤️';">${state.wishlist.includes(rp.id) ? '❤️' : '♡'}</button>
                </div>
                <div class="product-info-box">
                  <div class="product-brand-tag">${rp.brandName}</div>
                  <h4 class="product-title-h4" onclick="${isModal ? 'window.closePdpModal();' : ''} window.switchView('pdp', {productId:'${rp.id}'})" style="cursor:pointer;">${rp.name}</h4>
                  <div class="product-price-row">
                    <span class="current-price">$${rp.price}.00</span>
                    <button class="btn btn-primary btn-sm" onclick="window.addToCart('${rp.id}')">+ Add to Bag</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;
  }

  let pdpQty = 1;
  let pdpSelectedSize = null;

  window.stepPdpQty = function (delta) {
    pdpQty = Math.max(1, pdpQty + delta);
    const qtyEl = document.getElementById('pdpSelectedQty');
    if (qtyEl) qtyEl.textContent = pdpQty;
  };

  window.selectPdpSize = function (size, btn) {
    pdpSelectedSize = size;
    document.querySelectorAll('#pdpSizeButtons .pdp-size-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  };

  window.switchPdpImage = function (src, thumb) {
    const activeImg = document.getElementById('pdpActiveImage');
    if (activeImg) activeImg.src = src;
    document.querySelectorAll('.pdp-thumbnail-row .pdp-thumb').forEach(t => t.classList.remove('active'));
    if (thumb) thumb.classList.add('active');
  };

  window.handlePdpAddToCart = function (productId) {
    window.addToCart(productId, pdpQty, pdpSelectedSize);
  };

  window.handlePdpBuyNow = function (productId) {
    window.addToCart(productId, pdpQty, pdpSelectedSize);
    window.closePdpModal();
    window.switchView('cart-view');
  };

  window.openPdpModal = function (productId) {
    const prod = GLOWORA_DATA.products.find(p => p.id === productId);
    if (!prod || !pdpModalBackdrop) return;
    pdpQty = 1;
    pdpSelectedSize = (prod.sizes && prod.sizes[0]) || null;
    const body = document.getElementById('pdpModalContentBody');
    if (body) {
      body.innerHTML = generatePdpLayoutHtml(prod, true);
    }
    pdpModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closePdpModal = function () {
    if (pdpModalBackdrop) pdpModalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (pdpModalCloseBtn) pdpModalCloseBtn.addEventListener('click', window.closePdpModal);
  if (pdpModalBackdrop) {
    pdpModalBackdrop.addEventListener('click', function (e) {
      if (e.target === pdpModalBackdrop) window.closePdpModal();
    });
  }

  window.submitProductReview = async function (productId) {
    const rating = Number(document.getElementById('revRating')?.value || 5);
    const title = (document.getElementById('revTitle')?.value || '').trim();
    const comment = (document.getElementById('revComment')?.value || '').trim();
    const errEl = document.getElementById('revSubmitError');
    if (errEl) errEl.style.display = 'none';

    try {
      await window.GloworaAPI.commerce.createReview(productId, { rating, title, comment });
      window.showToast('Review submitted! Thank you for sharing.', '⭐');
      await window.refreshCatalogFromBackend();
      renderPdpView(productId);
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message;
        errEl.style.display = 'block';
      }
      window.showToast(err.message, '⚠️');
    }
  };

  async function loadPdpReviewsFromBackend(productId) {
    const listEl = document.getElementById('pdpReviewsList');
    if (!listEl || !window.GloworaAPI) return;
    try {
      const res = await window.GloworaAPI.commerce.getReviews(productId);
      const reviews = res.reviews || [];
      if (reviews.length === 0) {
        listEl.innerHTML = `<div style="padding:1.4rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);color:var(--color-muted-brown);">No customer reviews yet. Be the first to review this formulation!</div>`;
        return;
      }
      listEl.innerHTML = reviews.map(r => `
        <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);padding:1.25rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;gap:0.5rem;">
            <strong style="color:var(--color-deep-brown);">${r.authorName}</strong>
            <span style="color:#B88728;font-weight:700;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
          </div>
          <div style="font-weight:700;font-size:0.95rem;margin-bottom:0.25rem;">"${r.title}"</div>
          <p style="margin:0 0 0.5rem;font-size:0.88rem;color:var(--color-muted-brown);line-height:1.5;">${r.comment}</p>
          <div style="display:flex;gap:0.5rem;align-items:center;font-size:0.75rem;color:var(--color-muted-brown);">
            ${r.verifiedPurchase ? '<span class="badge badge-peach" style="font-size:0.7rem;">✓ Verified Purchase</span>' : ''}
            <span>${String(r.createdAt || '').slice(0, 10)}</span>
          </div>
        </div>
      `).join('');
    } catch (_) {
      listEl.innerHTML = '';
    }
  }

  function renderPdpView(productId) {
    state.activePdpId = productId;
    const prod = GLOWORA_DATA.products.find(p => p.id === productId) || GLOWORA_DATA.products[0];
    const container = document.getElementById('pdpPageContent');
    if (!container || !prod) return;
    pdpQty = 1;
    pdpSelectedSize = (prod.sizes && prod.sizes[0]) || null;
    container.innerHTML = `
      <div style="margin-bottom:1.5rem;">
        <nav class="breadcrumb-trail" style="display:flex;gap:0.5rem;font-size:0.85rem;color:var(--color-muted-rose);font-weight:700;text-transform:uppercase;letter-spacing:0.08em;flex-wrap:wrap;">
          <a href="#" onclick="event.preventDefault(); window.switchView('storefront');" style="color:inherit;text-decoration:none;">Home</a>
          <span>›</span>
          <a href="#" onclick="event.preventDefault(); window.switchView('shop', {reset:true});" style="color:inherit;text-decoration:none;">Formulary</a>
          <span>›</span>
          <a href="#" onclick="event.preventDefault(); window.switchView('shop', {category:'${prod.category}', reset:true});" style="color:inherit;text-decoration:none;">${prod.category}</a>
          <span>›</span>
          <span style="color:var(--color-deep-brown);">${prod.name}</span>
        </nav>
      </div>
      ${generatePdpLayoutHtml(prod, false)}
    `;
    loadPdpReviewsFromBackend(prod.id);
  }

  // ==========================================================================
  // 8. UNIFIED COLLECTIONS, MEGA MENU & CATEGORY FILTERING ENGINE
  // ==========================================================================
  const SKIN_COLLECTION_CATEGORIES = ['face wash & cleansers', 'face cleansers', 'serums & essences', 'moisturizers', 'sunscreen', 'sunscreens', 'sunscreens (spf)', 'toners', 'toners & mists', 'face masks', 'exfoliators', 'eye care', 'acne care', 'lip care'];
  const NATURAL_BRAND_IDS = new Set([
    'brand-forest-essentials', 'brand-kama-ayurveda', 'brand-plum', 'brand-juicy-chemistry',
    'brand-mamaearth', 'brand-biotique', 'brand-khadi-natural', 'brand-soulflower',
    'brand-vilvah', 'brand-caudalie', 'brand-burts-bees'
  ]);

  function getCollectionCategoryCatalog() {
    return GLOWORA_DATA.collectionCatalogCategories || [];
  }

  function resetCollectionsFiltersState(categorySlug = 'all') {
    state.collectionsFilter = {
      category: categorySlug || 'all',
      subcategory: 'all',
      brand: 'all',
      priceRange: 'all',
      productType: 'all',
      skinType: 'all',
      concern: 'all',
      minRating: 'all',
      discountTier: 'all',
      search: '',
      sort: 'recommended',
      page: 1,
      pageSize: categorySlug && categorySlug !== 'all' ? 30 : 16,
      mobileDrawerOpen: false
    };
  }

  function syncCollectionsUrl(replace = false) {
    if (state.activeView !== 'collections') return;
    const cf = state.collectionsFilter;
    const params = new URLSearchParams();
    if (cf.category && cf.category !== 'all') params.set('category', cf.category);
    if (cf.subcategory && cf.subcategory !== 'all') params.set('sub', cf.subcategory);
    if (cf.brand && cf.brand !== 'all') params.set('brand', cf.brand);
    if (cf.priceRange && cf.priceRange !== 'all') params.set('price', cf.priceRange);
    if (cf.productType && cf.productType !== 'all') params.set('type', cf.productType);
    if (cf.skinType && cf.skinType !== 'all') params.set('skin', cf.skinType);
    if (cf.concern && cf.concern !== 'all') params.set('concern', cf.concern);
    if (cf.minRating && cf.minRating !== 'all') params.set('rating', cf.minRating);
    if (cf.discountTier && cf.discountTier !== 'all') params.set('discount', cf.discountTier);
    if (cf.search) params.set('q', cf.search);
    if (cf.sort && cf.sort !== 'recommended') params.set('sort', cf.sort);
    const queryStr = params.toString();
    const targetUrl = (cf.category === 'makeup' && queryStr === 'category=makeup')
      ? '/makeup'
      : (queryStr ? `/collections?${queryStr}` : '/collections');
    if ((window.location.pathname + window.location.search) === targetUrl && !replace) return;
    try {
      const method = replace ? 'replaceState' : 'pushState';
      window.history[method]({ view: 'collections', collectionsFilter: { ...cf } }, '', targetUrl);
    } catch (_) {}
  }

  function applyCollectionsFromUrl() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    if (path === '/collections' || catParam) {
      resetCollectionsFiltersState(catParam || 'all');
      const cf = state.collectionsFilter;
      if (params.get('sub')) cf.subcategory = params.get('sub');
      if (params.get('brand')) cf.brand = params.get('brand');
      if (params.get('price')) cf.priceRange = params.get('price');
      if (params.get('type')) cf.productType = params.get('type');
      if (params.get('skin')) cf.skinType = params.get('skin');
      if (params.get('concern')) cf.concern = params.get('concern');
      if (params.get('rating')) cf.minRating = params.get('rating');
      if (params.get('discount')) cf.discountTier = params.get('discount');
      if (params.get('q')) cf.search = params.get('q');
      if (params.get('sort')) cf.sort = params.get('sort');
      switchView('collections', { skipUrlSync: true });
      return true;
    }
    return false;
  }

  function normalizeProdCategoryLower(prod) {
    const c = String(prod.category || '').toLowerCase();
    return c === 'sunscreens (spf)' ? 'sunscreens' : c;
  }

  function isNaturalOrganicProduct(prod) {
    return (
      Boolean(prod.naturalOrganic) ||
      (prod.collection || prod.collections || []).includes('natural-organic') ||
      normalizeProdCategoryLower(prod) === 'natural & organic' ||
      NATURAL_BRAND_IDS.has(prod.brandId)
    );
  }

  function productMatchesCollectionCategory(prod, slug) {
    if (!slug || slug === 'all') return true;
    const cat = normalizeProdCategoryLower(prod);
    if (slug === 'makeup') return cat === 'makeup';
    if (slug === 'skin') return isSkincareOnlyProduct(prod);
    if (slug === 'fragrance') return cat === 'fragrance' || (cat === 'bodycare' && /mist/i.test(String(prod.subcategory || '')));
    if (slug === 'body-bath') return cat === 'bodycare' || cat === 'body & bath';
    if (slug === 'hair') return cat === 'haircare' || cat === 'hair';
    if (slug === 'mens-grooming') return cat === "men's grooming";
    if (slug === 'nails') return cat === 'nails';
    if (slug === 'tools-accessories') return cat === 'tools & accessories';
    if (slug === 'gift-sets') return cat === 'gift sets';
    if (slug === 'lip-care') return cat === 'lip care';
    if (slug === 'eye-care') return cat === 'eye care';
    if (slug === 'natural-organic') return isNaturalOrganicProduct(prod);
    return true;
  }

  function inferProductTypeLabel(prod) {
    if (prod.productType) return prod.productType;
    const c = normalizeProdCategoryLower(prod);
    if (c === 'face cleansers') return 'Cleanser';
    if (c === 'serums & essences') return 'Serum & Essence';
    if (c === 'moisturizers') return 'Moisturizer';
    if (c === 'sunscreens') return 'Sunscreen';
    if (c === 'toners & mists') return 'Toner & Mist';
    if (c === 'face masks') return 'Mask';
    if (c === 'lip care') return 'Lip Treatment';
    if (c === 'eye care') return 'Eye Treatment';
    if (c === 'haircare') return 'Hair Treatment';
    if (c === 'bodycare') return 'Body Care';
    if (c === 'makeup') return 'Color Cosmetic';
    if (c === 'natural & organic') return 'Botanical Care';
    return prod.category || 'Beauty';
  }

  function productMatchesSubcategory(prod, sub) {
    if (!sub || sub === 'all') return true;
    const target = sub.toLowerCase();
    const explicit = String(prod.subcategory || '').toLowerCase();
    const cat = normalizeProdCategoryLower(prod);
    if (SKINCARE_CATEGORY_LIST.some(c => c.toLowerCase() === target)) {
      return productMatchesSkincareCategory(prod, sub);
    }
    if (cat === 'makeup' && explicit) return explicit === target;
    if (explicit === target) return true;

    const hay = `${prod.name} ${prod.subtitle} ${prod.category} ${prod.productType || ''}`.toLowerCase();

    if (target === 'sunscreens') return isSkincareOnlyProduct(prod) && cat === 'sunscreens';
    if (target === 'toners & mists') {
      if (explicit && explicit !== 'toners' && explicit !== 'toners & mists') return false;
      return isSkincareOnlyProduct(prod) && (cat === 'toners & mists' || cat === 'toners');
    }
    if (target === 'face oils') return explicit === 'face oils' || (isSkincareOnlyProduct(prod) && /\boil\b/.test(hay));
    if (cat === target) return true;

    const matchers = {
      'face makeup': () => cat === 'makeup' && /foundation|cushion|concealer|compact|liquid blush/.test(hay),
      'foundation': () => cat === 'makeup' && /foundation|cushion/.test(hay),
      'eye makeup': () => cat === 'makeup' && /palette|mascara|kajal|liner|brow|eye/.test(hay),
      'makeup palettes': () => cat === 'makeup' && /palette|shadow/.test(hay),
      'lip makeup': () => cat === 'makeup' && /lip|gloss/.test(hay),
      'highlighter, blush & contour': () => cat === 'makeup' && /light wand|highlighter|matte blush|bronzer|contour/.test(hay),
      'palettes & setting products': () => cat === 'makeup' && /setting powder|setting spray|primer|reloaded/.test(hay),
      'nail makeup': () => cat === 'nails',
      'blush': () => cat === 'makeup' && /blush/.test(hay),
      // Fragrance
      'perfumes': () => cat === 'fragrance',
      "women's perfumes": () => cat === 'fragrance' && (/chanel|libre|good girl|bright crystal|burberry|her eau/i.test(hay)),
      "men's perfumes": () => (cat === 'fragrance' || cat === "men's grooming") && /sauvage|acqua di gi|godfather/i.test(hay),
      'unisex fragrances': () => cat === 'fragrance' && /ck one/i.test(hay),
      'eau de parfum': () => cat === 'fragrance' && /eau de parfum/.test(hay),
      'eau de toilette': () => cat === 'fragrance' && /eau de toilette/.test(hay),
      'body mists': () => /mist/.test(hay) && (cat === 'bodycare' || cat === 'fragrance'),
      // Body & Bath
      'body wash': () => cat === 'bodycare' && /wash|cleanser/.test(hay),
      'body scrub': () => cat === 'bodycare' && /scrub/.test(hay),
      'body scrubs': () => cat === 'bodycare' && /scrub/.test(hay),
      'body lotion': () => cat === 'bodycare' && /lotion|milk|creme|crème/.test(hay),
      'body lotions': () => cat === 'bodycare' && /lotion|milk|creme|crème/.test(hay),
      'body butters': () => cat === 'bodycare' && /butter/.test(hay),
      'hand care': () => cat === 'bodycare' && /hand|cocoa butter formula/.test(hay),
      // Hair Care
      'shampoo': () => cat === 'haircare' && /shampoo/.test(hay),
      'shampoos': () => cat === 'haircare' && /shampoo/.test(hay),
      'conditioner': () => cat === 'haircare' && /conditioner/.test(hay),
      'conditioners': () => cat === 'haircare' && /conditioner/.test(hay),
      'hair masks': () => cat === 'haircare' && /mask/.test(hay),
      'hair oils': () => cat === 'haircare' && /\boil\b/.test(hay),
      'hair serums': () => cat === 'haircare' && /serum|elixir/.test(hay),
      'hair treatments': () => cat === 'haircare' && /perfector|bond|treatment/.test(hay),
      // Men's Grooming
      'face wash': () => cat === "men's grooming" && /face wash|purifying wash/.test(hay),
      'beard care': () => cat === "men's grooming" && /beard/.test(hay),
      'shaving essentials': () => cat === "men's grooming" && /razor|shav/.test(hay),
      "men's skincare": () => cat === "men's grooming" && (/moistur|wash|balm/.test(hay)),
      'hair care': () => cat === "men's grooming" && /shampoo|hair/.test(hay),
      "men's haircare": () => cat === "men's grooming" && /shampoo|hair/.test(hay),
      "men's fragrance": () => cat === "men's grooming" && /parfum|perfume|fragrance/.test(hay),
      "men's fragrances": () => cat === "men's grooming" && /parfum|perfume|fragrance/.test(hay),
      // Nails
      'nail polish': () => cat === 'nails' && (/lacquer|enamel|polish/.test(hay)),
      'nail polishes': () => cat === 'nails' && (/lacquer|enamel/.test(hay)),
      'gel nail colors': () => cat === 'nails' && (/gel/.test(hay)),
      'nail treatments': () => cat === 'nails' && /strengthener|envy/.test(hay),
      'nail care': () => cat === 'nails' && (/cuticle|strengthener|elixir/.test(hay)),
      // Tools & Accessories
      'facial tools': () => cat === 'tools & accessories' && /gua sha|facial|remover/.test(hay),
      'makeup brushes': () => cat === 'tools & accessories' && /brush set/.test(hay),
      'beauty sponges': () => cat === 'tools & accessories' && /sponge/.test(hay),
      'hair styling tools': () => cat === 'tools & accessories' && /styler|straightener/.test(hay),
      'cleansing devices': () => cat === 'tools & accessories' && /luna|cleansing/.test(hay),
      'beauty accessories': () => cat === 'tools & accessories' && /tweezer|detangling|hairbrush/.test(hay),
      // Gift Sets
      'skincare sets': () => cat === 'gift sets' && /skincare|lip|hydra|hydration/.test(hay),
      'skincare gift sets': () => cat === 'gift sets' && /skincare|lip|moisture surge/.test(hay),
      'makeup sets': () => cat === 'gift sets' && /blush|makeup/.test(hay),
      'makeup gift sets': () => cat === 'gift sets' && /blush|makeup/.test(hay),
      'fragrance gift sets': () => cat === 'gift sets' && /fragrance|gingham/.test(hay),
      'body care sets': () => cat === 'gift sets' && /body|nivea|shea/.test(hay),
      'luxury gift boxes': () => cat === 'gift sets' && /ritual|ayurvedic|sanctuary|luxury/.test(hay),
      'miniature collections': () => cat === 'gift sets' && /jet set|mini/.test(hay),
      'beauty hampers': () => cat === 'gift sets',
      // Lip Care
      'lip masks': () => cat === 'lip care' && /mask|butter/.test(hay),
      'overnight lip care': () => cat === 'lip care' && /sleeping|sleep|overnight/.test(hay),
      'tinted lip balms': () => cat === 'lip care' && /gloss boss|tint/.test(hay),
      'spf lip care': () => cat === 'lip care' && /spf/.test(hay),
      'lip balms': () => cat === 'lip care' && /balm|therapy/.test(hay),
      'lip treatments': () => cat === 'lip care',
      // Eye Care
      'eye serums': () => cat === 'eye care' && /serum/.test(hay),
      'eye creams': () => cat === 'eye care' && /cream|treatment/.test(hay),
      'under-eye treatments': () => cat === 'eye care' && /peptide|vitamin k|under-eye|treatment/.test(hay),
      'dark circle care': () => cat === 'eye care' && /caffeine|dark circle|vitamin k/.test(hay),
      'puffiness treatments': () => cat === 'eye care' && /all about eyes|caffeine|puff/.test(hay),
      // Natural & Organic
      'natural skincare': () => isNaturalOrganicProduct(prod) && (SKIN_COLLECTION_CATEGORIES.includes(cat) || /cleanser|face wash/.test(hay)),
      'organic face care': () => isNaturalOrganicProduct(prod) && (cat === 'natural & organic' || SKIN_COLLECTION_CATEGORIES.includes(cat) || cat === 'lip care') && /rose|nectar|balm|milk|serum/.test(hay),
      'herbal hair care': () => isNaturalOrganicProduct(prod) && (/hair|shampoo|rosemary/.test(hay)),
      'natural body care': () => isNaturalOrganicProduct(prod) && cat === 'bodycare',
      'essential oils': () => isNaturalOrganicProduct(prod) && /essential oil|rosehip|carrier oil/.test(hay),
      'organic beauty': () => isNaturalOrganicProduct(prod),
      'plant-based haircare': () => isNaturalOrganicProduct(prod) && (/hair|shampoo|rosemary/.test(hay))
    };

    if (matchers[target]) return matchers[target]();
    return false;
  }

  function syncCollectionMenuHighlights() {
    const activeCat = state.activeView === 'collections' ? (state.collectionsFilter.category || 'all') : null;
    document.querySelectorAll('.mega-cat-btn[data-collection-cat], .mobile-sub-cat-link[data-collection-cat]').forEach(el => {
      el.classList.toggle('active', Boolean(activeCat && el.dataset.collectionCat === activeCat));
    });
    const allLink = document.querySelector('.mega-menu-all-link');
    if (allLink) {
      allLink.classList.toggle('active', activeCat === 'all');
    }
  }

  window.navigateToCollection = function (categorySlug = 'all', subcategory = 'all') {
    closeCollectionsMegaMenu();
    resetCollectionsFiltersState(categorySlug || 'all');
    if (subcategory && subcategory !== 'all') {
      state.collectionsFilter.subcategory = subcategory;
    }
    switchView('collections', { category: categorySlug || 'all', subcategory: subcategory || 'all' });
  };

  window.setCollectionFilter = function (filterType, value) {
    const cf = state.collectionsFilter;
    if (filterType === 'category') {
      cf.category = value || 'all';
      cf.subcategory = 'all';
      cf.productType = 'all';
    } else if (filterType === 'subcategory') cf.subcategory = value || 'all';
    else if (filterType === 'brand') cf.brand = value || 'all';
    else if (filterType === 'priceRange') cf.priceRange = value || 'all';
    else if (filterType === 'productType') cf.productType = value || 'all';
    else if (filterType === 'skinType') cf.skinType = value || 'all';
    else if (filterType === 'concern') cf.concern = value || 'all';
    else if (filterType === 'minRating') cf.minRating = value || 'all';
    else if (filterType === 'discountTier') cf.discountTier = value || 'all';
    else if (filterType === 'search') cf.search = String(value || '').trim();
    else if (filterType === 'sort') cf.sort = value || 'recommended';
    cf.page = 1;
    cf.pageSize = cf.category && cf.category !== 'all' ? 30 : 16;
    syncCollectionsUrl(false);
    syncCollectionMenuHighlights();
    renderCollectionsView();
  };

  window.setCollectionsPage = function (pageNum) {
    state.collectionsFilter.page = Math.max(1, Number(pageNum) || 1);
    renderCollectionsView();
    const grid = document.getElementById('collectionsProductsGrid');
    if (grid && grid.scrollIntoView) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.loadMoreCollectionsProducts = function () {
    const cf = state.collectionsFilter;
    cf.pageSize = (cf.pageSize || 12) + 8;
    renderCollectionsView();
  };

  window.toggleCollectionsFilterDrawer = function (forceOpen) {
    const cf = state.collectionsFilter;
    cf.mobileDrawerOpen = typeof forceOpen === 'boolean' ? forceOpen : !cf.mobileDrawerOpen;
    const drawer = document.getElementById('collectionsFilterDrawer');
    const backdrop = document.getElementById('collectionsFilterBackdrop');
    if (drawer) drawer.classList.toggle('is-open', cf.mobileDrawerOpen);
    if (backdrop) backdrop.classList.toggle('is-open', cf.mobileDrawerOpen);
    document.body.style.overflow = cf.mobileDrawerOpen ? 'hidden' : '';
  };

  window.clearAllCollectionFilters = function (keepCategory = false) {
    const preservedCategory = keepCategory ? state.collectionsFilter.category : 'all';
    resetCollectionsFiltersState(preservedCategory);
    document.body.style.overflow = '';
    syncCollectionsUrl(false);
    syncCollectionMenuHighlights();
    renderCollectionsView();
  };

  window.scrollToCollectionsCatalog = function () {
    const target =
      document.getElementById('collectionsCatalogAnchor') ||
      document.querySelector('.collections-filter-card') ||
      document.getElementById('collectionsProductsGrid');
    if (!target) return;
    const headerHeight = 88;
    const y = target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  let collectionsMegaCloseTimer = null;

  function openCollectionsMegaMenu() {
    clearTimeout(collectionsMegaCloseTimer);
    if (typeof window.closeBrandsMegaMenu === 'function') window.closeBrandsMegaMenu(0);
    const menu = document.getElementById('collectionsMegaMenu');
    const trigger = document.getElementById('navCollectionsTrigger');
    if (!menu) return;
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
  }

  function closeCollectionsMegaMenu(delayMs = 0) {
    clearTimeout(collectionsMegaCloseTimer);
    const performClose = () => {
      const menu = document.getElementById('collectionsMegaMenu');
      const trigger = document.getElementById('navCollectionsTrigger');
      if (menu) {
        menu.classList.remove('open');
        menu.setAttribute('aria-hidden', 'true');
      }
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    };
    if (delayMs > 0) {
      collectionsMegaCloseTimer = setTimeout(performClose, delayMs);
    } else {
      performClose();
    }
  }

  function initCollectionsMegaMenu() {
    const wrapper = document.getElementById('navCollectionsWrapper');
    const trigger = document.getElementById('navCollectionsTrigger');
    const menu = document.getElementById('collectionsMegaMenu');
    const moreToggle = document.getElementById('megaMenuMoreToggle');
    const moreList = document.getElementById('megaMenuMoreList');
    const mobToggle = document.getElementById('mobileCollectionsToggle');
    const mobList = document.getElementById('mobileCollectionsList');
    const mobMoreToggle = document.getElementById('mobileMoreToggle');
    const mobMoreList = document.getElementById('mobileMoreList');

    if (wrapper && menu) {
      wrapper.addEventListener('mouseenter', openCollectionsMegaMenu);
      wrapper.addEventListener('mouseleave', () => closeCollectionsMegaMenu(140));
      menu.addEventListener('mouseenter', openCollectionsMegaMenu);
      menu.addEventListener('mouseleave', () => closeCollectionsMegaMenu(140));
    }

    if (trigger && menu) {
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          openCollectionsMegaMenu();
          const first = menu.querySelector('.mega-cat-btn');
          if (first) first.focus();
        } else if (e.key === 'Escape') {
          closeCollectionsMegaMenu();
          trigger.focus();
        }
      });

      menu.addEventListener('keydown', (e) => {
        const items = Array.from(menu.querySelectorAll('.mega-menu-all-link, .mega-cat-btn, .mega-more-trigger'));
        const idx = items.indexOf(document.activeElement);
        if (e.key === 'Escape') {
          e.preventDefault();
          closeCollectionsMegaMenu();
          trigger.focus();
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          if (items.length) items[(idx + 1) % items.length].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          if (items.length) items[(idx - 1 + items.length) % items.length].focus();
        }
      });
    }

    if (moreToggle && moreList) {
      moreToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = moreList.classList.toggle('open');
        moreToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    if (mobToggle && mobList) {
      mobToggle.addEventListener('click', () => {
        const isHidden = mobList.style.display === 'none' || !mobList.style.display;
        mobList.style.display = isHidden ? 'flex' : 'none';
        mobToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      });
    }

    if (mobMoreToggle && mobMoreList) {
      mobMoreToggle.addEventListener('click', () => {
        const isHidden = mobMoreList.style.display === 'none' || !mobMoreList.style.display;
        mobMoreList.style.display = isHidden ? 'flex' : 'none';
        mobMoreToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      });
    }

    document.addEventListener('click', (e) => {
      if (menu && menu.classList.contains('open')) {
        if (!menu.contains(e.target) && (!wrapper || !wrapper.contains(e.target))) {
          closeCollectionsMegaMenu();
        }
      }
    });

    window.addEventListener('popstate', () => {
      applyRouteFromUrl(true);
    });
  }

  let brandsMegaCloseTimer = null;
  let brandsMegaOpenedByHoverAt = 0;

  window.openBrandsMegaMenu = function () {
    clearTimeout(brandsMegaCloseTimer);
    closeCollectionsMegaMenu(0);
    const menu = document.getElementById('brandsMegaMenu');
    const trigger = document.getElementById('navBrandsTrigger');
    if (!menu) return;
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
  };

  window.closeBrandsMegaMenu = function (delayMs = 0) {
    clearTimeout(brandsMegaCloseTimer);
    const performClose = () => {
      const menu = document.getElementById('brandsMegaMenu');
      const trigger = document.getElementById('navBrandsTrigger');
      if (menu) {
        menu.classList.remove('open');
        menu.setAttribute('aria-hidden', 'true');
      }
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    };
    if (delayMs > 0) {
      brandsMegaCloseTimer = setTimeout(performClose, delayMs);
    } else {
      performClose();
    }
  };

  window.filterBrandsMegaMenu = function (rawQuery) {
    const q = String(rawQuery || '').trim().toLowerCase();
    const cards = document.querySelectorAll('#brandsMegaLogoGrid .brands-mega-logo-card');
    let visibleCount = 0;
    cards.forEach(card => {
      const name = String(card.dataset.brandName || card.getAttribute('title') || '').toLowerCase();
      const slug = String(card.dataset.brandSlug || '').toLowerCase();
      const show = !q || name.includes(q) || slug.includes(q);
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount++;
    });
    const emptyEl = document.getElementById('brandsMegaEmpty');
    if (emptyEl) {
      emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  };

  window.resetBrandsMegaSearch = function () {
    const input = document.getElementById('brandsMegaSearchInput');
    if (input) {
      input.value = '';
      input.focus();
    }
    window.filterBrandsMegaMenu('');
  };

  window.closeAllBrandsDirectory = function () {
    const modal = document.getElementById('allBrandsDirectoryModal');
    if (modal) modal.remove();
  };

  window.openAllBrandsDirectory = function () {
    window.closeBrandsMegaMenu(0);
    window.closeAllBrandsDirectory();

    const brands = [...(GLOWORA_DATA.brands || [])].sort((a, b) => a.name.localeCompare(b.name));
    const counts = new Map();
    (GLOWORA_DATA.products || []).forEach(p => {
      counts.set(p.brandId, (counts.get(p.brandId) || 0) + 1);
    });

    const backdrop = document.createElement('div');
    backdrop.id = 'allBrandsDirectoryModal';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Complete Dear Skin Brand Directory');
    backdrop.style.cssText = 'position:fixed;inset:0;z-index:1200;background:rgba(36,24,20,0.45);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1.25rem;';
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) window.closeAllBrandsDirectory();
    });

    backdrop.innerHTML = `
      <div style="background:#FFFDFB;border:1px solid #E8D9CA;border-radius:20px;max-width:880px;width:100%;padding:1.75rem;box-shadow:0 24px 56px rgba(56,40,36,0.22);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;margin-bottom:1rem;">
          <div>
            <span class="eyebrow" style="margin-bottom:0.2rem;">Authorized Marketplace Partners</span>
            <h3 style="margin:0;font-family:var(--font-heading,'Cormorant Garamond',serif);font-size:1.75rem;font-weight:500;">All Verified Brands (${brands.length})</h3>
          </div>
          <button type="button" onclick="window.closeAllBrandsDirectory()" aria-label="Close directory"
            style="background:#FAF4EE;border:1px solid #DECBB8;border-radius:50%;width:34px;height:34px;cursor:pointer;font-size:1rem;color:#382824;">✕</button>
        </div>
        <input type="search" id="allBrandsDirectoryFilterInput" class="brands-mega-search-input" placeholder="Search all ${brands.length} brands..." style="margin-bottom:0.5rem;">
        <div class="all-brands-dir-grid" id="allBrandsDirectoryList">
          ${brands.map(b => {
            const slug = slugifyBrandName(b.name);
            const n = counts.get(b.id) || 0;
            return `
              <a href="/brands/${slug}" class="all-brands-dir-link" data-dir-name="${b.name.toLowerCase()}"
                onclick="event.preventDefault(); window.closeAllBrandsDirectory(); window.navigateToBrand('${b.id}');">
                <span>${b.name}</span>
                <span style="font-size:0.72rem;color:#8A716A;">${n}</span>
              </a>
            `;
          }).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const filterInput = document.getElementById('allBrandsDirectoryFilterInput');
    if (filterInput) {
      filterInput.focus();
      filterInput.addEventListener('input', () => {
        const q = filterInput.value.trim().toLowerCase();
        document.querySelectorAll('#allBrandsDirectoryList .all-brands-dir-link').forEach(el => {
          const nm = el.dataset.dirName || '';
          el.style.display = (!q || nm.includes(q)) ? 'flex' : 'none';
        });
      });
    }
  };

  function initBrandsMegaMenu() {
    const wrapper = document.getElementById('navBrandsWrapper');
    const trigger = document.getElementById('navBrandsTrigger');
    const menu = document.getElementById('brandsMegaMenu');
    const searchInput = document.getElementById('brandsMegaSearchInput');

    if (wrapper && menu) {
      wrapper.addEventListener('mouseenter', () => {
        if (!menu.classList.contains('open')) brandsMegaOpenedByHoverAt = Date.now();
        window.openBrandsMegaMenu();
      });
      wrapper.addEventListener('mouseleave', () => window.closeBrandsMegaMenu(150));
      menu.addEventListener('mouseenter', window.openBrandsMegaMenu);
      menu.addEventListener('mouseleave', () => window.closeBrandsMegaMenu(150));
    }

    if (trigger && menu) {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = menu.classList.contains('open');
        const justHovered = Date.now() - brandsMegaOpenedByHoverAt < 350;
        if (!isOpen || justHovered) {
          window.openBrandsMegaMenu();
          if (searchInput) setTimeout(() => searchInput.focus(), 40);
        } else {
          window.closeBrandsMegaMenu(0);
        }
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          window.openBrandsMegaMenu();
          if (searchInput) searchInput.focus();
        } else if (e.key === 'Escape') {
          window.closeBrandsMegaMenu(0);
          trigger.focus();
        }
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        window.filterBrandsMegaMenu(searchInput.value);
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          window.closeBrandsMegaMenu(0);
          if (trigger) trigger.focus();
        } else if (e.key === 'ArrowDown') {
          const firstVisible = Array.from(document.querySelectorAll('#brandsMegaLogoGrid .brands-mega-logo-card'))
            .find(c => c.style.display !== 'none');
          if (firstVisible) {
            e.preventDefault();
            firstVisible.focus();
          }
        }
      });
    }

    if (menu) {
      menu.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          window.closeBrandsMegaMenu(0);
          if (trigger) trigger.focus();
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (menu && menu.classList.contains('open')) {
        if (!menu.contains(e.target) && (!wrapper || !wrapper.contains(e.target))) {
          window.closeBrandsMegaMenu(0);
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.getElementById('allBrandsDirectoryModal')) {
          window.closeAllBrandsDirectory();
          return;
        }
        if (menu && menu.classList.contains('open')) {
          window.closeBrandsMegaMenu(0);
          if (trigger) trigger.focus();
        }
      }
    });
  }

  function renderCollectionsView() {
    const container = document.getElementById('collectionsShowcaseContent');
    if (!container) return;

    const cf = state.collectionsFilter;
    const cats = getCollectionCategoryCatalog();
    const activeCatMeta = cf.category && cf.category !== 'all' ? cats.find(c => c.slug === cf.category) : null;
    const allProducts = [...(GLOWORA_DATA.products || [])];

    // Step 1: Category scope
    const categoryProducts = allProducts.filter(p => productMatchesCollectionCategory(p, cf.category));

    // Step 2: Only display subcategories that actually have catalog products
    const availableSubcategories = activeCatMeta
      ? (activeCatMeta.subcategories || []).filter(sub => categoryProducts.some(p => productMatchesSubcategory(p, sub)))
      : [];
    if (cf.subcategory !== 'all' && !availableSubcategories.includes(cf.subcategory)) {
      cf.subcategory = 'all';
    }

    // Dynamic filter options within current category scope
    const brandMap = new Map();
    const typeSet = new Set();
    const skinTypeSet = new Set();
    const concernSet = new Set();
    categoryProducts.forEach(p => {
      if (p.brandId && p.brandName) brandMap.set(p.brandId, p.brandName);
      typeSet.add(inferProductTypeLabel(p));
      (p.skinTypes || []).forEach(st => {
        if (st && st.toLowerCase() !== 'all skin types') skinTypeSet.add(st);
      });
      (p.concerns || []).forEach(cn => {
        if (cn) concernSet.add(cn);
      });
    });

    const isSkinRelevant = !activeCatMeta || ['makeup', 'skin', 'mens-grooming', 'lip-care', 'eye-care', 'natural-organic'].includes(activeCatMeta.slug);
    const isConcernRelevant = (!activeCatMeta || ['skin', 'body-bath', 'mens-grooming', 'lip-care', 'eye-care', 'natural-organic'].includes(activeCatMeta.slug) || (activeCatMeta.slug === 'makeup' && concernSet.size > 0)) && concernSet.size > 0;

    // Step 3: Apply subcategory + additional filters together
    let filtered = categoryProducts.filter(p => {
      if (!productMatchesSubcategory(p, cf.subcategory)) return false;
      if (cf.brand !== 'all' && p.brandId !== cf.brand) return false;
      if (cf.productType !== 'all' && inferProductTypeLabel(p) !== cf.productType) return false;
      if (isSkinRelevant && cf.skinType !== 'all') {
        const tgt = cf.skinType.toLowerCase();
        if (!(p.skinTypes || []).some(st => st.toLowerCase().includes(tgt) || st.toLowerCase() === 'all skin types')) return false;
      }
      if (isConcernRelevant && cf.concern !== 'all') {
        if (!(p.concerns || []).some(c => c.toLowerCase() === cf.concern.toLowerCase())) return false;
      }
      if (cf.priceRange !== 'all') {
        if (cf.priceRange === 'under-15' && p.price >= 15) return false;
        if (cf.priceRange === '15-25' && (p.price < 15 || p.price > 25)) return false;
        if (cf.priceRange === '25-50' && (p.price < 25 || p.price > 50)) return false;
        if (cf.priceRange === 'over-50' && p.price <= 50) return false;
      }
      if (cf.minRating && cf.minRating !== 'all') {
        if ((Number(p.rating) || 0) < Number(cf.minRating)) return false;
      }
      if (cf.discountTier && cf.discountTier !== 'all') {
        const pct = getProductDiscountPercent(p);
        if (cf.discountTier === 'any-discount' && pct <= 0) return false;
        if (cf.discountTier === '15' && pct < 15) return false;
        if (cf.discountTier === '25' && pct < 25) return false;
      }
      if (cf.search) {
        const q = cf.search.toLowerCase();
        const hay = `${p.name} ${p.brandName} ${p.category} ${p.subtitle || ''} ${p.subcategory || ''} ${(p.actives || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Step 4: Sort results
    if (cf.sort === 'newest') {
      filtered.sort((a, b) => (b.isNew || b.isNewArrival ? 1 : 0) - (a.isNew || a.isNewArrival ? 1 : 0));
    } else if (cf.sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (cf.sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (cf.sort === 'popularity') {
      filtered.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));
    } else if (cf.sort === 'rating') {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (cf.sort === 'discount') {
      filtered.sort((a, b) => getProductDiscountPercent(b) - getProductDiscountPercent(a));
    }

    // Load-more & Grid windowing
    const defaultPageSize = cf.category && cf.category !== 'all' ? 30 : 16;
    const visibleLimit = Math.min(filtered.length, Math.max(defaultPageSize, Number(cf.pageSize) || defaultPageSize));
    const pagedProducts = filtered.slice(0, visibleLimit);

    // Header copy & promotional campaign banner configuration
    const headerTitle = activeCatMeta ? activeCatMeta.name : 'All Collections';
    const rawDesc = activeCatMeta
      ? activeCatMeta.description
      : 'Explore our curated multi-brand beauty formulary across Skin, Makeup, Fragrance, Hair, Body & Bath, Men’s Grooming, Nails, Tools, and Gift Sets.';
    const headerDesc = activeCatMeta
      ? rawDesc.replace(new RegExp(`^${activeCatMeta.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[–-]\\s*`, 'i'), '')
      : rawDesc;
    const promoCatalog = (typeof GLOWORA_DATA !== 'undefined' && GLOWORA_DATA.collectionPromoBanners) || {};
    const promoBanner = promoCatalog[cf.category] || promoCatalog.all || {
      slug: 'all',
      exactBannerImg: 'assets/images/collections/Beauty%20Collections_%20Discover%20Your%20Favourites.png',
      exactBannerAlt: 'Best of Beauty — Beauty Collections. Discover Your Favourites. Shop Now.',
      exactWidth: 2103,
      exactHeight: 748,
      smallHeading: 'BEST OF BEAUTY',
      mainHeading: 'BEAUTY COLLECTIONS',
      highlight: 'EXPLORE EXCLUSIVE DEALS',
      supportingText: 'DISCOVER YOUR FAVOURITES',
      ctaText: 'SHOP NOW',
      themeClass: 'promo-theme-all'
    };

    const promoHost = document.getElementById('collectionsPromoBannerHost');
    if (promoHost) {
      if (cf.category === 'skin') {
        const templateHero = document.getElementById('skincareCampaignHero');
        const innerHeroHtml = templateHero
          ? templateHero.innerHTML.replace('id="skincareHeroShopBtn"', 'id="collectionsPromoCta"').replace('window.scrollToSkincareCatalog()', 'window.scrollToCollectionsCatalog()')
          : '';
        promoHost.innerHTML = `
          <div id="collectionsPromoBanner" class="skincare-official-hero is-full-bleed" data-promo-category="skin">
            <h1 id="collectionsDynamicHeading" class="collections-sr-only">SKINCARE EDIT</h1>
            ${innerHeroHtml}
          </div>
        `;
      } else if (promoBanner.exactBannerImg) {
        const w = promoBanner.exactWidth || 2103;
        const h = promoBanner.exactHeight || 748;
        promoHost.innerHTML = `
          <div id="collectionsPromoBanner" class="collections-promo-exact-banner" data-promo-category="${promoBanner.slug}">
            <h1 id="collectionsDynamicHeading" class="collections-sr-only">${promoBanner.mainHeading}</h1>
            <button id="collectionsPromoCta" type="button" class="collections-exact-banner-btn" onclick="window.scrollToCollectionsCatalog()" aria-label="${promoBanner.exactBannerAlt}">
              <img src="${promoBanner.exactBannerImg}" alt="${promoBanner.exactBannerAlt}" class="collections-exact-banner-img" width="${w}" height="${h}" decoding="sync" loading="eager">
            </button>
          </div>
        `;
      } else {
        const masterVariant = promoBanner.heroPromoVariant || 'hero-promo-makeup';
        const masterEyebrow = promoBanner.smallHeading || 'BEST SELLING OFFERS ON';
        const masterSupport = promoBanner.supportingText || 'YOUR BEAUTY, YOUR WAY';
        const masterCta = promoBanner.ctaText || 'SHOP NOW';
        const masterHighlight = String(promoBanner.highlight || 'UP TO 32%').trim();
        const splitMatch = masterHighlight.match(/^(UP TO)\s+(.+)$/i);
        const offerPrefix = splitMatch ? splitMatch[1].toUpperCase() : 'UP TO';
        const offerMain = splitMatch ? splitMatch[2].toUpperCase() : '32%';
        const headingText = String(promoBanner.mainHeading || '').trim();
        const titleLengthClass = headingText.length >= 11 ? ' is-long-title' : '';

        promoHost.innerHTML = `
          <div id="collectionsPromoBanner" class="collections-hero-promo ${masterVariant}" data-promo-category="${promoBanner.slug}">
            <span class="hero-promo-bokeh is-left" aria-hidden="true"></span>
            <span class="hero-promo-bokeh is-right" aria-hidden="true"></span>
            <span class="hero-promo-glint is-glint-l" aria-hidden="true"></span>
            <span class="hero-promo-glint is-glint-r" aria-hidden="true"></span>
            <div class="hero-promo-content">
              <span id="collectionsPromoSmallHeading" class="hero-promo-eyebrow">${masterEyebrow}</span>
              <div class="hero-promo-lockup">
                <h1 id="collectionsDynamicHeading" class="hero-promo-title${titleLengthClass}">${headingText}</h1>
                <div id="collectionsPromoHighlight" class="hero-promo-offer">
                  <span class="hero-offer-prefix">${offerPrefix} </span>
                  <span class="hero-offer-main">${offerMain}</span>
                </div>
              </div>
              <p id="collectionsPromoSupport" class="hero-promo-support">${masterSupport}</p>
              <button id="collectionsPromoCta" type="button" class="hero-promo-cta" onclick="window.scrollToCollectionsCatalog()">
                <span>${masterCta}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        `;
      }
    }

    const activeChips = [];
    if (cf.category !== 'all' && activeCatMeta) {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('category', 'all')">Category: ${activeCatMeta.name} <span aria-hidden="true">✕</span></button>`);
    }
    if (cf.subcategory !== 'all') {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('subcategory', 'all')">${cf.subcategory} <span aria-hidden="true">✕</span></button>`);
    }
    if (cf.brand !== 'all') {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('brand', 'all')">${brandMap.get(cf.brand) || cf.brand} <span aria-hidden="true">✕</span></button>`);
    }
    if (cf.productType !== 'all') {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('productType', 'all')">Type: ${cf.productType} <span aria-hidden="true">✕</span></button>`);
    }
    if (cf.priceRange !== 'all') {
      const priceLabel = { 'under-15': 'Under $15', '15-25': '$15 – $25', '25-50': '$25 – $50', 'over-50': '$50+' }[cf.priceRange] || cf.priceRange;
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('priceRange', 'all')">Price: ${priceLabel} <span aria-hidden="true">✕</span></button>`);
    }
    if (isSkinRelevant && cf.skinType !== 'all') {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('skinType', 'all')">Skin: ${cf.skinType} <span aria-hidden="true">✕</span></button>`);
    }
    if (isConcernRelevant && cf.concern !== 'all') {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('concern', 'all')">Concern: ${cf.concern} <span aria-hidden="true">✕</span></button>`);
    }
    if (cf.minRating && cf.minRating !== 'all') {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('minRating', 'all')">Rating: ${cf.minRating}★+ <span aria-hidden="true">✕</span></button>`);
    }
    if (cf.discountTier && cf.discountTier !== 'all') {
      const discText = cf.discountTier === 'any-discount' ? 'On Sale' : `${cf.discountTier}%+ Off`;
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('discountTier', 'all')">Offer: ${discText} <span aria-hidden="true">✕</span></button>`);
    }
    if (cf.search) {
      activeChips.push(`<button type="button" class="shop-filter-chip" onclick="window.setCollectionFilter('search', '')">"${cf.search.replace(/</g, '&lt;')}" <span aria-hidden="true">✕</span></button>`);
    }

    const drawerFilterCount = [
      cf.brand !== 'all',
      cf.priceRange !== 'all',
      cf.productType !== 'all',
      isSkinRelevant && cf.skinType !== 'all',
      isConcernRelevant && cf.concern !== 'all',
      cf.minRating && cf.minRating !== 'all',
      cf.discountTier && cf.discountTier !== 'all'
    ].filter(Boolean).length;

    const editShowcaseMap = {
      makeup: {
        img: 'assets/images/luxury-brands/hd-sephora.jpg',
        eyebrow: 'Dear Skin CURATION',
        title: 'THE BEAUTY EDIT',
        copy: 'Discover products that deserve a place in your beauty routine — curated textures, iconic pigments, and weightless satin finishes.'
      },
      fragrance: {
        img: 'assets/images/luxury-brands/hd-chanel.jpg',
        eyebrow: 'HAUTE PARFUMERIE',
        title: 'THE BEAUTY EDIT',
        copy: 'Signature florals and warm amber trails handpicked to linger gracefully from morning light to evening.'
      },
      skin: {
        img: 'assets/images/campaign/skincare-campaign-banner-ai.jpg',
        eyebrow: 'BARRIER FIRST RITUALS',
        title: 'THE BEAUTY EDIT',
        copy: 'Discover clinical essentials and botanical actives that deserve a permanent place in your daily skincare routine.'
      }
    };
    const editShowcase = editShowcaseMap[cf.category] || {
      img: 'assets/images/campaign/skincare-campaign-banner-ai.jpg',
      eyebrow: 'Dear Skin CURATION',
      title: 'THE BEAUTY EDIT',
      copy: 'Discover products that deserve a place in your beauty routine — refined textures, proven actives, and effortless luxury.'
    };

    const showMidEditorial = pagedProducts.length > 4;

    const editorialInsertHtml = showMidEditorial ? `
      <aside class="collections-editorial-edit" aria-label="The Beauty Edit">
        <div class="collections-editorial-copy">
          <span class="collections-editorial-eyebrow">${editShowcase.eyebrow}</span>
          <h3 class="collections-editorial-title">${editShowcase.title}</h3>
          <p class="collections-editorial-desc">${editShowcase.copy}</p>
          <button type="button" class="collections-editorial-link" onclick="window.setCollectionFilter('sort', 'rating')">
            Explore Top Rated Picks <span aria-hidden="true">→</span>
          </button>
        </div>
        <div class="collections-editorial-media">
          <img src="${editShowcase.img}" alt="${editShowcase.title}" loading="lazy">
        </div>
      </aside>
    ` : '';

    const progressPct = filtered.length > 0 ? Math.min(100, Math.round((pagedProducts.length / filtered.length) * 100)) : 0;

    container.innerHTML = `
      <!-- A. Active Collection Breadcrumb & Category Introduction -->
      <header id="collectionsCatalogAnchor" class="collections-intro">
        <div class="collections-intro-main">
          <nav class="collections-breadcrumb" aria-label="Breadcrumb">
            <a href="#" onclick="event.preventDefault(); window.switchView('storefront');">Home</a>
            <span aria-hidden="true">→</span>
            <a href="/collections" onclick="event.preventDefault(); window.navigateToCollection('all');">Collections</a>
            ${activeCatMeta ? `<span aria-hidden="true">→</span><span class="is-current">${activeCatMeta.name}</span>` : ''}
          </nav>
          <h2 id="collectionsActiveCategoryName" class="collections-intro-title">${headerTitle}</h2>
          <p id="collectionsDynamicDesc" class="collections-intro-desc">${headerDesc}</p>
        </div>
        <div class="collections-intro-actions">
          <span id="collectionsHeaderCountBadge" class="collections-count-pill">
            ${filtered.length} Product${filtered.length === 1 ? '' : 's'} Available
          </span>
          ${activeCatMeta ? `<button type="button" class="collections-back-btn" onclick="window.clearAllCollectionFilters(false)"><span aria-hidden="true">←</span> Back to All Collections</button>` : ''}
        </div>
      </header>

      <!-- B. Shop by Subcategory -->
      ${availableSubcategories.length > 0 ? `
        <section class="collections-subcat-section" aria-label="Shop by Subcategory">
          <span class="collections-subcat-label">Shop by Subcategory</span>
          <div class="collections-subcat-strip" role="tablist" aria-label="${activeCatMeta ? activeCatMeta.name : 'Collection'} Subcategories">
            <button type="button" role="tab" aria-selected="${cf.subcategory === 'all' ? 'true' : 'false'}" class="collections-sub-pill ${cf.subcategory === 'all' ? 'active' : ''}" onclick="window.setCollectionFilter('subcategory', 'all')">
              All ${activeCatMeta ? activeCatMeta.name : ''}
            </button>
            ${availableSubcategories.map(sub => {
              const sCount = categoryProducts.filter(p => productMatchesSubcategory(p, sub)).length;
              return `
                <button type="button" role="tab" aria-selected="${cf.subcategory === sub ? 'true' : 'false'}" class="collections-sub-pill ${cf.subcategory === sub ? 'active' : ''}" data-sub-pill="${sub}" onclick="window.setCollectionFilter('subcategory', '${sub.replace(/'/g, "\\'")}')">
                  <span>${sub}</span>
                  <span class="sub-pill-count">${sCount}</span>
                </button>
              `;
            }).join('')}
          </div>
        </section>
      ` : ''}

      <!-- C. Compact Search, Filter Toolbar & Mobile Drawer -->
      <section class="collections-toolbar" aria-label="Search and Filters">
        <div class="collections-toolbar-top">
          <div class="collections-search-wrap">
            <svg class="collections-search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="11" cy="11" r="7.5"></circle>
              <path d="M20 20l-4.2-4.2" stroke-linecap="round"></path>
            </svg>
            <input type="search" id="collectionsSearchInput" class="collections-search-input" value="${(cf.search || '').replace(/"/g, '&quot;')}"
              placeholder="Search in ${activeCatMeta ? activeCatMeta.name : 'All Collections'}..."
              oninput="window.setCollectionFilter('search', this.value)"
              aria-label="Search products">
          </div>
          <div class="collections-toolbar-right">
            <button type="button" id="collectionsMobileFilterBtn" class="collections-mobile-filter-btn" onclick="window.toggleCollectionsFilterDrawer(true)">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" stroke-linecap="round"></path>
              </svg>
              <span>Filters${drawerFilterCount ? ` (${drawerFilterCount})` : ''}</span>
            </button>
            <div class="collections-sort-wrap">
              <label for="collectionsSortSelect" class="collections-sort-label">Sort</label>
              <select id="collectionsSortSelect" class="collections-sort-select" onchange="window.setCollectionFilter('sort', this.value)">
                <option value="recommended" ${cf.sort === 'recommended' ? 'selected' : ''}>Recommended</option>
                <option value="newest" ${cf.sort === 'newest' ? 'selected' : ''}>New Arrivals</option>
                <option value="price-low" ${cf.sort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                <option value="price-high" ${cf.sort === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                <option value="rating" ${cf.sort === 'rating' ? 'selected' : ''}>Top Rated</option>
                <option value="popularity" ${cf.sort === 'popularity' ? 'selected' : ''}>Best Selling</option>
                <option value="discount" ${cf.sort === 'discount' ? 'selected' : ''}>Biggest Discount</option>
              </select>
            </div>
          </div>
        </div>

        <div id="collectionsFilterBackdrop" class="collections-filter-backdrop ${cf.mobileDrawerOpen ? 'is-open' : ''}" onclick="window.toggleCollectionsFilterDrawer(false)"></div>
        <div id="collectionsFilterDrawer" class="collections-filter-drawer ${cf.mobileDrawerOpen ? 'is-open' : ''}" role="region" aria-label="Product Filters">
          <div class="collections-drawer-head">
            <span class="collections-drawer-title">Filter Products</span>
            <button type="button" class="collections-drawer-close" onclick="window.toggleCollectionsFilterDrawer(false)" aria-label="Close Filters">Done ✕</button>
          </div>

          <div class="collections-filter-bar">
            <div class="collections-filter-pill-field">
              <label for="colCategoryFilter" class="filter-field-label">Collection</label>
              <select id="colCategoryFilter" class="filter-field-select" onchange="window.setCollectionFilter('category', this.value)">
                <option value="all" ${cf.category === 'all' ? 'selected' : ''}>All Collections</option>
                ${cats.map(cat => `<option value="${cat.slug}" ${cf.category === cat.slug ? 'selected' : ''}>${cat.name}</option>`).join('')}
              </select>
            </div>

            <div class="collections-filter-pill-field">
              <label for="colBrandFilter" class="filter-field-label">Brand</label>
              <select id="colBrandFilter" class="filter-field-select" onchange="window.setCollectionFilter('brand', this.value)">
                <option value="all">All Brands</option>
                ${Array.from(brandMap.entries()).sort((a, b) => a[1].localeCompare(b[1])).map(([bid, bname]) =>
                  `<option value="${bid}" ${cf.brand === bid ? 'selected' : ''}>${bname}</option>`
                ).join('')}
              </select>
            </div>

            <div class="collections-filter-pill-field">
              <label for="colPriceFilter" class="filter-field-label">Price Range</label>
              <select id="colPriceFilter" class="filter-field-select" onchange="window.setCollectionFilter('priceRange', this.value)">
                <option value="all" ${cf.priceRange === 'all' ? 'selected' : ''}>Any Price</option>
                <option value="under-15" ${cf.priceRange === 'under-15' ? 'selected' : ''}>Under $15</option>
                <option value="15-25" ${cf.priceRange === '15-25' ? 'selected' : ''}>$15 – $25</option>
                <option value="25-50" ${cf.priceRange === '25-50' ? 'selected' : ''}>$25 – $50</option>
                <option value="over-50" ${cf.priceRange === 'over-50' ? 'selected' : ''}>$50+</option>
              </select>
            </div>

            <div class="collections-filter-pill-field">
              <label for="colTypeFilter" class="filter-field-label">Product Type</label>
              <select id="colTypeFilter" class="filter-field-select" onchange="window.setCollectionFilter('productType', this.value)">
                <option value="all">All Types</option>
                ${Array.from(typeSet).sort().map(t =>
                  `<option value="${t}" ${cf.productType === t ? 'selected' : ''}>${t}</option>`
                ).join('')}
              </select>
            </div>

            ${isSkinRelevant ? `
              <div class="collections-filter-pill-field">
                <label for="colSkinFilter" class="filter-field-label">Skin Type</label>
                <select id="colSkinFilter" class="filter-field-select" onchange="window.setCollectionFilter('skinType', this.value)">
                  <option value="all">All Skin Types</option>
                  ${['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'].map(st =>
                    `<option value="${st}" ${cf.skinType === st ? 'selected' : ''}>${st}</option>`
                  ).join('')}
                </select>
              </div>
            ` : ''}

            ${isConcernRelevant ? `
              <div class="collections-filter-pill-field">
                <label for="colConcernFilter" class="filter-field-label">Skin Concern</label>
                <select id="colConcernFilter" class="filter-field-select" onchange="window.setCollectionFilter('concern', this.value)">
                  <option value="all">All Concerns</option>
                  ${Array.from(concernSet).sort().map(cn =>
                    `<option value="${cn}" ${cf.concern === cn ? 'selected' : ''}>${cn}</option>`
                  ).join('')}
                </select>
              </div>
            ` : ''}

            <div class="collections-filter-pill-field">
              <label for="colRatingFilter" class="filter-field-label">Rating</label>
              <select id="colRatingFilter" class="filter-field-select" onchange="window.setCollectionFilter('minRating', this.value)">
                <option value="all" ${cf.minRating === 'all' ? 'selected' : ''}>All Ratings</option>
                <option value="4.8" ${cf.minRating === '4.8' ? 'selected' : ''}>4.8★ & Up</option>
                <option value="4.5" ${cf.minRating === '4.5' ? 'selected' : ''}>4.5★ & Up</option>
                <option value="4.0" ${cf.minRating === '4.0' ? 'selected' : ''}>4.0★ & Up</option>
              </select>
            </div>

            <div class="collections-filter-pill-field">
              <label for="colDiscountFilter" class="filter-field-label">Discount</label>
              <select id="colDiscountFilter" class="filter-field-select" onchange="window.setCollectionFilter('discountTier', this.value)">
                <option value="all" ${cf.discountTier === 'all' ? 'selected' : ''}>All Offers</option>
                <option value="any-discount" ${cf.discountTier === 'any-discount' ? 'selected' : ''}>On Sale Now</option>
                <option value="15" ${cf.discountTier === '15' ? 'selected' : ''}>15% Off & Up</option>
                <option value="25" ${cf.discountTier === '25' ? 'selected' : ''}>25% Off & Up</option>
              </select>
            </div>
          </div>

          <div class="collections-drawer-foot">
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.clearAllCollectionFilters(true)">Reset Filters</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="window.toggleCollectionsFilterDrawer(false)">View ${filtered.length} Product${filtered.length === 1 ? '' : 's'}</button>
          </div>
        </div>

        <div class="collections-toolbar-status">
          <div id="collectionsActiveChips" class="collections-chips-row">
            ${activeChips.length > 0 ? activeChips.join('') : '<span class="collections-status-hint">Showing curated luxury essentials</span>'}
          </div>
          <div class="collections-status-meta">
            <span id="collectionsResultCountText" class="collections-result-count">
              Showing ${pagedProducts.length} of ${filtered.length} Product${filtered.length === 1 ? '' : 's'}
            </span>
            ${activeChips.length > 0 ? `<button type="button" id="collectionsClearAllBtn" class="collections-clear-btn" onclick="window.clearAllCollectionFilters(false)">Clear All</button>` : ''}
          </div>
        </div>
      </section>

      <!-- D. Compact Luxury Product Grid + Editorial Section + Navigation -->
      ${pagedProducts.length === 0 ? `
        <div class="collections-empty-state">
          <h3 class="collections-empty-title">No products matched your selected filters.</h3>
          <p class="collections-empty-copy">Try adjusting or clearing one of your active filters to explore more Dear Skin essentials.</p>
          <button type="button" class="btn btn-primary btn-sm" onclick="window.clearAllCollectionFilters(${cf.category !== 'all' ? 'true' : 'false'})">Reset Filters</button>
        </div>
      ` : `
        <div class="collections-products-grid" id="collectionsProductsGrid">
          ${pagedProducts.map((p, idx) => renderProductCardHtml(p, idx)).join('')}
        </div>
        ${editorialInsertHtml}
        <div class="collections-grid-nav">
          <p class="collections-nav-summary">Showing 1–${pagedProducts.length} of ${filtered.length} product${filtered.length === 1 ? '' : 's'}</p>
          <div class="collections-nav-bar" aria-hidden="true"><span style="width:${progressPct}%;"></span></div>
          ${pagedProducts.length < filtered.length ? `
            <button type="button" id="collectionsLoadMoreBtn" class="collections-load-more-btn" onclick="window.loadMoreCollectionsProducts()">
              Load More Products (${filtered.length - pagedProducts.length} remaining)
            </button>
          ` : ''}
        </div>
      `}
    `;
  }

  window.navigateToBrand = function (brandKey) {
    const brand = resolveBrandByKey(brandKey);
    if (!brand) return;
    resetBrandPageFilterState();
    switchView('brands', { brand: brand.id });
  };

  window.setBrandPageFilter = function (filterType, value) {
    if (!state.brandPageFilter) resetBrandPageFilterState();
    const bf = state.brandPageFilter;
    if (filterType === 'search') {
      bf.search = String(value || '').trim();
    } else if (filterType === 'sort') {
      bf.sort = value || 'popularity';
    } else if (filterType === 'minPrice') {
      const n = value === '' || value === null ? null : Number(value);
      bf.minPrice = n !== null && Number.isFinite(n) && n >= 0 ? n : null;
    } else if (filterType === 'maxPrice') {
      const n = value === '' || value === null ? null : Number(value);
      bf.maxPrice = n !== null && Number.isFinite(n) && n >= 0 ? n : null;
    } else if (filterType === 'minDiscount') {
      const d = Number(value) || 0;
      bf.minDiscount = bf.minDiscount === d ? 0 : d;
    } else if (filterType === 'minRating') {
      const r = Number(value) || 0;
      bf.minRating = bf.minRating === r ? 0 : r;
    } else if (filterType === 'availability') {
      const a = String(value || 'all');
      bf.availability = bf.availability === a ? 'all' : a;
    } else if (filterType === 'category') {
      if (!value || value === 'all') bf.categories = [];
      else bf.categories = [value];
    } else if (filterType === 'skinType') {
      if (!value || value === 'all') bf.skinTypes = [];
      else bf.skinTypes = [value];
    }
    if (filterType !== 'sort') bf.limit = 12;
    renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
  };

  window.toggleBrandFilterCategory = function (cat) {
    if (!state.brandPageFilter) resetBrandPageFilterState();
    const list = state.brandPageFilter.categories || (state.brandPageFilter.categories = []);
    const idx = list.indexOf(cat);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(cat);
    state.brandPageFilter.limit = 12;
    renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
  };

  window.toggleBrandFilterSkinType = function (st) {
    if (!state.brandPageFilter) resetBrandPageFilterState();
    const list = state.brandPageFilter.skinTypes || (state.brandPageFilter.skinTypes = []);
    const idx = list.indexOf(st);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(st);
    state.brandPageFilter.limit = 12;
    renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
  };

  window.setBrandPriceSlider = function (minVal, maxVal) {
    if (!state.brandPageFilter) resetBrandPageFilterState();
    const lo = minVal === '' || minVal === null ? null : Number(minVal);
    const hi = maxVal === '' || maxVal === null ? null : Number(maxVal);
    state.brandPageFilter.minPrice = lo !== null && Number.isFinite(lo) ? lo : null;
    state.brandPageFilter.maxPrice = hi !== null && Number.isFinite(hi) ? hi : null;
    state.brandPageFilter.limit = 12;
    renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
  };

  window.toggleBrandMobileFilters = function () {
    if (!state.brandPageFilter) resetBrandPageFilterState();
    state.brandPageFilter.mobileDrawerOpen = !state.brandPageFilter.mobileDrawerOpen;
    renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
  };

  window.loadMoreBrandProducts = function () {
    if (!state.brandPageFilter) resetBrandPageFilterState();
    state.brandPageFilter.limit = (Number(state.brandPageFilter.limit) || 12) + 12;
    renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
  };

  window.resetBrandPageFilters = function () {
    resetBrandPageFilterState();
    renderBrandStorefront(state.activeBrandId || 'brand-cosrx');
  };

  function renderBrandStorefront(brandId) {
    const container = document.getElementById('brandStorefrontContent');
    if (!container) return;

    const focusEl = document.activeElement;
    const preserveSearchFocus = Boolean(focusEl && focusEl.id === 'brandCatalogSearchInput');
    const caretPos = preserveSearchFocus && typeof focusEl.selectionStart === 'number' ? focusEl.selectionStart : null;

    const brand = resolveBrandByKey(brandId || state.activeBrandId || 'brand-cosrx');
    if (!brand) return;
    state.activeBrandId = brand.id;
    const brandSlug = slugifyBrandName(brand.name);
    const brandProducts = (GLOWORA_DATA.products || []).filter(p => p.brandId === brand.id);

    // Pick local/verified hero visual cleanly (avoid legacy Unsplash fallbacks when product image exists)
    const rawHero = String(brand.heroImg || '');
    const heroImage =
      rawHero && !/^https?:\/\/images\.unsplash\.com/i.test(rawHero)
        ? rawHero
        : (brandProducts[0] && brandProducts[0].image) || rawHero || 'assets/images/new-arrivals/cosrx-clouds.jpg';

    // Featured products spotlight (bestsellers / top-rated / signature SKUs, up to 4)
    const featuredProducts = [...brandProducts]
      .sort((a, b) => {
        const aBest = (a.collection || a.collections || []).includes('bestsellers') || a.isBestseller ? 1 : 0;
        const bBest = (b.collection || b.collections || []).includes('bestsellers') || b.isBestseller ? 1 : 0;
        if (bBest !== aBest) return bBest - aBest;
        return (Number(b.reviewsCount) || 0) - (Number(a.reviewsCount) || 0) || (Number(b.rating) || 0) - (Number(a.rating) || 0);
      })
      .slice(0, 4);

    // Category display order & friendly labels
    const CANONICAL_CATEGORIES = [
      { key: 'Face Cleansers', label: 'Face Wash / Cleanser' },
      { key: 'Serums & Essences', label: 'Serum' },
      { key: 'Moisturizers', label: 'Moisturizer' },
      { key: 'Sunscreens', label: 'Sunscreen' },
      { key: 'Toners & Mists', label: 'Toner' },
      { key: 'Face Masks', label: 'Face Mask' },
      { key: 'Eye Care', label: 'Eye Care' }
    ];
    const catCountMap = new Map();
    brandProducts.forEach(p => {
      if (p.category) catCountMap.set(p.category, (catCountMap.get(p.category) || 0) + 1);
    });
    const canonicalKeys = new Set(CANONICAL_CATEGORIES.map(c => c.key));
    const categoryOptions = [
      ...CANONICAL_CATEGORIES.filter(c => catCountMap.has(c.key)).map(c => ({
        key: c.key,
        label: c.label,
        count: catCountMap.get(c.key) || 0
      })),
      ...[...catCountMap.entries()]
        .filter(([k]) => !canonicalKeys.has(k))
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([k, cnt]) => ({ key: k, label: k, count: cnt }))
    ];

    const SKIN_TYPES_ORDER = ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive'];
    const skinTypeOptions = SKIN_TYPES_ORDER.map(st => ({
      key: st,
      label: st,
      count: brandProducts.filter(p => (p.skinTypes || []).some(s => s.toLowerCase().includes(st.toLowerCase()) || s.toLowerCase() === 'all skin types')).length
    }));

    const brandPrices = brandProducts.map(p => Number(p.price) || 0).filter(n => n > 0);
    const catalogMinPrice = brandPrices.length ? Math.floor(Math.min(...brandPrices)) : 0;
    const catalogMaxPrice = brandPrices.length ? Math.ceil(Math.max(...brandPrices)) : 60;

    if (!state.brandPageFilter) resetBrandPageFilterState();
    const bf = state.brandPageFilter;
    const activeMinPrice = bf.minPrice !== null && Number.isFinite(bf.minPrice) ? bf.minPrice : catalogMinPrice;
    const activeMaxPrice = bf.maxPrice !== null && Number.isFinite(bf.maxPrice) ? bf.maxPrice : catalogMaxPrice;

    let filteredProducts = brandProducts.filter(p => {
      if (bf.categories && bf.categories.length > 0 && !bf.categories.includes(p.category)) return false;
      if (bf.skinTypes && bf.skinTypes.length > 0) {
        const matchesAnySkin = bf.skinTypes.some(st =>
          (p.skinTypes || []).some(ps => ps.toLowerCase().includes(st.toLowerCase()) || ps.toLowerCase() === 'all skin types')
        );
        if (!matchesAnySkin) return false;
      }
      const pPrice = Number(p.price) || 0;
      if (bf.minPrice !== null && Number.isFinite(bf.minPrice) && pPrice < bf.minPrice) return false;
      if (bf.maxPrice !== null && Number.isFinite(bf.maxPrice) && pPrice > bf.maxPrice) return false;
      if (bf.minDiscount > 0 && getProductDiscountPercent(p) < bf.minDiscount) return false;
      if (bf.minRating > 0 && (Number(p.rating) || 0) < bf.minRating) return false;
      if (bf.availability && bf.availability !== 'all') {
        const inStock = p.inStock !== false && (p.stock === undefined || p.stock > 0) && p.status !== 'out_of_stock';
        if (bf.availability === 'in-stock' && !inStock) return false;
        if (bf.availability === 'out-of-stock' && inStock) return false;
      }
      if (bf.search) {
        const q = bf.search.toLowerCase();
        const hay = `${p.name} ${p.subtitle || ''} ${p.category} ${p.subcategory || ''} ${(p.actives || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sortMode = bf.sort || 'popularity';
    if (sortMode === 'discount') {
      filteredProducts.sort((a, b) => getProductDiscountPercent(b) - getProductDiscountPercent(a) || (Number(b.reviewsCount) || 0) - (Number(a.reviewsCount) || 0));
    } else if (sortMode === 'name') {
      filteredProducts.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
    } else if (sortMode === 'rating') {
      filteredProducts.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0) || (Number(b.reviewsCount) || 0) - (Number(a.reviewsCount) || 0));
    } else if (sortMode === 'newest') {
      filteredProducts.sort((a, b) => (b.isNew || b.isNewArrival ? 1 : 0) - (a.isNew || a.isNewArrival ? 1 : 0) || (Number(b.reviewsCount) || 0) - (Number(a.reviewsCount) || 0));
    } else if (sortMode === 'price-high') {
      filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortMode === 'price-low') {
      filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
    } else {
      // Popularity (default)
      filteredProducts.sort((a, b) => (Number(b.reviewsCount) || 0) - (Number(a.reviewsCount) || 0) || (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0) || (Number(b.rating) || 0) - (Number(a.rating) || 0));
    }

    const activeFilterChips = [];
    (bf.categories || []).forEach(cKey => {
      const opt = categoryOptions.find(o => o.key === cKey);
      activeFilterChips.push({ label: `Category: ${opt ? opt.label : cKey}`, onclick: `window.toggleBrandFilterCategory('${cKey.replace(/'/g, "\\'")}')` });
    });
    (bf.skinTypes || []).forEach(sKey => {
      activeFilterChips.push({ label: `Skin: ${sKey}`, onclick: `window.toggleBrandFilterSkinType('${sKey}')` });
    });
    if (bf.minPrice !== null || bf.maxPrice !== null) {
      activeFilterChips.push({ label: `Price: $${activeMinPrice} – $${activeMaxPrice}`, onclick: `window.setBrandPriceSlider(null, null)` });
    }
    if (bf.minDiscount > 0) {
      activeFilterChips.push({ label: `Discount: ${bf.minDiscount}% & above`, onclick: `window.setBrandPageFilter('minDiscount', ${bf.minDiscount})` });
    }
    if (bf.minRating > 0) {
      activeFilterChips.push({ label: `Rating: ${bf.minRating}★ & above`, onclick: `window.setBrandPageFilter('minRating', ${bf.minRating})` });
    }
    if (bf.availability && bf.availability !== 'all') {
      activeFilterChips.push({ label: bf.availability === 'in-stock' ? 'In Stock Only' : 'Out of Stock', onclick: `window.setBrandPageFilter('availability', '${bf.availability}')` });
    }
    if (bf.search) {
      activeFilterChips.push({ label: `"${bf.search.replace(/"/g, '&quot;')}"`, onclick: `window.setBrandPageFilter('search', '')` });
    }

    const hasActiveFilters = activeFilterChips.length > 0 || sortMode !== 'popularity';
    const visibleLimit = Math.max(12, Number(bf.limit) || 12);
    const pagedProducts = filteredProducts.slice(0, visibleLimit);
    const progressPct = filteredProducts.length > 0 ? Math.min(100, Math.round((pagedProducts.length / filteredProducts.length) * 100)) : 0;

    const inStockCount = brandProducts.filter(p => p.inStock !== false && (p.stock === undefined || p.stock > 0) && p.status !== 'out_of_stock').length;
    const outOfStockCount = brandProducts.length - inStockCount;

    const campaignBanner = brand.bannerImg || '';
    const heroHtml = campaignBanner ? `
      <section class="brand-campaign-hero" data-brand-slug="${brandSlug}" data-banner-style="${brand.bannerStyle || 'campaign'}" aria-label="${brand.name} Brand Campaign">
        <div class="brand-campaign-stage" style="--brand-stage-bg:${brand.bannerBg || '#FFFFFF'};">
          <img src="${campaignBanner}" alt="${brand.name} campaign visual" decoding="async">
        </div>
      </section>
    ` : `
      <!-- Brand-Specific Hero Banner -->
      <section class="brand-hero-banner" data-brand-slug="${brandSlug}" aria-label="${brand.name} Brand Banner">
        <div>
          <h1 class="brand-hero-title">${brand.name}</h1>
        </div>
        <div class="brand-hero-media">
          <img src="${heroImage}" alt="${brand.name} flagship formulation" decoding="async">
        </div>
      </section>
    `;

    container.innerHTML = `
      ${heroHtml}

      <!-- C. Featured Brand Products -->
      ${featuredProducts.length > 0 ? `
        <section class="brand-featured-section" aria-label="Featured ${brand.name} Products">
          <div class="brand-section-header">
            <div>
              <span class="eyebrow">Signature Icons</span>
              <h2>Featured ${brand.name} Products</h2>
            </div>
            <a href="#brandCompleteCatalog" onclick="event.preventDefault(); document.getElementById('brandCompleteCatalog')?.scrollIntoView({behavior:'smooth'});" class="collections-back-btn">
              Browse Full Catalog ↓
            </a>
          </div>
          <div class="collections-products-grid" id="brandFeaturedGrid">
            ${featuredProducts.map((prod, idx) => renderProductCardHtml(prod, idx)).join('')}
          </div>
        </section>
      ` : ''}

      <!-- D. Complete Product Listing with Responsive Filter Panel, Sort By & 4-Column Grid -->
      <section id="brandCompleteCatalog" class="brand-catalog-section" aria-label="Complete ${brand.name} Product Listing">
        <div class="brand-catalog-top-bar">
          <div>
            <span class="eyebrow">Official ${brand.name} Collection</span>
            <h2>All ${brand.name} Products <span class="brand-count-inline">(${filteredProducts.length} matching${filteredProducts.length !== brandProducts.length ? ` of ${brandProducts.length}` : ''})</span></h2>
          </div>

          <div class="brand-catalog-top-controls">
            <div class="collections-search-wrap brand-search-box">
              <svg class="collections-search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <circle cx="11" cy="11" r="7.5"></circle>
                <path d="M20 20l-4.2-4.2" stroke-linecap="round"></path>
              </svg>
              <input
                type="search"
                id="brandCatalogSearchInput"
                class="collections-search-input"
                value="${(bf.search || '').replace(/"/g, '&quot;')}"
                placeholder="Search in ${brand.name}..."
                oninput="window.setBrandPageFilter('search', this.value)"
                aria-label="Search ${brand.name} products"
              >
            </div>

            <button type="button" id="brandMobileFiltersBtn" class="brand-mobile-filter-toggle" onclick="window.toggleBrandMobileFilters()">
              <span>Filters${activeFilterChips.length ? ` (${activeFilterChips.length})` : ''}</span>
            </button>

            <div class="brand-sort-box">
              <label for="brandSortSelect" class="brand-sort-label">Sort By :</label>
              <select id="brandSortSelect" class="brand-sort-select" onchange="window.setBrandPageFilter('sort', this.value)">
                <option value="popularity" ${sortMode === 'popularity' ? 'selected' : ''}>Popularity</option>
                <option value="discount" ${sortMode === 'discount' ? 'selected' : ''}>Discount</option>
                <option value="name" ${sortMode === 'name' ? 'selected' : ''}>Name</option>
                <option value="rating" ${sortMode === 'rating' ? 'selected' : ''}>Customer Top Rated</option>
                <option value="newest" ${sortMode === 'newest' ? 'selected' : ''}>New Arrivals</option>
                <option value="price-high" ${sortMode === 'price-high' ? 'selected' : ''}>Price: High To Low</option>
                <option value="price-low" ${sortMode === 'price-low' ? 'selected' : ''}>Price: Low To High</option>
              </select>
            </div>
          </div>
        </div>

        <div class="brand-catalog-layout">
          <!-- Responsive Filter Panel -->
          <aside class="brand-filters-sidebar ${bf.mobileDrawerOpen ? 'open' : ''}" aria-label="${brand.name} Product Filters">
            <div class="brand-filters-header">
              <div class="brand-filters-title-row">
                <h3>Filters</h3>
                ${activeFilterChips.length ? `<span class="brand-active-badge">${activeFilterChips.length}</span>` : ''}
              </div>
              <button type="button" id="brandClearAllBtn" class="brand-clear-all-link ${hasActiveFilters ? 'active' : ''}" onclick="window.resetBrandPageFilters()">Clear All</button>
            </div>

            <!-- 1. Category -->
            <div class="brand-filter-group">
              <h4>Category</h4>
              <div class="brand-filter-options">
                ${categoryOptions.map(opt => {
                  const checked = (bf.categories || []).includes(opt.key);
                  return `
                    <label class="brand-filter-check ${checked ? 'selected' : ''}">
                      <input type="checkbox" value="${opt.key.replace(/"/g, '&quot;')}" ${checked ? 'checked' : ''} onchange="window.toggleBrandFilterCategory('${opt.key.replace(/'/g, "\\'")}')">
                      <span class="brand-check-label">${opt.label}</span>
                      <span class="brand-check-count">${opt.count}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- 2. Skin Type -->
            <div class="brand-filter-group">
              <h4>Skin Type</h4>
              <div class="brand-filter-options">
                ${skinTypeOptions.map(opt => {
                  const checked = (bf.skinTypes || []).includes(opt.key);
                  return `
                    <label class="brand-filter-check ${checked ? 'selected' : ''}">
                      <input type="checkbox" value="${opt.key}" ${checked ? 'checked' : ''} onchange="window.toggleBrandFilterSkinType('${opt.key}')">
                      <span class="brand-check-label">${opt.label}</span>
                      <span class="brand-check-count">${opt.count}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- 3. Price Range -->
            <div class="brand-filter-group">
              <div class="brand-filter-subhead">
                <h4>Price Range</h4>
                <span class="brand-price-readout">$${activeMinPrice} – $${activeMaxPrice}</span>
              </div>
              <div class="brand-price-inputs">
                <label class="brand-price-field">
                  <span>Min ($)</span>
                  <input type="number" id="brandPriceMinInput" min="${catalogMinPrice}" max="${catalogMaxPrice}" value="${activeMinPrice}" onchange="window.setBrandPageFilter('minPrice', this.value)">
                </label>
                <span class="brand-price-sep">–</span>
                <label class="brand-price-field">
                  <span>Max ($)</span>
                  <input type="number" id="brandPriceMaxInput" min="${catalogMinPrice}" max="${catalogMaxPrice}" value="${activeMaxPrice}" onchange="window.setBrandPageFilter('maxPrice', this.value)">
                </label>
              </div>
              <div class="brand-price-slider-wrap">
                <input
                  type="range"
                  id="brandPriceRangeSlider"
                  class="brand-price-slider"
                  min="${catalogMinPrice}"
                  max="${catalogMaxPrice}"
                  step="1"
                  value="${activeMaxPrice}"
                  aria-label="Maximum price slider"
                  oninput="document.querySelector('.brand-price-readout').textContent = '$${activeMinPrice} – $' + this.value; document.getElementById('brandPriceMaxInput').value = this.value;"
                  onchange="window.setBrandPageFilter('maxPrice', this.value)"
                >
                <div class="brand-slider-bounds">
                  <span>$${catalogMinPrice}</span>
                  <span>$${catalogMaxPrice}</span>
                </div>
              </div>
            </div>

            <!-- 4. Discount -->
            <div class="brand-filter-group">
              <h4>Discount</h4>
              <div class="brand-filter-options">
                ${[10, 20, 30, 40].map(pct => {
                  const selected = bf.minDiscount === pct;
                  return `
                    <label class="brand-filter-check ${selected ? 'selected' : ''}">
                      <input type="radio" name="brandDiscountRadio" ${selected ? 'checked' : ''} onclick="window.setBrandPageFilter('minDiscount', ${pct})">
                      <span class="brand-check-label">${pct}% and above</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- 5. Customer Rating -->
            <div class="brand-filter-group">
              <h4>Customer Rating</h4>
              <div class="brand-filter-options">
                ${[4, 3].map(stars => {
                  const selected = bf.minRating === stars;
                  return `
                    <label class="brand-filter-check ${selected ? 'selected' : ''}">
                      <input type="radio" name="brandRatingRadio" ${selected ? 'checked' : ''} onclick="window.setBrandPageFilter('minRating', ${stars})">
                      <span class="brand-check-label">${stars} stars and above</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- 6. Availability -->
            <div class="brand-filter-group brand-filter-group-last">
              <h4>Availability</h4>
              <div class="brand-filter-options">
                <label class="brand-filter-check ${bf.availability === 'in-stock' ? 'selected' : ''}">
                  <input type="radio" name="brandAvailRadio" ${bf.availability === 'in-stock' ? 'checked' : ''} onclick="window.setBrandPageFilter('availability', 'in-stock')">
                  <span class="brand-check-label">In Stock</span>
                  <span class="brand-check-count">${inStockCount}</span>
                </label>
                <label class="brand-filter-check ${bf.availability === 'out-of-stock' ? 'selected' : ''}">
                  <input type="radio" name="brandAvailRadio" ${bf.availability === 'out-of-stock' ? 'checked' : ''} onclick="window.setBrandPageFilter('availability', 'out-of-stock')">
                  <span class="brand-check-label">Out of Stock</span>
                  <span class="brand-check-count">${outOfStockCount}</span>
                </label>
              </div>
            </div>
          </aside>

          <!-- Product Grid & Active Chips -->
          <div class="brand-catalog-main">
            ${activeFilterChips.length > 0 ? `
              <div class="brand-active-chips-bar">
                ${activeFilterChips.map(chip => `
                  <button type="button" class="brand-active-chip" onclick="${chip.onclick}">
                    <span>${chip.label}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                `).join('')}
                <button type="button" class="brand-chips-clear-btn" onclick="window.resetBrandPageFilters()">Clear All</button>
              </div>
            ` : ''}

            ${filteredProducts.length === 0 ? `
              <div class="card-elevated brand-empty-state">
                <h3>${brandProducts.length === 0 ? `${brand.name} Formulations Coming Soon` : `No matching ${brand.name} products found`}</h3>
                <p>
                  ${brandProducts.length === 0
                    ? `Explore other authentic skincare houses via the Featured Brands dropdown above.`
                    : `No items match your current filter combination. Clear all filters to explore all ${brandProducts.length} ${brand.name} products.`}
                </p>
                ${hasActiveFilters
                  ? `<button type="button" class="btn btn-primary btn-sm" onclick="window.resetBrandPageFilters()">Clear All Filters</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" onclick="window.navigateToCollection('all')">Browse Full Formulary</button>`}
              </div>
            ` : `
              <div class="collections-products-grid brand-products-grid" id="brandCatalogGrid">
                ${pagedProducts.map((prod, idx) => renderProductCardHtml(prod, idx)).join('')}
              </div>

              <div class="collections-grid-nav" style="margin-top:2rem;">
                <p class="collections-nav-summary">Showing 1–${pagedProducts.length} of ${filteredProducts.length} ${brand.name} product${filteredProducts.length === 1 ? '' : 's'}</p>
                <div class="collections-nav-bar" aria-hidden="true"><span style="width:${progressPct}%;"></span></div>
                ${pagedProducts.length < filteredProducts.length ? `
                  <button type="button" id="brandLoadMoreBtn" class="collections-load-more-btn" onclick="window.loadMoreBrandProducts()">
                    Load More Products (${filteredProducts.length - pagedProducts.length} remaining)
                  </button>
                ` : ''}
              </div>
            `}
          </div>
        </div>
      </section>
    `;

    if (preserveSearchFocus) {
      const nextInput = document.getElementById('brandCatalogSearchInput');
      if (nextInput) {
        nextInput.focus();
        if (caretPos !== null) {
          try { nextInput.setSelectionRange(caretPos, caretPos); } catch (_) {}
        }
      }
    }
  }

  // ==========================================================================
  // 9. SKIN TYPE FINDER (INTERACTIVE MULTI-STEP QUIZ) (Milestone 2 Requirement 7)
  // ==========================================================================
  const quizQuestions = [
    {
      title: "How does your skin feel 30–60 minutes after cleansing?",
      desc: "Without applying any hydrators, serums, or barrier creams.",
      options: [
        { id: 'tight', label: 'Tight, papery, or visibly flaking', indicator: 'Dry Skin', icon: '💧' },
        { id: 'comfortable', label: 'Smooth, supple, and comfortable', indicator: 'Normal / Balanced', icon: '✨' },
        { id: 'tzone', label: 'Greasy across forehead and nose, normal on cheeks', indicator: 'Combination', icon: '⚖️' },
        { id: 'oilyslick', label: 'Noticeably shiny and slick across entire face', indicator: 'Oily Skin', icon: '🍃' },
        { id: 'stinging', label: 'Stinging, itchy, or displaying red patches', indicator: 'Sensitive Skin', icon: '🛡️' }
      ]
    },
    {
      title: "How does your skin behave by midday (around 2:00 PM)?",
      desc: "Midday sebum dynamics provide the truest clinical assessment of acid mantle resilience.",
      options: [
        { id: 'oilover', label: 'Excessive midday oil; requires blotting paper or powder', indicator: 'Oily Indicator', icon: '☀️' },
        { id: 'tzoneonly', label: 'Noticeable shine on forehead/nose only; cheeks feel normal', indicator: 'Combination Indicator', icon: '⚖️' },
        { id: 'drymatte', label: 'Feels dry or tight; craves a hydrating mist or cream', indicator: 'Dry Indicator', icon: '💧' },
        { id: 'flushing', label: 'Prone to temperature flushing or reactive redness', indicator: 'Sensitive Indicator', icon: '🌸' }
      ]
    },
    {
      title: "How would you describe your visible pores and skin texture?",
      desc: "Pore structure indicates dermal follicular activity and exfoliation cadence.",
      options: [
        { id: 'enlarged', label: 'Noticeably enlarged across T-zone and cheeks, prone to congestion', indicator: 'Oily / Congested', icon: '🔍' },
        { id: 'invisible', label: 'Very small, nearly invisible pores; skin can feel rough/tight', indicator: 'Dry / Alipidic', icon: '🌾' },
        { id: 'mediumt', label: 'Visible pores mainly on nose and chin; refined on cheeks', indicator: 'Combination', icon: '✨' },
        { id: 'sensitivepores', label: 'Pores easily turn into red micro-bumps upon friction', indicator: 'Reactive Barrier', icon: '🛡️' }
      ]
    },
    {
      title: "How does your skin react to new active ingredients or weather shifts?",
      desc: "Identifies whether your stratum corneum requires soothing barrier repair.",
      options: [
        { id: 'reactive', label: 'Frequently reacts with tingling, stinging, or redness', indicator: 'Sensitive / Compromised', icon: '⚠️' },
        { id: 'resilient', label: 'Rarely reacts; tolerates AHAs, BHAs, and retinoids with ease', indicator: 'Resilient Acid Mantle', icon: '💪' },
        { id: 'weatherdry', label: 'Becomes significantly drier in AC or winter environments', indicator: 'Dehydration Prone', icon: '❄️' },
        { id: 'breakout', label: 'Easily triggers closed comedones from heavy oils', indicator: 'Acne Sensitive', icon: '🍃' }
      ]
    },
    {
      title: "Select your primary skin targets (Choose up to 3)",
      desc: "We will prioritize formulations featuring synergistic actives.",
      multi: true,
      options: [
        { id: 'target-acne', label: 'Acne & Breakouts', active: 'Salicylic Acid (BHA)' },
        { id: 'target-dryness', label: 'Dryness & Dehydration', active: 'Hyaluronic & Snail Mucin' },
        { id: 'target-spots', label: 'Dark Spots & Hyperpigmentation', active: 'Niacinamide & Viniferine' },
        { id: 'target-glow', label: 'Dullness & Lack of Glow', active: 'Fermented Rice & Vitamin C' },
        { id: 'target-redness', label: 'Redness & Sensitive Barrier', active: 'Centella & 5-Ceramides' },
        { id: 'target-aging', label: 'Fine Lines & Firmness', active: 'Retinal & Peptides' }
      ]
    }
  ];

  const QUIZ_CONCERN_MAP = {
    'target-acne': 'Acne & Breakouts',
    'target-dryness': 'Dryness & Dehydration',
    'target-spots': 'Pigmentation & Dark Spots',
    'target-glow': 'Dullness & Lack of Glow',
    'target-redness': 'Sensitive & Reactive Skin',
    'target-aging': 'Fine Lines & Firmness'
  };

  function getSelectedConcernLabels() {
    const mapped = (state.quiz.selectedConcerns || []).map(id => QUIZ_CONCERN_MAP[id]).filter(Boolean);
    if (mapped.length > 0) return mapped;
    return Array.isArray(state.user.concerns) && state.user.concerns.length > 0
      ? state.user.concerns
      : ['Dryness & Dehydration'];
  }

  function getPersonalizedRecommendations(skinTypeInput, concernLabelsInput) {
    const rawType = (skinTypeInput || state.user.skinType || 'Combination').toLowerCase();
    const skinKey = rawType.includes('dry') ? 'Dry'
      : rawType.includes('oily') ? 'Oily'
      : rawType.includes('sensitive') ? 'Sensitive'
      : rawType.includes('normal') ? 'Normal'
      : 'Combination';
    const concerns = (concernLabelsInput && concernLabelsInput.length > 0) ? concernLabelsInput : getSelectedConcernLabels();

    const skincareProducts = GLOWORA_DATA.products.filter(p =>
      !['Makeup', 'Haircare', 'Bodycare'].includes(p.category)
    );

    const scored = skincareProducts.map(prod => {
      let score = 0;
      const reasons = [];
      const pSkins = prod.skinTypes || [];
      const pConcerns = prod.concerns || [];

      if (pSkins.includes(skinKey)) {
        score += 4;
        reasons.push(`formulated for ${skinKey.toLowerCase()} skin`);
      } else if (pSkins.includes('All Skin Types')) {
        score += 2;
        reasons.push('balanced across all skin types');
      } else if (skinKey === 'Combination' && (pSkins.includes('Oily') || pSkins.includes('Normal') || pSkins.includes('Dehydrated'))) {
        score += 2;
        reasons.push('supports combination T-zone & cheek balance');
      }

      const matchedConcerns = concerns.filter(c =>
        pConcerns.some(pc => pc === c || (c === 'Pigmentation & Dark Spots' && pc === 'Uneven Skin Tone'))
      );
      if (matchedConcerns.length > 0) {
        score += matchedConcerns.length * 5;
        reasons.push(`targets ${matchedConcerns[0].toLowerCase()}`);
      }

      if ((skinKey === 'Sensitive' || skinKey === 'Dry') && !concerns.includes('Acne & Breakouts') && (prod.actives || []).some(a => /salicylic|bha/i.test(a))) {
        score -= 8;
      }

      const keyActives = (prod.actives || []).slice(0, 2).join(' & ');
      const reasonText = reasons.length > 0
        ? `Recommended because it is ${reasons.join(' and ')}${keyActives ? ` using ${keyActives}` : ''}.`
        : `Selected for daily ${prod.routineStep || prod.category} support${keyActives ? ` with ${keyActives}` : ''}.`;

      return { product: prod, score, reason: reasonText, matchedConcerns };
    });

    scored.sort((a, b) => (b.score - a.score) || (b.product.rating - a.product.rating));

    // Pick best product per core routine slot so regimen stays cohesive and non-redundant
    const preferredSlots = [
      ['Face Cleansers'],
      ['Toners & Mists'],
      ['Serums & Essences', 'Eye Care', 'Face Masks'],
      ['Moisturizers'],
      ['Sunscreens', 'Sunscreens (SPF)']
    ];

    const avoidList = Array.isArray(state.user.avoidIngredients)
      ? state.user.avoidIngredients.map(s => String(s).toLowerCase()).filter(Boolean)
      : [];
    const filteredScored = avoidList.length
      ? scored.filter(item => {
          const hay = [...(item.product.actives || []), ...(item.product.fullIngredients || []), item.product.name].join(' ').toLowerCase();
          return !avoidList.some(av => hay.includes(av));
        })
      : scored;

    const chosen = [];
    const chosenIds = new Set();
    preferredSlots.forEach(cats => {
      const bestForSlot = filteredScored.find(item => !chosenIds.has(item.product.id) && cats.includes(item.product.category));
      if (bestForSlot && bestForSlot.score > 0) {
        chosen.push(bestForSlot);
        chosenIds.add(bestForSlot.product.id);
      }
    });

    filteredScored.forEach(item => {
      if (chosen.length < 4 && !chosenIds.has(item.product.id)) {
        chosen.push(item);
        chosenIds.add(item.product.id);
      }
    });

    return chosen;
  }

  window.addRegimenToBag = function (idsCsv) {
    const ids = (idsCsv || '').split(',').filter(Boolean);
    if (ids.length === 0) return;
    ids.forEach(id => window.addToCart(id));
    window.openCart();
  };

  window.loadRecommendedIntoRoutine = function () {
    const recs = getPersonalizedRecommendations(state.user.skinType, getSelectedConcernLabels());
    const mapToStep = (item, idx) => {
      const p = item.product;
      const catLower = (p.category || '').toLowerCase();
      const stepLabel = catLower.includes('cleanser') ? 'Cleanse'
        : catLower.includes('toner') ? 'Balance'
        : catLower.includes('serum') ? 'Treat'
        : catLower.includes('moistur') ? 'Nourish'
        : catLower.includes('sunscreen') ? 'Defend'
        : p.routineStep || 'Treatment';
      return {
        step: `Step ${idx + 1}: ${stepLabel}`,
        category: p.routineStep || p.category,
        prodId: p.id,
        duration: catLower.includes('cleanser') ? '60s' : '45s',
        purpose: item.reason,
        usageNote: p.howToUse || 'Apply evenly according to layering order.',
        completed: false
      };
    };

    const amList = recs.map((r, i) => mapToStep(r, i));
    const pmList = recs.filter(r => !(r.product.category || '').includes('Sunscreen')).map((r, i) => mapToStep(r, i));
    if (amList.length > 0) state.amRoutine = amList;
    if (pmList.length > 0) state.pmRoutine = pmList;
    saveState();
    if (state.authUser) {
      window.switchView('dashboard', { tab: 'routine' });
    } else {
      window.switchView('dossier');
    }
    window.showToast('Personalized regimen saved to your profile!', '🧴');
  };

  window.setQuizStep = function (step) {
    state.quiz.step = step;
    saveState();
    renderSkinQuiz();
  };

  window.selectQuizOption = function (optId) {
    const qIndex = state.quiz.step - 1;
    if (qIndex === 0) state.quiz.feelAfterCleansing = optId;
    if (qIndex === 1) state.quiz.middayShine = optId;
    if (qIndex === 2) state.quiz.poreTexture = optId;
    if (qIndex === 3) state.quiz.reactivity = optId;
    saveState();
    renderSkinQuiz();
  };

  window.toggleQuizMulti = function (targetId) {
    const idx = state.quiz.selectedConcerns.indexOf(targetId);
    if (idx > -1) {
      state.quiz.selectedConcerns.splice(idx, 1);
    } else {
      if (state.quiz.selectedConcerns.length < 3) {
        state.quiz.selectedConcerns.push(targetId);
      } else {
        window.showToast('You can select up to 3 target concerns', 'ℹ️');
      }
    }
    saveState();
    renderSkinQuiz();
  };

  window.calculateSkinDiagnosis = function () {
    const votes = { Dry: 0, Oily: 0, Sensitive: 0, Combination: 0, Normal: 0 };

    if (state.quiz.feelAfterCleansing === 'tight') votes.Dry += 2;
    if (state.quiz.feelAfterCleansing === 'comfortable') votes.Normal += 2;
    if (state.quiz.feelAfterCleansing === 'tzone') votes.Combination += 2;
    if (state.quiz.feelAfterCleansing === 'oilyslick') votes.Oily += 2;
    if (state.quiz.feelAfterCleansing === 'stinging') votes.Sensitive += 3;

    if (state.quiz.middayShine === 'drymatte') votes.Dry += 2;
    if (state.quiz.middayShine === 'tzoneonly') votes.Combination += 2;
    if (state.quiz.middayShine === 'oilover') votes.Oily += 2;
    if (state.quiz.middayShine === 'flushing') votes.Sensitive += 2;

    if (state.quiz.poreTexture === 'invisible') votes.Dry += 1;
    if (state.quiz.poreTexture === 'mediumt') votes.Combination += 1;
    if (state.quiz.poreTexture === 'enlarged') votes.Oily += 1;
    if (state.quiz.poreTexture === 'sensitivepores') votes.Sensitive += 1;

    if (state.quiz.reactivity === 'reactive') votes.Sensitive += 3;
    if (state.quiz.reactivity === 'weatherdry') votes.Dry += 1;
    if (state.quiz.reactivity === 'breakout') votes.Oily += 1;
    if (state.quiz.reactivity === 'resilient') votes.Normal += 1;

    const sorted = Object.entries(votes).sort((a, b) => b[1] - a[1]);
    const winner = sorted[0][0];
    const typeLabelMap = {
      Dry: 'Dry Skin',
      Oily: 'Oily Skin',
      Sensitive: 'Sensitive Skin',
      Combination: 'Combination',
      Normal: 'Normal Skin'
    };
    const scoreMap = { Dry: 74, Oily: 84, Sensitive: 66, Combination: 82, Normal: 90 };

    const type = typeLabelMap[winner] || 'Combination';
    const score = scoreMap[winner] || 82;
    const concernLabels = getSelectedConcernLabels();

    state.quiz.diagnosedType = type;
    state.quiz.barrierScore = score;
    state.quiz.completedAt = new Date().toISOString();
    state.user.skinType = type;
    state.user.barrierScore = score;
    state.user.concerns = concernLabels;

    state.quiz.step = 6; // Result screen
    saveState();

    const navScore = document.getElementById('navBarrierScore');
    if (navScore) navScore.textContent = state.authUser ? score : 'Sign In';

    renderSkinQuiz();
    window.showToast(`Profile saved: ${type} (${concernLabels.length} target concerns)`, '✨');

    if (window.GloworaAPI) {
      window.GloworaAPI.profile.submitQuiz({
        feelAfterCleansing: state.quiz.feelAfterCleansing,
        middayShine: state.quiz.middayShine,
        poreTexture: state.quiz.poreTexture,
        reactivity: state.quiz.reactivity,
        selectedConcerns: state.quiz.selectedConcerns
      }).then(res => {
        if (res && res.diagnosis && state.authUser) {
          state.user.skinType = res.diagnosis.skinType;
          state.user.barrierScore = res.diagnosis.barrierScore;
          state.user.concerns = res.diagnosis.concerns;
          saveState();
        }
      }).catch(() => {});
    }
  };

  function renderSkinQuiz() {
    const container = document.getElementById('skinQuizContainer');
    if (!container) return;

    // Step 0: Welcome / Intro
    if (state.quiz.step === 0) {
      const hasSaved = Boolean(state.quiz.completedAt || state.quiz.feelAfterCleansing);
      const savedConcerns = getSelectedConcernLabels();
      container.innerHTML = `
        <div class="card-elevated" style="padding:clamp(2rem, 5vw, 4rem);text-align:center;">
          <span class="eyebrow">Biometric Skincare Diagnostic</span>
          <h1 style="font-size:clamp(2.1rem, 4vw, 3.2rem);margin:0.5rem 0 1rem;line-height:1.2;">Discover Your Skin's Unique Formulation Profile.</h1>
          <p style="color:var(--color-muted-brown);font-size:1.05rem;max-width:620px;margin:0 auto 2rem;line-height:1.7;">
            Every skin barrier is unique. Answer 5 focused skincare questions to identify your skin type, prioritize concerns, and unlock personalized product recommendations.
          </p>
          ${hasSaved ? `
            <div style="background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);padding:1.25rem 1.5rem;max-width:580px;margin:0 auto 2rem;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
              <div>
                <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);letter-spacing:0.06em;">Saved Skin Profile (${state.user.name})</div>
                <div style="font-size:1.05rem;font-weight:700;color:var(--color-deep-brown);margin-top:0.2rem;">${state.user.skinType} • Score ${state.user.barrierScore}/100</div>
                <div style="font-size:0.84rem;color:var(--color-muted-brown);margin-top:0.2rem;">Concerns: ${savedConcerns.join(', ')}</div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="window.switchView('dossier')">View Recommendations →</button>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:center;gap:1.25rem;margin-bottom:2.5rem;flex-wrap:wrap;">
            <div style="background:var(--color-cream);padding:1.2rem 1.5rem;border-radius:var(--radius-md);border:1px solid var(--color-warm-beige);min-width:155px;">
              <div style="font-size:1.6rem;margin-bottom:0.3rem;">⏱️</div>
              <div style="font-weight:700;font-size:0.95rem;">2 Minutes</div>
              <div style="font-size:0.78rem;color:var(--color-muted-brown);">5 Targeted Questions</div>
            </div>
            <div style="background:var(--color-cream);padding:1.2rem 1.5rem;border-radius:var(--radius-md);border:1px solid var(--color-warm-beige);min-width:155px;">
              <div style="font-size:1.6rem;margin-bottom:0.3rem;">🎯</div>
              <div style="font-weight:700;font-size:0.95rem;">Real Catalog Match</div>
              <div style="font-size:0.78rem;color:var(--color-muted-brown);">Why Each Formula Fits</div>
            </div>
            <div style="background:var(--color-cream);padding:1.2rem 1.5rem;border-radius:var(--radius-md);border:1px solid var(--color-warm-beige);min-width:155px;">
              <div style="font-size:1.6rem;margin-bottom:0.3rem;">📋</div>
              <div style="font-weight:700;font-size:0.95rem;">Saved Profile</div>
              <div style="font-size:0.78rem;color:var(--color-muted-brown);">Syncs to Routine & Account</div>
            </div>
          </div>
          <button class="btn btn-primary" style="padding:1.05rem 2.6rem;font-size:1.02rem;" onclick="window.setQuizStep(1)">${hasSaved ? 'Retake Skin Quiz →' : 'Start Skin Diagnostic →'}</button>
          <div style="margin-top:1.5rem;font-size:0.8rem;color:var(--color-muted-brown);">
            *This self-assessment guides cosmetic routine selection and is not a substitute for professional dermatological advice.
          </div>
        </div>
      `;
      return;
    }

    // Step 6: Result Screen
    if (state.quiz.step === 6) {
      const type = state.quiz.diagnosedType || state.user.skinType;
      const score = state.quiz.barrierScore || state.user.barrierScore;
      const concernLabels = getSelectedConcernLabels();
      const recommendations = getPersonalizedRecommendations(type, concernLabels);

      let explanation = "Your skin displays balanced hydration alongside mild T-zone oiliness. Focus on lightweight humectants and daily broad-spectrum UV protection.";
      let characteristics = ["Midday shine concentrated on forehead and nose", "Normal to slightly dehydrated cheeks", "Responds well to balanced humectants and niacinamide"];
      let activesList = ["96.3% Snail Mucin", "Niacinamide (Vitamin B3)", "Blue Hyaluronic Acid", "Rice & Grain Ferment"];

      if (type.includes('Dry')) {
        explanation = "Your skin exhibits lower surface sebum and reduced moisture retention. Prioritize biomimetic ceramides, humectants, and barrier-sealing moisturizers.";
        characteristics = ["Feels tight 30 minutes after washing", "Prone to dry patches in cool or air-conditioned air", "Quickly absorbs richer ceramide creams"];
        activesList = ["Ceramides (1, 3, 6-II)", "96.3% Snail Secretion Filtrate", "Hyaluronic Acid", "Fermented Rice Extracts"];
      } else if (type.includes('Oily')) {
        explanation = "Your skin produces higher surface sebum, increasing the likelihood of congested pores. Focus on lightweight pore-clearing actives and non-comedogenic hydration.";
        characteristics = ["Visible shine across T-zone and cheeks by midday", "More visible or congestion-prone pores", "Benefits from oil-soluble BHA and oil-balancing Niacinamide"];
        activesList = ["2% Salicylic Acid (BHA)", "Niacinamide + Zinc", "Featherlight Gel Moisturizers", "Weightless SPF 50+"];
      } else if (type.includes('Sensitive')) {
        explanation = "Your skin barrier is more reactive to friction, climate, or strong acids. Choose fragrance-free cleansers, soothing botanicals, and multi-ceramide recovery care.";
        characteristics = ["Prone to tingling, warmth, or visible redness", "Sensitive to high-strength exfoliating acids", "Thrives on calm, streamlined 4-step routines"];
        activesList = ["Centella Asiatica / Madecassoside", "5-Ceramide Complex", "Panthenol (Vitamin B5)", "Soothing Humectants"];
      }

      container.innerHTML = `
        <div class="card-elevated" style="padding:clamp(1.75rem, 4.5vw, 4rem);">
          <!-- Top Diagnosis Badge & Glow Score -->
          <div style="background:linear-gradient(135deg, var(--color-soft-peach) 0%, var(--color-blush-pink) 100%);padding:clamp(1.5rem, 3.5vw, 2.5rem);border-radius:var(--radius-modal);border:1px solid var(--color-warm-beige);margin-bottom:2.5rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1.5rem;">
            <div style="flex:1;min-width:240px;">
              <span class="eyebrow" style="color:var(--color-deep-brown);">SAVED TO ${state.user.name.toUpperCase()} PROFILE</span>
              <h1 style="font-size:clamp(2.1rem, 4vw, 3.2rem);margin:0.3rem 0 0.6rem;">${type}</h1>
              <p style="font-size:1.02rem;color:var(--color-deep-brown);max-width:560px;line-height:1.6;margin:0 0 0.8rem;">
                ${explanation}
              </p>
              <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                ${concernLabels.map(c => `<span class="badge" style="background:rgba(255,255,255,0.8);color:var(--color-deep-brown);font-size:0.78rem;padding:0.3rem 0.7rem;">Target: ${c}</span>`).join('')}
              </div>
            </div>
            <div style="background:var(--color-white);padding:1.3rem 1.8rem;border-radius:var(--radius-card);text-align:center;box-shadow:0 4px 18px rgba(56,40,36,0.08);min-width:155px;">
              <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);letter-spacing:0.08em;">Barrier Score</div>
              <div style="font-size:2.6rem;font-weight:800;color:var(--color-deep-brown);line-height:1.1;">${score}<span style="font-size:1.1rem;font-weight:500;color:var(--color-muted-brown);">/100</span></div>
              <div style="font-size:0.75rem;color:#2B4E36;font-weight:700;">Profile Saved ✓</div>
            </div>
          </div>

          <!-- Characteristics & Recommended Actives -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:1.75rem;margin-bottom:3rem;">
            <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-card);padding:1.75rem;">
              <span class="eyebrow" style="margin-bottom:0.5rem;">Key Skin Characteristics</span>
              <ul style="padding-left:1.2rem;margin:0;font-size:0.95rem;line-height:1.8;color:var(--color-muted-brown);">
                ${characteristics.map(c => `<li>${c}</li>`).join('')}
              </ul>
            </div>
            <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-card);padding:1.75rem;">
              <span class="eyebrow" style="margin-bottom:0.5rem;">Beneficial Active Ingredients</span>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.8rem;">
                ${activesList.map(a => `<span class="badge badge-peach" style="font-size:0.84rem;padding:0.4rem 0.8rem;">${a}</span>`).join('')}
              </div>
            </div>
          </div>

          <!-- Curated Product Suggestions -->
          <div style="margin-bottom:3rem;">
            <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:1.8rem;flex-wrap:wrap;gap:1rem;">
              <div>
                <span class="eyebrow">Catalog Formulation Match</span>
                <h2 style="font-size:clamp(1.6rem, 3vw, 2.2rem);margin:0;">Recommended for ${type}</h2>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="window.switchView('dossier')">View Full Dossier & Routine Plan →</button>
            </div>

            <div class="product-marketplace-grid">
              ${recommendations.slice(0, 4).map(({ product: prod, reason }) => {
                const isWished = state.wishlist.includes(prod.id);
                return `
                  <div class="product-marketplace-card">
                    <div class="product-img-box" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">
                      <img src="${prod.image}" alt="${prod.name}">
                      <span class="product-tag-discount" style="background:var(--color-soft-peach);color:var(--color-deep-brown);">${prod.routineStep || prod.category}</span>
                      <button class="product-wishlist-icon ${isWished ? 'active' : ''}" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')">${isWished ? '❤️' : '♡'}</button>
                    </div>
                    <div class="product-info-box">
                      <div class="product-brand-tag">${prod.brandName}</div>
                      <h4 class="product-title-h4" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">${prod.name}</h4>
                      <p style="font-size:0.8rem;color:var(--color-muted-brown);line-height:1.45;margin:0.35rem 0 0.75rem;">${reason}</p>
                      <div class="product-price-row">
                        <span class="current-price">$${Number(prod.price).toFixed(2)}</span>
                        <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}')">+ Add to Bag</button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- CTAs & Disclaimer -->
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;padding-top:1.8rem;border-top:1px solid var(--color-warm-beige);">
            <button class="btn btn-secondary" onclick="window.setQuizStep(1)">🔄 Retake Quiz</button>
            <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
              <button class="btn btn-primary" onclick="window.switchView('dossier')">Explore Personalized Recommendations →</button>
            </div>
          </div>
          <div style="margin-top:1.75rem;font-size:0.78rem;color:var(--color-muted-brown);text-align:center;">
            Disclaimer: This self-assessment assists with cosmetic product selection and does not diagnose medical skin conditions.
          </div>
        </div>
      `;
      return;
    }

    // Step 1 to 5: Questions Flow
    const qIndex = state.quiz.step - 1;
    const currentQ = quizQuestions[qIndex];
    const isLastStep = state.quiz.step === 5;
    const progressPercent = Math.round((state.quiz.step / 5) * 100);

    let canContinue = false;
    if (qIndex === 0) canContinue = Boolean(state.quiz.feelAfterCleansing);
    if (qIndex === 1) canContinue = Boolean(state.quiz.middayShine);
    if (qIndex === 2) canContinue = Boolean(state.quiz.poreTexture);
    if (qIndex === 3) canContinue = Boolean(state.quiz.reactivity);
    if (qIndex === 4) canContinue = state.quiz.selectedConcerns.length > 0;

    let selectedVal = '';
    if (qIndex === 0) selectedVal = state.quiz.feelAfterCleansing;
    if (qIndex === 1) selectedVal = state.quiz.middayShine;
    if (qIndex === 2) selectedVal = state.quiz.poreTexture;
    if (qIndex === 3) selectedVal = state.quiz.reactivity;

    container.innerHTML = `
      <div class="card-elevated" style="padding:clamp(1.75rem, 4.5vw, 3.75rem);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.25rem;gap:1rem;">
          <span class="eyebrow" style="margin:0;">Dear Skin Skin Diagnostic Lab</span>
          <span style="font-weight:800;font-size:0.88rem;color:var(--color-muted-rose);letter-spacing:0.05em;">Step 0${state.quiz.step} of 05 (${progressPercent}%)</span>
        </div>

        <!-- Progress Bar -->
        <div role="progressbar" aria-valuenow="${progressPercent}" aria-valuemin="0" aria-valuemax="100" style="width:100%;height:7px;background:var(--color-cream);border-radius:var(--radius-pill);margin-bottom:2.2rem;overflow:hidden;border:1px solid var(--color-warm-beige);">
          <div style="height:100%;width:${progressPercent}%;background:linear-gradient(90deg, var(--color-muted-rose), var(--color-deep-brown));transition:width 0.35s ease;"></div>
        </div>

        <h2 style="font-size:clamp(1.6rem, 3.2vw, 2.35rem);margin:0 0 0.6rem;line-height:1.25;">${currentQ.title}</h2>
        <p style="color:var(--color-muted-brown);font-size:1rem;line-height:1.6;margin-bottom:2rem;">${currentQ.desc}</p>

        <!-- Options Grid -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:1rem;margin-bottom:2.5rem;">
          ${currentQ.options.map(opt => {
            const isSelected = currentQ.multi ? state.quiz.selectedConcerns.includes(opt.id) : selectedVal === opt.id;
            return `
              <button
                type="button"
                class="quiz-choice-card"
                aria-pressed="${isSelected}"
                style="text-align:left;background:${isSelected ? 'var(--color-soft-peach)' : 'var(--color-white)'};border:2px solid ${isSelected ? 'var(--color-deep-brown)' : 'var(--color-warm-beige)'};border-radius:var(--radius-lg);padding:1.35rem;cursor:pointer;transition:all 0.2s ease;box-shadow:var(--shadow-subtle);"
                onclick="${currentQ.multi ? `window.toggleQuizMulti('${opt.id}')` : `window.selectQuizOption('${opt.id}')`}"
              >
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.7rem;">
                  <span style="font-size:1.5rem;">${opt.icon || '✨'}</span>
                  <span style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">${opt.indicator || opt.active}</span>
                </div>
                <div style="font-weight:700;font-size:1.02rem;color:var(--color-deep-brown);margin-bottom:0.25rem;">${opt.label}</div>
                <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.8rem;color:var(--color-muted-brown);">
                  <span>${isSelected ? '✓ Selected' : 'Tap to select'}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Controls: Previous & Next -->
        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--color-warm-beige);padding-top:1.6rem;flex-wrap:wrap;gap:1rem;">
          <button class="btn btn-secondary" onclick="window.setQuizStep(${state.quiz.step - 1})">← Previous Step</button>
          ${isLastStep ? `
            <button class="btn btn-primary" ${!canContinue ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''} onclick="window.calculateSkinDiagnosis()">Complete & View Skin Profile →</button>
          ` : `
            <button class="btn btn-primary" ${!canContinue ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''} onclick="window.setQuizStep(${state.quiz.step + 1})">Next Step →</button>
          `}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 10. PERSONALIZED RECOMMENDATIONS (DOSSIER) (Milestone 3 Module 2)
  // ==========================================================================
  function renderDossier() {
    const container = document.getElementById('dossierContent');
    if (!container) return;
    const skinType = state.user.skinType || 'Combination Dehydrated';
    const barrierScore = state.user.barrierScore || 82;
    const concernLabels = getSelectedConcernLabels();
    const recommendations = getPersonalizedRecommendations(skinType, concernLabels);
    const regimenIdsCsv = recommendations.map(r => r.product.id).join(',');

    container.innerHTML = `
      <!-- Top Profile Match Banner -->
      <div style="background:var(--color-soft-peach);border-radius:var(--radius-modal);padding:clamp(2rem, 5vw, 3.8rem);margin-bottom:3rem;border:1px solid var(--color-warm-beige);">
        <nav style="display:flex;gap:0.5rem;font-size:0.82rem;color:var(--color-muted-rose);font-weight:700;margin-bottom:0.8rem;text-transform:uppercase;">
          <a href="#" onclick="event.preventDefault(); window.switchView('storefront');" style="color:inherit;text-decoration:none;">Home</a>
          <span>›</span>
          <a href="#" onclick="event.preventDefault(); window.switchView('quiz');" style="color:inherit;text-decoration:none;">Skin Finder</a>
          <span>›</span>
          <span style="color:var(--color-deep-brown);">Personalized Recommendations</span>
        </nav>
        <span class="eyebrow" style="color:var(--color-deep-brown);">PERSONALIZED FORMULATION RECOMMENDATIONS</span>
        <h1 style="font-size:clamp(2rem, 4vw, 3.2rem);margin:0.4rem 0 0.8rem;line-height:1.2;">Curated Regimen for ${state.user.name}</h1>
        <p style="font-size:1.05rem;color:var(--color-deep-brown);margin-bottom:1rem;">
          Diagnosed Skin Type: <strong>${skinType}</strong> • Barrier Score: <strong>${barrierScore}/100</strong>
        </p>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.6rem;">
          ${concernLabels.map(c => `<span class="badge" style="background:rgba(255,255,255,0.85);color:var(--color-deep-brown);padding:0.35rem 0.75rem;">${c}</span>`).join('')}
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-primary" onclick="window.addRegimenToBag('${regimenIdsCsv}')">
            Add Recommended Regimen to Bag (${recommendations.length} Items) →
          </button>
          <button class="btn btn-secondary" onclick="window.switchView('quiz')">Update Skin Quiz</button>
        </div>
      </div>

      <!-- Regimen Breakdown -->
      <div style="margin-bottom:3rem;">
        <div style="margin-bottom:2rem;">
          <span class="eyebrow">Matched From Dear Skin Catalog</span>
          <h2>Why Each Formulation Fits Your Profile</h2>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(270px, 1fr));gap:1.8rem;">
          ${recommendations.map(({ product: prod, reason }, idx) => {
            const isWished = state.wishlist.includes(prod.id);
            return `
              <div class="card-elevated" style="padding:1.75rem;display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
                    <span class="badge badge-peach" style="font-weight:800;">Step 0${idx + 1} • ${prod.routineStep || prod.category}</span>
                    <button class="product-wishlist-icon ${isWished ? 'active' : ''}" style="position:static;" onclick="window.toggleWishlist('${prod.id}')">${isWished ? '❤️' : '♡'}</button>
                  </div>
                  <div style="height:220px;border-radius:var(--radius-sm);overflow:hidden;margin-bottom:1.1rem;background:#FAF4EE;border:1px solid var(--color-warm-beige);cursor:pointer;" onclick="window.switchView('pdp', {productId:'${prod.id}'})">
                    <img src="${prod.image}" alt="${prod.name}" style="width:100%;height:100%;object-fit:cover;">
                  </div>
                  <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">${prod.brandName} • ★ ${prod.rating}</div>
                  <h3 style="font-size:1.18rem;margin:0.25rem 0 0.65rem;cursor:pointer;" onclick="window.switchView('pdp', {productId:'${prod.id}'})">${prod.name}</h3>
                  <div style="background:var(--color-cream);padding:0.9rem;border-radius:var(--radius-sm);margin-bottom:1rem;border:1px solid var(--color-warm-beige);">
                    <div style="font-size:0.74rem;font-weight:800;text-transform:uppercase;color:var(--color-deep-brown);margin-bottom:0.25rem;">Why it's recommended:</div>
                    <div style="font-size:0.85rem;color:var(--color-muted-brown);line-height:1.5;">${reason}</div>
                  </div>
                  <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:1.1rem;">
                    ${(prod.actives || []).slice(0, 3).map(a => `<span class="badge" style="background:var(--color-white);font-size:0.74rem;border:1px solid var(--color-warm-beige);">${a}</span>`).join('')}
                  </div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:1rem;border-top:1px solid var(--color-warm-beige);gap:0.6rem;">
                  <div style="font-size:1.25rem;font-weight:800;color:var(--color-deep-brown);">$${Number(prod.price).toFixed(2)}</div>
                  <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}')">+ Add to Bag</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 11. SKINCARE ROUTINE BUILDER & DAILY TRACKER (Milestone 3 Modules 4 & 5)
  // ==========================================================================
  function getLayeringWeight(categoryText) {
    const c = (categoryText || '').toLowerCase();
    if (c.includes('cleanser')) return 1;
    if (c.includes('toner') || c.includes('exfoliant') || c.includes('mist')) return 2;
    if (c.includes('serum') || c.includes('essence') || c.includes('treatment')) return 3;
    if (c.includes('eye') || c.includes('mask')) return 4;
    if (c.includes('moistur') || c.includes('cream')) return 5;
    if (c.includes('sunscreen') || c.includes('spf')) return 6;
    if (c.includes('lip')) return 7;
    return 4;
  }

  function syncRoutinePeriodToBackend(period) {
    if (state.authUser && window.GloworaAPI) {
      const items = (period === 'pm' ? state.pmRoutine : state.amRoutine).map(i => ({
        prodId: i.prodId,
        step: i.step,
        duration: i.duration,
        purpose: i.purpose,
        usageNote: i.usageNote
      }));
      window.GloworaAPI.routines.replace(period, items).catch(err => {
        window.showToast(err.message, '⚠️');
      });
    }
  }

  window.addProductToRoutine = function (prodId, tab) {
    const targetTab = tab || state.activeRoutineTab || 'am';
    const routine = targetTab === 'am' ? state.amRoutine : state.pmRoutine;
    const prod = GLOWORA_DATA.products.find(p => p.id === prodId);
    if (!prod) return;

    if (routine.some(item => item.prodId === prodId)) {
      window.showToast(`"${prod.name}" is already in your ${targetTab.toUpperCase()} routine`, 'ℹ️');
      return;
    }

    const newItem = {
      step: prod.routineStep || prod.category,
      category: prod.routineStep || prod.category,
      prodId: prod.id,
      duration: (prod.category || '').toLowerCase().includes('cleanser') ? '60s' : '45s',
      purpose: prod.subtitle || prod.description,
      usageNote: prod.howToUse || 'Apply evenly according to layering sequence.',
      completed: false
    };

    const insertWeight = getLayeringWeight(`${prod.category} ${prod.routineStep}`);
    let insertIdx = routine.findIndex(existing => {
      const exProd = GLOWORA_DATA.products.find(p => p.id === existing.prodId);
      const exWeight = getLayeringWeight(`${exProd ? exProd.category : ''} ${existing.category}`);
      return exWeight > insertWeight;
    });
    if (insertIdx === -1) insertIdx = routine.length;

    routine.splice(insertIdx, 0, newItem);
    saveState();
    syncRoutinePeriodToBackend(targetTab);
    if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
    window.showToast(`Added "${prod.name}" to ${targetTab.toUpperCase()} Routine (Step 0${insertIdx + 1})`, '🧴');
  };

  window.addAllRoutineToBag = function (tab) {
    const routine = tab === 'am' ? state.amRoutine : state.pmRoutine;
    if (!routine || routine.length === 0) {
      window.showToast('Add at least one product to this routine first', '⚠️');
      return;
    }
    routine.forEach(item => {
      if (item.prodId) window.addToCart(item.prodId);
    });
    window.openCart();
  };

  window.clearRoutineList = function (tab) {
    if (tab === 'am') state.amRoutine = [];
    else state.pmRoutine = [];
    saveState();
    syncRoutinePeriodToBackend(tab);
    if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
    window.showToast(`Cleared ${tab.toUpperCase()} routine steps`, '🗑️');
  };

  window.resetRoutineToDefault = function (tab) {
    if (tab === 'am') state.amRoutine = defaultAmRoutine.map(s => ({ ...s, completed: false }));
    else state.pmRoutine = defaultPmRoutine.map(s => ({ ...s, completed: false }));
    saveState();
    syncRoutinePeriodToBackend(tab);
    if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
    window.showToast(`Restored recommended ${tab.toUpperCase()} routine`, '✨');
  };

  window.resetDailyRoutineChecks = function () {
    state.amRoutine.forEach(s => { s.completed = false; });
    state.pmRoutine.forEach(s => { s.completed = false; });
    saveState();
    if (state.authUser && window.GloworaAPI) {
      window.GloworaAPI.routines.updateTracking({ date: state.routineTrackerDate, resetAll: true }).catch(() => {});
    }
    if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
    window.showToast('Daily progress reset for a fresh routine', '🔄');
  };

  window.reorderRoutineStep = function (index, direction, tab) {
    const routine = tab === 'am' ? state.amRoutine : state.pmRoutine;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= routine.length) return;
    const temp = routine[index];
    routine[index] = routine[targetIdx];
    routine[targetIdx] = temp;
    saveState();
    syncRoutinePeriodToBackend(tab);
    if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
    window.showToast('Regimen step reordered', '↕️');
  };

  window.removeRoutineStep = function (index, tab) {
    const routine = tab === 'am' ? state.amRoutine : state.pmRoutine;
    routine.splice(index, 1);
    saveState();
    syncRoutinePeriodToBackend(tab);
    if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
    window.showToast('Step removed from routine', '🗑️');
  };

  window.toggleRoutineStepCompleted = function (index, tab) {
    const routine = tab === 'am' ? state.amRoutine : state.pmRoutine;
    if (routine[index]) {
      routine[index].completed = !routine[index].completed;
      saveState();
      if (state.authUser && window.GloworaAPI) {
        window.GloworaAPI.routines.updateTracking({
          date: state.routineTrackerDate,
          period: tab,
          productId: routine[index].prodId,
          completed: routine[index].completed
        }).then(res => {
          if (res && Array.isArray(res.history)) state.routineHistory = res.history;
        }).catch(() => {});
      }
      if (state.activeView === 'dashboard') renderDashboard(state.dashboardTab);
      if (routine[index].completed) {
        window.showToast('Step completed! Progress saved.', '✅');
      }
    }
  };

  window.saveRoutineLocally = function () {
    saveState();
    syncRoutinePeriodToBackend('am');
    syncRoutinePeriodToBackend('pm');
    window.showToast(
      state.authUser
        ? `AM (${state.amRoutine.length}) & PM (${state.pmRoutine.length}) routines saved to your account!`
        : `AM (${state.amRoutine.length}) & PM (${state.pmRoutine.length}) routines saved locally! Sign in to sync across devices.`,
      '💾'
    );
  };

  function getRoutineProgressStats() {
    const amTotal = state.amRoutine.length;
    const pmTotal = state.pmRoutine.length;
    const amDone = state.amRoutine.filter(s => s.completed).length;
    const pmDone = state.pmRoutine.filter(s => s.completed).length;
    const total = amTotal + pmTotal;
    const done = amDone + pmDone;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return { amTotal, pmTotal, amDone, pmDone, total, done, percent };
  }

  function renderRoutineTrackerHtml(showBuilderButton = true) {
    const stats = getRoutineProgressStats();

    if (stats.total === 0) {
      return `
        <div class="card-elevated" style="padding:3.5rem 2rem;text-align:center;">
          <div style="font-size:2.6rem;margin-bottom:0.8rem;">🧴</div>
          <h3 style="font-size:1.6rem;margin:0 0 0.6rem;">No Routine Steps Configured Yet</h3>
          <p style="color:var(--color-muted-brown);max-width:480px;margin:0 auto 1.6rem;line-height:1.6;">
            Create your morning and evening routines by adding formulations from the Dear Skin catalog, or load recommendations matched to your skin profile.
          </p>
          <div style="display:flex;justify-content:center;gap:0.85rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" onclick="window.switchView('shop', {reset:true})">Explore Skincare Catalog</button>
            <button type="button" class="btn btn-secondary" onclick="window.loadRecommendedIntoRoutine()">Load Recommended Regimen</button>
          </div>
        </div>
      `;
    }

    const renderTrackList = (list, tabKey, emptyTitle) => {
      if (list.length === 0) {
        return `
          <div style="padding:2rem 1.25rem;text-align:center;background:var(--color-cream);border:1px dashed var(--color-warm-beige);border-radius:var(--radius-sm);">
            <p style="margin:0 0 0.9rem;font-size:0.9rem;color:var(--color-muted-brown);">${emptyTitle}</p>
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.switchView('shop', {reset:true})">Browse Skincare Catalog →</button>
          </div>
        `;
      }
      return `
        <div style="display:flex;flex-direction:column;gap:0.75rem;">
          ${list.map((item, idx) => {
            const p = GLOWORA_DATA.products.find(prod => prod.id === item.prodId);
            const usage = item.usageNote || (p && p.howToUse) || item.purpose;
            const isDone = Boolean(item.completed);
            return `
              <label style="display:flex;align-items:flex-start;gap:0.85rem;padding:0.9rem 1rem;border-radius:var(--radius-sm);background:${isDone ? 'var(--color-cream)' : 'var(--color-white)'};border:1px solid ${isDone ? 'var(--status-synergy-border)' : 'var(--color-warm-beige)'};cursor:pointer;transition:all 0.2s ease;">
                <input type="checkbox" ${isDone ? 'checked' : ''} style="margin-top:0.2rem;width:18px;height:18px;accent-color:var(--color-deep-brown);flex-shrink:0;" onchange="window.toggleRoutineStepCompleted(${idx}, '${tabKey}')">
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.2rem;">
                    <span style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">Step 0${idx + 1} • ${item.category}</span>
                    <span class="badge" style="font-size:0.7rem;padding:0.15rem 0.55rem;background:${isDone ? 'var(--status-synergy-bg)' : 'var(--color-soft-peach)'};color:${isDone ? 'var(--status-synergy-ink)' : 'var(--color-deep-brown)'};">
                      ${isDone ? '✓ Completed' : 'Pending'}
                    </span>
                  </div>
                  <div style="font-weight:700;font-size:0.95rem;color:var(--color-deep-brown);${isDone ? 'text-decoration:line-through;opacity:0.7;' : ''}">${p ? p.name : item.step}</div>
                  <div style="font-size:0.79rem;color:var(--color-muted-brown);margin-top:0.2rem;line-height:1.4;">${usage}</div>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      `;
    };

    return `
      <!-- Daily Progress Summary Card -->
      <div class="card-elevated" style="padding:1.75rem 2rem;margin-bottom:2rem;background:linear-gradient(135deg, var(--color-cream) 0%, var(--color-blush-pink) 100%);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1rem;">
          <div>
            <span class="eyebrow" style="margin-bottom:0.2rem;color:var(--color-deep-brown);">Daily Routine Progress (${state.routineTrackerDate})</span>
            <h3 style="margin:0;font-size:1.45rem;">${stats.done} of ${stats.total} Daily Steps Completed (${stats.percent}%)</h3>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
            <span class="badge" style="background:var(--color-white);color:var(--color-deep-brown);">☀️ AM: ${stats.amDone}/${stats.amTotal}</span>
            <span class="badge" style="background:var(--color-white);color:var(--color-deep-brown);">🌙 PM: ${stats.pmDone}/${stats.pmTotal}</span>
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.resetDailyRoutineChecks()" style="padding:0.35rem 0.85rem;font-size:0.78rem;">Reset Day</button>
          </div>
        </div>
        <div role="progressbar" aria-valuenow="${stats.percent}" aria-valuemin="0" aria-valuemax="100" style="width:100%;height:10px;background:rgba(255,255,255,0.85);border-radius:var(--radius-pill);overflow:hidden;border:1px solid var(--color-warm-beige);">
          <div style="height:100%;width:${stats.percent}%;background:var(--color-deep-brown);transition:width 0.35s ease;"></div>
        </div>
        ${state.routineHistory && state.routineHistory.length > 0 ? `
          <div style="margin-top:0.9rem;display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
            <span style="font-size:0.74rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">Tracking History:</span>
            ${state.routineHistory.slice(0, 5).map(h => `
              <span class="badge" style="background:rgba(255,255,255,0.85);color:var(--color-deep-brown);font-size:0.72rem;">${h.track_date}: ${h.completed_steps} step(s)</span>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- AM & PM Checklists -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:1.75rem;">
        <div class="card-elevated" style="padding:1.6rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <h3 style="margin:0;font-size:1.25rem;">☀️ Morning Routine (AM)</h3>
            <span style="font-size:0.8rem;font-weight:700;color:var(--color-muted-rose);">${stats.amDone}/${stats.amTotal} Done</span>
          </div>
          ${renderTrackList(state.amRoutine, 'am', 'No Morning (AM) steps added yet.')}
        </div>
        <div class="card-elevated" style="padding:1.6rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <h3 style="margin:0;font-size:1.25rem;">🌙 Evening Routine (PM)</h3>
            <span style="font-size:0.8rem;font-weight:700;color:var(--color-muted-rose);">${stats.pmDone}/${stats.pmTotal} Done</span>
          </div>
          ${renderTrackList(state.pmRoutine, 'pm', 'No Evening (PM) steps added yet.')}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 12. MY SKINCARE SANCTUARY DASHBOARD (Milestone 2 Requirement 10)
  // ==========================================================================
  window.switchDashTab = function (tabName) {
    if (!state.authUser) {
      switchView('auth');
      window.showToast('Please sign in to access your My Account sanctuary.', '🔒');
      return;
    }
    state.dashboardTab = tabName;
    document.querySelectorAll('.dash-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.dashTab === tabName);
    });
    renderDashboard(tabName);
  };

  function renderDashboard(activeTab = 'overview') {
    const container = document.getElementById('dashboardTabContent');
    if (!container) return;
    if (!state.authUser) {
      container.innerHTML = '';
      switchView('auth');
      return;
    }
    state.dashboardTab = activeTab === 'routine' ? 'overview' : activeTab;

    // 1. Overview Tab
    if (state.dashboardTab === 'overview') {
      container.innerHTML = `
        <div>
          <!-- Profile Greeting Bar -->
          <div style="background:linear-gradient(135deg, var(--color-soft-peach) 0%, var(--color-blush-pink) 100%);border-radius:var(--radius-modal);padding:2.5rem;border:1px solid var(--color-warm-beige);margin-bottom:2.5rem;">
            <span class="eyebrow" style="color:var(--color-deep-brown);">The Glow Sanctuary</span>
            <h1 style="font-size:2.8rem;margin:0.2rem 0 0.5rem;">Welcome back, ${state.user.name}.</h1>
            <p style="margin:0;color:var(--color-deep-brown);font-size:1rem;">
              Skin Type: <strong>${state.user.skinType}</strong> • Day ${state.user.streak} Radiance Streak 🔥
            </p>
          </div>

          <!-- Quick Access Cards Grid -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:1.5rem;margin-bottom:2.5rem;">
            <div class="card-elevated" style="padding:1.6rem;cursor:pointer;" onclick="window.switchDashTab('orders')">
              <div style="font-size:1.8rem;margin-bottom:0.4rem;">📦</div>
              <h3 style="font-size:1.15rem;margin:0 0 0.2rem;">Recent Orders</h3>
              <p style="font-size:0.85rem;color:var(--color-muted-brown);margin:0;">${(state.orders || []).length} order${(state.orders || []).length === 1 ? '' : 's'}</p>
            </div>
            <div class="card-elevated" style="padding:1.6rem;cursor:pointer;" onclick="window.switchDashTab('wishlist')">
              <div style="font-size:1.8rem;margin-bottom:0.4rem;">♡</div>
              <h3 style="font-size:1.15rem;margin:0 0 0.2rem;">Saved Wishlist</h3>
              <p style="font-size:0.85rem;color:var(--color-muted-brown);margin:0;">${state.wishlist.length} formulations saved</p>
            </div>
            <div class="card-elevated" style="padding:1.6rem;cursor:pointer;" onclick="window.switchDashTab('recommendations')">
              <div style="font-size:1.8rem;margin-bottom:0.4rem;">🎯</div>
              <h3 style="font-size:1.15rem;margin:0 0 0.2rem;">Regimen Match</h3>
              <p style="font-size:0.85rem;color:var(--color-muted-brown);margin:0;">Personalized dossier</p>
            </div>
          </div>
        </div>
      `;
    }

    // 2. My Profile Tab
    else if (activeTab === 'profile') {
      container.innerHTML = `
        <div class="card-elevated" style="padding:2.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem;">
            <div>
              <span class="eyebrow">User Profile Summary</span>
              <h2 style="font-size:2.2rem;margin:0;">Member Profile</h2>
            </div>
            ${state.authUser ? `<button type="button" class="btn btn-secondary btn-sm" onclick="window.openLogoutConfirm()">Log Out</button>` : `<button class="btn btn-primary btn-sm" onclick="window.openAuthModal('signin')">Sign In</button>`}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:1.5rem;margin-bottom:2rem;">
            <div>
              <label style="font-size:0.8rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.4rem;">Full Name</label>
              <div style="font-size:1.1rem;font-weight:600;">${state.user.name}</div>
            </div>
            <div>
              <label style="font-size:0.8rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.4rem;">Email Address</label>
              <div style="font-size:1.1rem;font-weight:600;">${state.user.email}</div>
            </div>
            <div>
              <label style="font-size:0.8rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.4rem;">Diagnosed Skin Type</label>
              <div style="font-size:1.1rem;font-weight:600;">${state.user.skinType}</div>
            </div>
            <div>
              <label style="font-size:0.8rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.4rem;">Loyalty Rewards Points</label>
              <div style="font-size:1.1rem;font-weight:600;color:var(--color-deep-brown);">${state.user.loyaltyPoints} Glow Points</div>
            </div>
          </div>
          <div style="display:flex;gap:0.8rem;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" onclick="window.switchDashTab('settings')">Edit Account Details →</button>
            <button class="btn btn-secondary btn-sm" onclick="window.switchDashTab('skin-profile')">Edit Skin Preferences →</button>
          </div>
          ${Array.isArray(state.userRewards) && state.userRewards.length > 0 ? `
            <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--color-warm-beige);">
              <span class="eyebrow" style="margin-bottom:0.4rem;">Saved Spin &amp; Win Rewards</span>
              <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:0.9rem;margin-top:0.75rem;">
                ${state.userRewards.map(r => `
                  <div style="background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-sm);padding:1rem;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.3rem;">
                      <strong style="color:var(--color-deep-brown);">${r.prizeName}</strong>
                      <span class="badge badge-peach" style="font-size:0.7rem;">${r.status}</span>
                    </div>
                    <div style="font-family:monospace;font-weight:700;font-size:0.88rem;color:var(--color-muted-rose);margin-bottom:0.35rem;">${r.couponCode}</div>
                    <div style="font-size:0.76rem;color:var(--color-muted-brown);">Claimed ${String(r.claimedAt || '').slice(0, 10)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // 3. My Skin Profile Tab (Editable Skin Type, Concerns & Ingredient Preferences)
    else if (activeTab === 'skin-profile') {
      const currentConcerns = Array.isArray(state.user.concerns) ? state.user.concerns : getSelectedConcernLabels();
      const allConcernOptions = ['Acne & Breakouts', 'Dryness & Dehydration', 'Pigmentation & Dark Spots', 'Uneven Skin Tone', 'Dullness & Lack of Glow', 'Sensitive & Reactive Skin', 'Fine Lines & Firmness'];
      const avoidCurrent = Array.isArray(state.user.avoidIngredients) ? state.user.avoidIngredients.join(', ') : '';
      const prefCurrent = Array.isArray(state.user.ingredientPreferences) ? state.user.ingredientPreferences.join(', ') : '';

      container.innerHTML = `
        <div class="card-elevated" style="padding:2.2rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;flex-wrap:wrap;gap:1rem;">
            <div>
              <span class="eyebrow">Dermal Profile & Skin Preferences</span>
              <h2 style="font-size:2.1rem;margin:0;">My Skin Health Profile</h2>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.switchView('quiz')">Retake Skin Quiz 🔄</button>
          </div>

          <form onsubmit="event.preventDefault(); window.saveSkinPreferencesForm();" style="display:flex;flex-direction:column;gap:1.25rem;">
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:1rem;">
              <div>
                <label style="font-size:0.78rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.35rem;">Skin Type</label>
                <select id="profSkinType" style="width:100%;padding:0.8rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);background:var(--color-white);">
                  ${['Dry Skin', 'Oily Skin', 'Combination', 'Sensitive Skin', 'Normal Skin'].map(st =>
                    `<option value="${st}" ${(state.user.skinType || '').toLowerCase().includes(st.split(' ')[0].toLowerCase()) ? 'selected' : ''}>${st}</option>`
                  ).join('')}
                </select>
              </div>
              <div>
                <label style="font-size:0.78rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.35rem;">Preferred Ingredients (Comma Separated)</label>
                <input id="profPrefIngs" value="${prefCurrent}" placeholder="e.g. Niacinamide, Ceramides, Snail" style="width:100%;padding:0.8rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
              </div>
              <div>
                <label style="font-size:0.78rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.35rem;">Ingredients to Exclude</label>
                <input id="profAvoidIngs" value="${avoidCurrent}" placeholder="e.g. Salicylic Acid, Retinol" style="width:100%;padding:0.8rem;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-sm);">
              </div>
            </div>

            <div>
              <label style="font-size:0.78rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.5rem;">Target Skin Concerns</label>
              <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
                ${allConcernOptions.map(c => `
                  <label style="display:inline-flex;align-items:center;gap:0.4rem;padding:0.45rem 0.85rem;border:1px solid var(--color-warm-beige);border-radius:var(--radius-pill);background:var(--color-cream);font-size:0.84rem;cursor:pointer;">
                    <input type="checkbox" class="prof-concern-chk" value="${c}" ${currentConcerns.includes(c) ? 'checked' : ''} style="accent-color:var(--color-deep-brown);">
                    <span>${c}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <div style="display:flex;gap:0.9rem;flex-wrap:wrap;padding-top:0.5rem;">
              <button type="submit" class="btn btn-primary btn-sm">Save Skin Preferences</button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="window.switchView('dossier')">View Personalized Recommendations →</button>
            </div>
          </form>
        </div>
      `;
    }

    // 4. My Orders Tab
    else if (activeTab === 'orders') {
      const orders = (state.orders && state.orders.length > 0) ? state.orders : (GLOWORA_DATA.mockOrders || []);
      container.innerHTML = `
        <div>
          <div style="margin-bottom:2rem;">
            <span class="eyebrow">Order History</span>
            <h2 style="font-size:2.2rem;margin:0;">My Marketplace Orders (${orders.length})</h2>
          </div>
          ${orders.length === 0 ? `
            <div class="card-elevated" style="padding:3rem;text-align:center;">
              <p style="color:var(--color-muted-brown);margin-bottom:1.2rem;">You haven't placed any orders yet.</p>
              <button class="btn btn-primary btn-sm" onclick="window.switchView('shop', {reset:true})">Browse Products</button>
            </div>
          ` : `
            <div style="display:flex;flex-direction:column;gap:1.5rem;">
              ${orders.map(order => `
                <div class="card-elevated" style="padding:2rem;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.2rem;border-bottom:1px solid var(--color-warm-beige);padding-bottom:1rem;flex-wrap:wrap;gap:0.8rem;">
                    <div>
                      <span style="font-weight:800;font-size:1.05rem;">Order #${order.id}</span>
                      <span style="color:var(--color-muted-brown);font-size:0.88rem;margin-left:0.6rem;">• ${order.date}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">
                      <span class="badge badge-peach" style="font-weight:700;">${order.status}</span>
                      ${(() => {
                        const ps = order.paymentStatus || 'Pending';
                        const bg = ps === 'Paid' ? 'var(--status-synergy-bg)' : (ps === 'Failed' || ps === 'Cancelled' ? 'var(--status-conflict-bg)' : '#FFF3CD');
                        const ink = ps === 'Paid' ? 'var(--status-synergy-ink)' : (ps === 'Failed' || ps === 'Cancelled' ? 'var(--status-conflict-ink)' : '#8A5A00');
                        return `<span class="badge" style="background:${bg};color:${ink};font-weight:700;">Payment: ${ps}</span>`;
                      })()}
                      <span style="font-weight:800;font-size:1.15rem;color:var(--color-deep-brown);">$${Number(order.total).toFixed(2)}</span>
                    </div>
                  </div>
                  <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;">
                    ${(order.items || []).map(i => `
                      <div style="display:flex;align-items:center;gap:1rem;">
                        <img src="${i.img}" alt="${i.name}" style="width:48px;height:48px;border-radius:var(--radius-sm);object-fit:cover;">
                        <div style="flex:1;">
                          <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);">${i.brand}</div>
                          <div style="font-weight:600;font-size:0.95rem;">${i.name}</div>
                        </div>
                        <div style="font-weight:700;font-size:0.95rem;">Qty: ${i.qty} • $${Number(i.price).toFixed(2)}</div>
                      </div>
                    `).join('')}
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--color-warm-beige);padding-top:1rem;font-size:0.85rem;color:var(--color-muted-brown);flex-wrap:wrap;gap:0.8rem;">
                    <div>
                      Tracking: <strong>${order.trackingNumber}</strong>
                      ${order.paymentMode ? ` • ${order.paymentMode}` : ''}
                      ${order.razorpayPaymentId ? ` • Txn: <code>${order.razorpayPaymentId}</code>` : ''}
                    </div>
                    <div style="display:flex;align-items:center;gap:0.5rem;">
                      ${(order.paymentStatus === 'Failed' || order.paymentStatus === 'Cancelled' || (order.paymentStatus === 'Pending' && order.paymentMode && order.paymentMode.includes('Razorpay'))) ? `
                        <button type="button" class="btn btn-primary btn-sm" style="padding:0.35rem 0.85rem;font-size:0.78rem;" onclick="window.retryExistingOrderPayment('${order.orderId || order.id}')">Retry Payment</button>
                      ` : ''}
                      <span class="badge badge-peach" style="font-size:0.74rem;">${order.status}</span>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      `;
    }

    // 5. My Wishlist Tab
    else if (activeTab === 'wishlist') {
      const savedProducts = GLOWORA_DATA.products.filter(p => state.wishlist.includes(p.id));
      container.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem;flex-wrap:wrap;gap:1rem;">
            <div>
              <span class="eyebrow">Saved Formulations</span>
              <h2 style="font-size:2.2rem;margin:0;">My Wishlist (${savedProducts.length})</h2>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.switchView('shop')">Explore More Products →</button>
          </div>
          ${savedProducts.length === 0 ? `
            <div class="card-elevated" style="text-align:center;padding:4rem 2rem;">
              <div style="font-size:3rem;margin-bottom:1rem;">♡</div>
              <h3>No Formulations Saved in Wishlist</h3>
              <p style="color:var(--color-muted-brown);margin:0.5rem 0 1.5rem;">Click the heart icon on any product to save formulations here.</p>
              <button class="btn btn-primary" onclick="window.switchView('shop')">Explore Marketplace</button>
            </div>
          ` : `
            <div class="product-marketplace-grid">
              ${savedProducts.map(prod => `
                <div class="product-marketplace-card">
                  <div class="product-img-box" onclick="window.openPdpModal('${prod.id}')" style="cursor:pointer;">
                    <img src="${prod.image}" alt="${prod.name}">
                    <button class="product-wishlist-icon active" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')">❤️</button>
                  </div>
                  <div class="product-info-box">
                    <div class="product-brand-tag">${prod.brandName}</div>
                    <h4 class="product-title-h4" onclick="window.openPdpModal('${prod.id}')" style="cursor:pointer;">${prod.name}</h4>
                    <div class="product-price-row">
                      <span class="current-price">$${Number(prod.price).toFixed(2)}</span>
                      <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}'); window.toggleWishlist('${prod.id}');">Move to Bag</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      `;
    }

    // 7. My Recommendations Tab
    else if (activeTab === 'recommendations') {
      const concernLabels = getSelectedConcernLabels();
      const dashRecs = getPersonalizedRecommendations(state.user.skinType, concernLabels);
      container.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem;flex-wrap:wrap;gap:1rem;">
            <div>
              <span class="eyebrow">Personalized Matching</span>
              <h2 style="font-size:2.2rem;margin:0;">Recommended for ${state.user.skinType}</h2>
              <p style="font-size:0.9rem;color:var(--color-muted-brown);margin:0.3rem 0 0;">Targets: ${concernLabels.join(', ')}</p>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.switchView('dossier')">View Full Dossier →</button>
          </div>
          <div class="product-marketplace-grid">
            ${dashRecs.map(({ product: prod, reason }) => {
              const isWished = state.wishlist.includes(prod.id);
              return `
                <div class="product-marketplace-card">
                  <div class="product-img-box" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">
                    <img src="${prod.image}" alt="${prod.name}">
                    <span class="product-tag-discount" style="background:var(--color-soft-peach);color:var(--color-deep-brown);">${prod.routineStep || 'Best Match'}</span>
                    <button class="product-wishlist-icon ${isWished ? 'active' : ''}" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')">${isWished ? '❤️' : '♡'}</button>
                  </div>
                  <div class="product-info-box">
                    <div class="product-brand-tag">${prod.brandName}</div>
                    <h4 class="product-title-h4" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">${prod.name}</h4>
                    <p style="font-size:0.8rem;color:var(--color-muted-brown);line-height:1.45;margin:0.25rem 0 0.65rem;">${reason}</p>
                    <div class="product-price-row">
                      <span class="current-price">$${Number(prod.price).toFixed(2)}</span>
                      <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}')">+ Add to Bag</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    // 8. My Reviews Tab
    else if (activeTab === 'reviews') {
      const reviews = GLOWORA_DATA.mockUserReviews || [];
      container.innerHTML = `
        <div>
          <div style="margin-bottom:2rem;">
            <span class="eyebrow">Customer Feedback</span>
            <h2 style="font-size:2.2rem;margin:0;">My Product Reviews (${reviews.length})</h2>
          </div>
          <div style="display:flex;flex-direction:column;gap:1.5rem;">
            ${reviews.map(rev => `
              <div class="card-elevated" style="padding:2rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;flex-wrap:wrap;gap:0.5rem;">
                  <div>
                    <span style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">${rev.brandName}</span>
                    <h3 style="font-size:1.25rem;margin:0.2rem 0;">${rev.productName}</h3>
                  </div>
                  <div style="text-align:right;">
                    <div style="color:#B88728;font-size:1.1rem;font-weight:700;">${'★'.repeat(rev.rating)}</div>
                    <div style="font-size:0.78rem;color:var(--color-muted-brown);">${rev.date}</div>
                  </div>
                </div>
                <h4 style="font-size:1.05rem;margin:0 0 0.4rem;">"${rev.title}"</h4>
                <p style="font-size:0.92rem;line-height:1.6;color:var(--color-muted-brown);margin:0;">${rev.comment}</p>
                <div style="margin-top:1rem;display:flex;gap:0.5rem;">
                  <span class="badge" style="background:var(--color-cream);font-size:0.75rem;">✓ Verified Purchase</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // 9. Account Settings Tab
    else if (activeTab === 'settings') {
      container.innerHTML = `
        <div class="card-elevated" style="padding:2.5rem;max-width:680px;">
          <span class="eyebrow">Preferences & Privacy</span>
          <h2 style="font-size:2.2rem;margin:0 0 1.5rem;">Account Settings</h2>
          <form onsubmit="event.preventDefault(); window.saveUserSettings(event);" style="display:flex;flex-direction:column;gap:1.4rem;">
            <div>
              <label style="font-size:0.8rem;font-weight:700;text-transform:uppercase;display:block;margin-bottom:0.4rem;">Display Name</label>
              <input type="text" id="settingName" value="${state.user.name}" style="width:100%;padding:0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
            </div>
            <div>
              <label style="font-size:0.8rem;font-weight:700;text-transform:uppercase;display:block;margin-bottom:0.4rem;">Email Address</label>
              <input type="email" id="settingEmail" value="${state.user.email}" style="width:100%;padding:0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
            </div>
            <div>
              <label style="font-size:0.8rem;font-weight:700;text-transform:uppercase;display:block;margin-bottom:0.4rem;">Default Shipping Destination</label>
              <input type="text" id="settingAddress" value="${state.user.shippingAddress}" style="width:100%;padding:0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
            </div>
            <div style="display:flex;flex-direction:column;gap:0.6rem;padding:1rem;background:var(--color-cream);border-radius:var(--radius-sm);">
              <label style="display:flex;align-items:center;gap:0.6rem;font-size:0.9rem;cursor:pointer;">
                <input type="checkbox" checked style="accent-color:var(--color-deep-brown);"> Receive UV index and SPF reapplication notifications
              </label>
              <label style="display:flex;align-items:center;gap:0.6rem;font-size:0.9rem;cursor:pointer;">
                <input type="checkbox" checked style="accent-color:var(--color-deep-brown);"> Notify me of new K-Beauty formulary arrivals
              </label>
            </div>
            <button type="submit" class="btn btn-primary" style="margin-top:0.5rem;">Save Account Preferences</button>
          </form>
          <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--color-warm-beige);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
            <div>
              <div style="font-weight:700;font-size:0.95rem;color:#382824;">Account Session</div>
              <div style="font-size:0.82rem;color:var(--color-muted-brown);">End your authenticated session on this browser.</div>
            </div>
            <button type="button" id="dashSettingsLogoutBtn" class="btn btn-secondary btn-sm" onclick="window.openLogoutConfirm()" style="display:inline-flex;align-items:center;gap:0.45rem;color:#382824;border-color:#C98F91;background:#FFF9F2;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      `;
    }
  }

  window.saveSkinPreferencesForm = async function () {
    const skinType = document.getElementById('profSkinType')?.value || state.user.skinType;
    const prefRaw = document.getElementById('profPrefIngs')?.value || '';
    const avoidRaw = document.getElementById('profAvoidIngs')?.value || '';
    const concerns = Array.from(document.querySelectorAll('.prof-concern-chk:checked')).map(c => c.value);

    const ingredientPreferences = prefRaw.split(',').map(s => s.trim()).filter(Boolean);
    const avoidIngredients = avoidRaw.split(',').map(s => s.trim()).filter(Boolean);

    state.user.skinType = skinType;
    state.user.concerns = concerns.length ? concerns : ['Dryness & Dehydration'];
    state.user.ingredientPreferences = ingredientPreferences;
    state.user.avoidIngredients = avoidIngredients;
    saveState();

    if (state.authUser && window.GloworaAPI) {
      try {
        await window.GloworaAPI.profile.updateSkinPrefs({
          skinType: state.user.skinType,
          concerns: state.user.concerns,
          ingredientPreferences,
          avoidIngredients
        });
        window.showToast('Skin preferences updated & saved to your account!', '✨');
      } catch (err) {
        window.showToast(err.message, '⚠️');
      }
    } else {
      window.showToast('Skin preferences updated locally!', '✨');
    }
    renderDashboard('skin-profile');
  };

  window.saveUserSettings = async function (e) {
    const nameEl = document.getElementById('settingName');
    const addrEl = document.getElementById('settingAddress');

    if (nameEl) state.user.name = nameEl.value.trim();
    if (addrEl) state.user.shippingAddress = addrEl.value.trim();

    if (state.authUser && window.GloworaAPI) {
      try {
        const res = await window.GloworaAPI.profile.update({
          name: state.user.name,
          shippingAddress: state.user.shippingAddress
        });
        if (res.profile) {
          state.authUser = res.profile;
          syncAuthUI();
        }
      } catch (err) {
        return window.showToast(err.message, '⚠️');
      }
    }

    saveState();
    window.showToast('Account preferences saved successfully!', '✨');
    renderDashboard('overview');
  };

  // ==========================================================================
  // 13. WISHLIST PAGE VIEW (Milestone 2 Requirement 6)
  // ==========================================================================
  window.addAllWishlistToCart = function () {
    const savedProducts = GLOWORA_DATA.products.filter(p => state.wishlist.includes(p.id));
    if (savedProducts.length === 0) return;
    savedProducts.forEach(p => {
      const size = p.selectedSize || (p.sizes && p.sizes[0]) || 'Standard';
      const existing = state.cart.find(i => i.id === p.id && i.size === size);
      if (existing) existing.quantity += 1;
      else state.cart.push({ id: p.id, size, quantity: 1 });
    });
    saveState();
    renderCart();
    window.showToast(`Added all ${savedProducts.length} saved items to your Shopping Bag!`, '🛍️');
  };

  function renderWishlist() {
    const container = document.getElementById('wishlistContent');
    if (!container) return;
    const savedProducts = GLOWORA_DATA.products.filter(p => state.wishlist.includes(p.id));

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1.5rem;margin-bottom:2.5rem;">
        <div>
          <span class="eyebrow">Saved Formulations</span>
          <h1 style="font-size:clamp(2.2rem, 4vw, 3.2rem);margin:0 0 0.5rem;">My Curated Wishlist (${savedProducts.length}).</h1>
          <p style="color:var(--color-muted-brown);font-size:1rem;margin:0;">Formulations you have bookmarked for your skincare vanity.</p>
        </div>
        ${savedProducts.length > 0 ? `
          <div style="display:flex;gap:0.8rem;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="window.addAllWishlistToCart()">Add All to Bag →</button>
            <button class="btn btn-secondary btn-sm" onclick="window.switchView('shop', {reset:true})">Continue Shopping</button>
          </div>
        ` : ''}
      </div>

      ${savedProducts.length === 0 ? `
        <div class="card-elevated" style="text-align:center;padding:5rem 2rem;">
          <div style="font-size:3.5rem;margin-bottom:1rem;color:var(--color-muted-rose);">♡</div>
          <h2 style="font-size:1.8rem;margin-bottom:0.6rem;">Your Wishlist is Empty</h2>
          <p style="color:var(--color-muted-brown);max-width:500px;margin:0 auto 2rem;line-height:1.6;">
            Save your favorite formulations from COSRX, Beauty of Joseon, Laneige, and CeraVe to build your dream regimen.
          </p>
          <button class="btn btn-primary" onclick="window.switchView('shop', {reset:true})">Explore Marketplace Formulations →</button>
        </div>
      ` : `
        <div class="product-marketplace-grid">
          ${savedProducts.map(prod => `
            <article class="product-marketplace-card">
              <div class="product-img-box" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">
                <img src="${prod.image}" alt="${prod.name}" loading="lazy">
                ${prod.discount ? `<span class="product-tag-discount">${prod.discount}</span>` : ''}
                <button class="product-wishlist-icon active" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')" title="Remove from Wishlist" aria-label="Remove from Wishlist">❤️</button>
              </div>
              <div class="product-info-box">
                <div class="product-brand-tag" onclick="event.stopPropagation(); window.switchView('brands', {brand:'${prod.brandId}'})" style="cursor:pointer;">${prod.brandName}</div>
                <h4 class="product-title-h4" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">${prod.name}</h4>
                <div class="product-rating-row">
                  <span style="color:#B88728;font-weight:700;">★ ${prod.rating}</span>
                  <span style="color:var(--color-muted-brown);">(${prod.reviewsCount})</span>
                  <span style="color:var(--color-warm-beige);margin:0 0.2rem;">•</span>
                  <span style="color:var(--color-muted-rose);font-size:0.75rem;font-weight:700;">${prod.category}</span>
                </div>
                <div class="product-price-row">
                  <div>
                    <span class="current-price">$${prod.price}.00</span>
                    ${prod.originalPrice ? `<span class="original-price">$${prod.originalPrice}.00</span>` : ''}
                  </div>
                  <div style="display:flex;gap:0.4rem;">
                    <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}'); window.toggleWishlist('${prod.id}');">Move to Bag</button>
                    <button class="btn btn-secondary btn-sm" onclick="window.toggleWishlist('${prod.id}')" title="Remove" aria-label="Remove">✕</button>
                  </div>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      `}
    `;
  }

  // ==========================================================================
  // 14. SHOPPING BAG & CHECKOUT PAGE (Milestone 2 Requirement 6)
  // ==========================================================================
  window.applyPromoCode = function (e) {
    if (e) e.preventDefault();
    const input = document.getElementById('promoCodeInput');
    if (!input) return;
    const code = input.value.trim().toUpperCase();

    if (code === 'GLOW15' || code.startsWith('GLOW-15OFF')) {
      state.appliedPromo = code;
      state.discountPercent = 0.15;
      window.showToast('15% Collective Discount Applied!', '🎉');
    } else if (code.startsWith('GLOW-5OFF')) {
      state.appliedPromo = code;
      state.discountPercent = 0.05;
      window.showToast('5% Privilege Discount Applied!', '🎉');
    } else if (code.startsWith('GLOW-10OFF')) {
      state.appliedPromo = code;
      state.discountPercent = 0.10;
      window.showToast('10% Spin & Win Discount Applied!', '🎉');
    } else if (code.startsWith('GLOW-20OFF')) {
      state.appliedPromo = code;
      state.discountPercent = 0.20;
      window.showToast('20% Bestseller Discount Applied!', '🎉');
    } else if (code.startsWith('GLOW-25VIP')) {
      state.appliedPromo = code;
      state.discountPercent = 0.25;
      window.showToast('25% Grand VIP Discount Applied!', '🎉');
    } else if (code === 'FREESHIP' || code.startsWith('GLOW-FREESHIP')) {
      state.appliedPromo = code;
      state.discountPercent = 0;
      window.showToast('Free Express Shipping Code Applied!', '🚚');
    } else {
      window.showToast('Invalid promo code. Try GLOW15, FREESHIP, or your Spin & Win code', '⚠️');
      return;
    }
    if (state.authUser && window.GloworaAPI) {
      window.GloworaAPI.commerce.setPromo(code).catch(() => {});
    }
    renderCartPage();
    renderCart();
  };

  window.removePromoCode = function () {
    state.appliedPromo = null;
    state.discountPercent = 0;
    if (state.authUser && window.GloworaAPI) {
      window.GloworaAPI.commerce.setPromo(null).catch(() => {});
    }
    renderCartPage();
    renderCart();
    window.showToast('Promo code removed', '🏷️');
  };

  window.selectCheckoutPaymentMethod = function (method) {
    captureCheckoutDraft();
    state.checkoutDraft = { ...(state.checkoutDraft || {}), paymentMethod: method };
    const sel = document.getElementById('chkPaymentMethod');
    if (sel) sel.value = method;
    renderCartPage();
  };

  window.toggleCheckoutPaymentFields = function (method) {
    captureCheckoutDraft();
    state.checkoutDraft = { ...(state.checkoutDraft || {}), paymentMethod: method };
    renderCartPage();
  };

  function captureCheckoutDraft() {
    const getVal = (id, fallback = '') => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : fallback;
    };
    state.checkoutDraft = {
      fullName: getVal('chkFullName', state.checkoutDraft?.fullName || ''),
      phone: getVal('chkPhone', state.checkoutDraft?.phone || ''),
      email: getVal('chkEmail', state.checkoutDraft?.email || ''),
      address: getVal('chkAddress', state.checkoutDraft?.address || ''),
      cityZip: getVal('chkCityZip', state.checkoutDraft?.cityZip || ''),
      paymentMethod: getVal('chkPaymentMethod', state.checkoutDraft?.paymentMethod || 'razorpay')
    };
    return state.checkoutDraft;
  }

  async function launchRazorpayCheckout({ payload = null, retryOrderId = null } = {}) {
    const errorEl = document.getElementById('checkoutValidationError');
    const showErr = (msg) => {
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = 'block';
      }
      window.showToast(msg, '⚠️');
    };

    if (typeof window.Razorpay !== 'function') {
      showErr('Razorpay Checkout SDK could not load. Please check your internet connection and refresh.');
      return;
    }

    const submitBtn = document.getElementById('checkoutSubmitBtn');
    const origBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Connecting to Razorpay...';
    }

    try {
      const orderReq = retryOrderId ? { retryOrderId } : payload;
      const rzpInit = await window.GloworaAPI.payments.createRazorpayOrder(orderReq);

      let paymentHandled = false;
      const options = {
        key: rzpInit.keyId,
        amount: rzpInit.amount,
        currency: rzpInit.currency || 'INR',
        name: 'Dear Skin',
        description: `Order #${rzpInit.orderNumber} • $${Number(rzpInit.totalUsd).toFixed(2)} USD`,
        order_id: rzpInit.razorpayOrderId,
        prefill: rzpInit.prefill || {},
        notes: {
          order_number: rzpInit.orderNumber,
          internal_order_id: rzpInit.orderId
        },
        theme: {
          color: '#3E2723'
        },
        modal: {
          ondismiss: async () => {
            if (paymentHandled) return;
            try {
              await window.GloworaAPI.payments.reportRazorpayStatus({
                orderId: rzpInit.orderId,
                razorpay_order_id: rzpInit.razorpayOrderId,
                status: 'Cancelled',
                reason: 'Checkout was closed before payment completion.'
              });
            } catch (_) {
              // non-fatal
            }
            state.paymentFailureState = {
              orderId: rzpInit.orderId,
              orderNumber: rzpInit.orderNumber,
              razorpayOrderId: rzpInit.razorpayOrderId,
              status: 'Cancelled',
              message: `Payment for Order #${rzpInit.orderNumber} was cancelled. Your bag and shipping details are preserved — click Retry Payment whenever you're ready.`
            };
            renderCartPage();
            window.showToast('Payment cancelled. You can retry anytime.', '⚠️');
          }
        },
        handler: async (response) => {
          paymentHandled = true;
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Verifying Payment...';
          }
          try {
            const verifyRes = await window.GloworaAPI.payments.verifyRazorpayPayment({
              orderId: rzpInit.orderId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            const placed = verifyRes.order;
            state.paymentFailureState = null;
            state.checkoutDraft = null;
            state.lastPlacedOrder = {
              ...placed,
              recipient: placed.customerName,
              email: placed.customerEmail
            };
            state.cart = [];
            state.appliedPromo = null;
            state.discountPercent = 0;
            await Promise.all([window.refreshCatalogFromBackend(), syncAccountDataFromBackend()]);
            renderCart();
            window.switchView('account', { tab: 'orders' });
            window.showToast(`Payment verified! Order ${placed.id} confirmed.`, '🎉');
          } catch (verifyErr) {
            state.paymentFailureState = {
              orderId: rzpInit.orderId,
              orderNumber: rzpInit.orderNumber,
              razorpayOrderId: rzpInit.razorpayOrderId,
              status: 'Failed',
              message: verifyErr.message || 'Payment signature verification failed. Please retry payment.'
            };
            renderCartPage();
            showErr(verifyErr.message || 'Payment verification failed.');
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', async (resp) => {
        paymentHandled = true;
        const errDesc = (resp && resp.error && (resp.error.description || resp.error.reason)) || 'Payment was declined by the gateway.';
        const rzpPayId = (resp && resp.error && resp.error.metadata && resp.error.metadata.payment_id) || '';
        try {
          await window.GloworaAPI.payments.reportRazorpayStatus({
            orderId: rzpInit.orderId,
            razorpay_order_id: rzpInit.razorpayOrderId,
            razorpay_payment_id: rzpPayId,
            status: 'Failed',
            reason: errDesc
          });
        } catch (_) {
          // non-fatal
        }
        state.paymentFailureState = {
          orderId: rzpInit.orderId,
          orderNumber: rzpInit.orderNumber,
          razorpayOrderId: rzpInit.razorpayOrderId,
          status: 'Failed',
          message: `Payment failed for Order #${rzpInit.orderNumber}: ${errDesc}. Your bag and details are preserved.`
        };
        renderCartPage();
        window.showToast('Payment failed. Please retry payment.', '⚠️');
      });

      rzp.open();
    } catch (err) {
      showErr(err.message || 'Unable to initiate Razorpay payment.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origBtnText || 'Pay Now →';
      }
    }
  }

  window.retryRazorpayPayment = async function () {
    if (!state.paymentFailureState || !state.paymentFailureState.orderId) return;
    await launchRazorpayCheckout({ retryOrderId: state.paymentFailureState.orderId });
  };

  window.retryExistingOrderPayment = async function (orderId) {
    if (!orderId) return;
    await launchRazorpayCheckout({ retryOrderId: orderId });
  };

  window.handleCheckoutSubmit = async function (e) {
    e.preventDefault();
    if (state.cart.length === 0) {
      window.showToast('Your shopping bag is empty', '⚠️');
      return;
    }

    const draft = captureCheckoutDraft();
    const errorEl = document.getElementById('checkoutValidationError');
    const fullName = draft.fullName;
    const email = draft.email;
    const phone = draft.phone;
    const address = draft.address;
    const cityZip = draft.cityZip;
    const paymentMethod = draft.paymentMethod || 'razorpay';

    const showErr = (msg) => {
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = 'block';
      }
      window.showToast(msg, '⚠️');
    };

    if (!state.authUser) {
      showErr('Please sign in or create an account to place your order.');
      window.openAuthModal('signin');
      return;
    }

    if (!fullName || fullName.length < 2) return showErr('Please enter your full recipient name.');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showErr('Please enter a valid email address for order updates.');
    if (!phone || phone.replace(/\D/g, '').length < 8) return showErr('Please enter a valid phone number (at least 8 digits).');
    if (!address || address.length < 6) return showErr('Please enter your complete street shipping address.');
    if (!cityZip || cityZip.length < 4) return showErr('Please enter your city and postal code.');

    if (errorEl) errorEl.style.display = 'none';

    if (paymentMethod === 'razorpay') {
      const retryId = state.paymentFailureState ? state.paymentFailureState.orderId : null;
      await launchRazorpayCheckout({
        retryOrderId: retryId,
        payload: {
          customerName: fullName,
          customerEmail: email,
          phone,
          shippingAddress: address,
          cityZip,
          promoCode: state.appliedPromo,
          items: state.cart.map(i => ({ productId: i.id, size: i.size, quantity: i.quantity }))
        }
      });
      return;
    }

    try {
      const res = await window.GloworaAPI.commerce.createOrder({
        customerName: fullName,
        customerEmail: email,
        phone,
        shippingAddress: address,
        cityZip,
        paymentMethod,
        promoCode: state.appliedPromo,
        items: state.cart.map(i => ({ productId: i.id, size: i.size, quantity: i.quantity }))
      });

      const placed = res.order;
      state.paymentFailureState = null;
      state.checkoutDraft = null;
      state.lastPlacedOrder = {
        ...placed,
        recipient: placed.customerName,
        email: placed.customerEmail
      };
      state.cart = [];
      state.appliedPromo = null;
      state.discountPercent = 0;
      await Promise.all([window.refreshCatalogFromBackend(), syncAccountDataFromBackend()]);
      renderCartPage();
      window.showToast(`Order ${placed.id} confirmed!`, '🎉');
    } catch (err) {
      showErr(err.message || 'Order placement failed.');
    }
  };

  function renderCartPage() {
    const container = document.getElementById('cartPageContent');
    if (!container) return;

    if (state.lastPlacedOrder) {
      const ord = state.lastPlacedOrder;
      container.innerHTML = `
        <div class="card-elevated" style="max-width:740px;margin:0 auto;padding:clamp(2rem, 5vw, 3.5rem);text-align:center;">
          <div style="width:68px;height:68px;border-radius:50%;background:var(--status-synergy-bg);color:var(--status-synergy-ink);display:inline-flex;align-items:center;justify-content:center;font-size:2rem;margin-bottom:1.2rem;">✓</div>
          <span class="eyebrow" style="color:var(--status-synergy-ink);">Order Confirmed</span>
          <h1 style="font-size:clamp(2rem, 3.6vw, 2.8rem);margin:0.4rem 0 0.8rem;">Thank You, ${ord.recipient}!</h1>
          <p style="color:var(--color-muted-brown);max-width:520px;margin:0 auto 2rem;line-height:1.6;">
            Your order <strong>#${ord.id}</strong> has been confirmed${ord.paymentStatus === 'Paid' ? ' and payment is verified' : ''}. Receipt and live tracking (${ord.trackingNumber}) have been sent to <strong>${ord.email}</strong>.
          </p>

          <div style="background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);padding:1.5rem;text-align:left;margin-bottom:2rem;">
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--color-warm-beige);padding-bottom:0.8rem;margin-bottom:1rem;font-size:0.88rem;flex-wrap:wrap;gap:0.5rem;">
              <span><strong>Ship To:</strong> ${ord.shippingAddress}</span>
              <span><strong>Total ${ord.paymentStatus === 'Paid' ? 'Paid' : 'Amount'}:</strong> $${ord.total.toFixed(2)} USD${ord.paymentAmountInr ? ` (₹${ord.paymentAmountInr.toFixed(2)} INR)` : ''}</span>
            </div>
            ${ord.razorpayPaymentId ? `
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--status-synergy-ink);background:var(--status-synergy-bg);padding:0.55rem 0.8rem;border-radius:var(--radius-sm);margin-bottom:1rem;flex-wrap:wrap;gap:0.4rem;">
                <span><strong>Payment Confirmed:</strong> ${ord.paymentMode || 'Razorpay'}</span>
                <span><strong>Payment ID:</strong> <code>${ord.razorpayPaymentId}</code></span>
              </div>
            ` : ''}
            <div style="display:flex;flex-direction:column;gap:0.75rem;">
              ${ord.items.map(i => `
                <div style="display:flex;align-items:center;gap:0.9rem;">
                  <img src="${i.img}" alt="${i.name}" style="width:44px;height:44px;border-radius:var(--radius-sm);object-fit:cover;">
                  <div style="flex:1;">
                    <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);">${i.brand}</div>
                    <div style="font-weight:600;font-size:0.92rem;">${i.name} (${i.size || 'Standard'})</div>
                  </div>
                  <div style="font-weight:700;font-size:0.92rem;">${i.qty} × $${i.price}.00</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="window.switchView('shop', {reset:true})">Continue Shopping →</button>
            <button class="btn btn-secondary" onclick="window.switchView('account', {tab:'orders'})">View My Orders</button>
          </div>
        </div>
      `;
      return;
    }

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="card-elevated" style="text-align:center;padding:5rem 2rem;max-width:640px;margin:0 auto;">
          <div style="font-size:3.5rem;margin-bottom:1rem;color:var(--color-muted-rose);">🛍️</div>
          <h2 style="font-size:1.8rem;margin-bottom:0.6rem;">Your Shopping Bag is Empty</h2>
          <p style="color:var(--color-muted-brown);margin-bottom:2rem;line-height:1.6;">
            Add authentic formulations from certified brand partners to begin checkout.
          </p>
          <button class="btn btn-primary" onclick="window.switchView('shop', {reset:true})">Explore Marketplace Formulations →</button>
        </div>
      `;
      return;
    }

    const totals = calculateCartTotals();

    container.innerHTML = `
      <div style="margin-bottom:2.5rem;">
        <span class="eyebrow">Multi-Brand Order</span>
        <h1 style="font-size:clamp(2.2rem, 4vw, 3.2rem);margin:0;">Shopping Bag &amp; Checkout.</h1>
      </div>

      <div class="cart-checkout-grid">
        <!-- Left: Cart Items List -->
        <div>
          <div style="display:flex;flex-direction:column;gap:1.2rem;margin-bottom:2rem;">
            ${state.cart.map(item => {
              const product = GLOWORA_DATA.products.find(p => p.id === item.id);
              if (!product) return '';
              return `
                <div style="display:flex;gap:1.2rem;background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-card);padding:1.4rem;box-shadow:var(--shadow-subtle);align-items:center;">
                  <img src="${product.image}" alt="${product.name}" style="width:76px;height:76px;border-radius:var(--radius-sm);object-fit:cover;cursor:pointer;" onclick="window.switchView('pdp', {productId:'${product.id}'})">
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);">${product.brandName}</div>
                    <h3 style="font-size:1.1rem;margin:0.2rem 0;cursor:pointer;" onclick="window.switchView('pdp', {productId:'${product.id}'})">${product.name}</h3>
                    <div style="font-size:0.85rem;color:var(--color-muted-brown);margin-bottom:0.4rem;">Size: ${item.size}</div>
                    <div style="font-weight:800;font-size:1.1rem;color:var(--color-deep-brown);">$${(product.price * item.quantity).toFixed(2)} <span style="font-size:0.78rem;font-weight:500;color:var(--color-muted-brown);">($${product.price}.00 each)</span></div>
                  </div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.8rem;">
                    <button onclick="window.removeFromCart('${product.id}', '${item.size}')" style="background:none;border:none;color:#9C8983;cursor:pointer;font-size:1rem;" title="Remove" aria-label="Remove item">✕</button>
                    <div style="display:flex;align-items:center;border:1.5px solid var(--color-warm-beige);border-radius:var(--radius-pill);background:var(--color-cream);overflow:hidden;">
                      <button onclick="window.updateCartQuantity('${product.id}', -1, '${item.size}')" style="background:none;border:none;padding:0.35rem 0.75rem;cursor:pointer;font-weight:700;" aria-label="Decrease quantity">-</button>
                      <span style="font-size:0.9rem;font-weight:700;min-width:24px;text-align:center;">${item.quantity}</span>
                      <button onclick="window.updateCartQuantity('${product.id}', 1, '${item.size}')" style="background:none;border:none;padding:0.35rem 0.75rem;cursor:pointer;font-weight:700;" aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Promo Code Box -->
          <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-card);padding:1.4rem;display:flex;gap:0.8rem;align-items:center;flex-wrap:wrap;">
            <input type="text" id="promoCodeInput" placeholder="Enter Promo Code (e.g. GLOW15 or Spin &amp; Win code)" value="${state.appliedPromo || ''}" style="flex:1;min-width:200px;padding:0.8rem 1rem;border-radius:var(--radius-pill);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;text-transform:uppercase;">
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.applyPromoCode(event)">Apply Code</button>
            ${state.appliedPromo ? `<button type="button" class="btn btn-sm" style="background:transparent;color:var(--color-muted-brown);padding:0.4rem 0.6rem;" onclick="window.removePromoCode()">Remove ✕</button>` : ''}
          </div>
        </div>

        <!-- Right: Checkout & Payment Summary -->
        <div class="card-elevated" style="padding:2.2rem;">
          <h3 style="font-size:1.4rem;margin-bottom:1.5rem;border-bottom:1px solid var(--color-warm-beige);padding-bottom:0.8rem;">Order Summary</h3>
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;font-size:0.95rem;">
            <div style="display:flex;justify-content:space-between;">
              <span style="color:var(--color-muted-brown);">Subtotal</span>
              <span style="font-weight:700;">$${totals.subtotal.toFixed(2)}</span>
            </div>
            ${totals.discountAmount > 0 ? `
              <div style="display:flex;justify-content:space-between;color:var(--color-muted-rose);">
                <span>Discount (${state.appliedPromo})</span>
                <span style="font-weight:700;">-$${totals.discountAmount.toFixed(2)}</span>
              </div>
            ` : ''}
            <div style="display:flex;justify-content:space-between;">
              <span style="color:var(--color-muted-brown);">Carbon-Neutral Shipping</span>
              <span style="font-weight:700;">${totals.shipping === 0 ? '<span style="color:#2B4E36;">Free</span>' : '$' + totals.shipping.toFixed(2)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:var(--color-muted-brown);">Estimated Tax (5%)</span>
              <span style="font-weight:700;">$${totals.tax.toFixed(2)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:1.3rem;font-weight:800;border-top:1.5px solid var(--color-warm-beige);padding-top:1rem;color:var(--color-deep-brown);">
              <span>Total Amount</span>
              <span>$${totals.total.toFixed(2)} USD</span>
            </div>
          </div>

          <!-- Checkout Details Form -->
          ${state.paymentFailureState ? `
            <div style="background:var(--status-conflict-bg);color:var(--status-conflict-ink);border:1px solid var(--status-conflict-border);border-radius:var(--radius-sm);padding:0.9rem 1rem;margin-bottom:1rem;">
              <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.3rem;">Payment ${state.paymentFailureState.status === 'Cancelled' ? 'Cancelled' : 'Failed'}</div>
              <div style="font-size:0.84rem;line-height:1.45;margin-bottom:0.7rem;">${state.paymentFailureState.message}</div>
              <button type="button" class="btn btn-primary btn-sm" onclick="window.retryRazorpayPayment()">Retry Payment →</button>
            </div>
          ` : ''}
          <form onsubmit="window.handleCheckoutSubmit(event)" novalidate style="display:flex;flex-direction:column;gap:1rem;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;">
              <div>
                <label for="chkFullName" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.3rem;">Recipient Name *</label>
                <input type="text" id="chkFullName" required value="${(state.checkoutDraft && state.checkoutDraft.fullName) || state.user.name || ''}" placeholder="Elena Vance" style="width:100%;padding:0.75rem 0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
              </div>
              <div>
                <label for="chkPhone" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.3rem;">Phone *</label>
                <input type="tel" id="chkPhone" required value="${(state.checkoutDraft && state.checkoutDraft.phone) || '9876543210'}" placeholder="+91 98765 43210" style="width:100%;padding:0.75rem 0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
              </div>
            </div>
            <div>
              <label for="chkEmail" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.3rem;">Email Address *</label>
              <input type="email" id="chkEmail" required value="${(state.checkoutDraft && state.checkoutDraft.email) || state.user.email || ''}" placeholder="elena@example.com" style="width:100%;padding:0.75rem 0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
            </div>
            <div>
              <label for="chkAddress" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.3rem;">Street Address *</label>
              <input type="text" id="chkAddress" required value="${(state.checkoutDraft && state.checkoutDraft.address) || '452 MG Road, Indiranagar'}" placeholder="Street & Apt" style="width:100%;padding:0.75rem 0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
            </div>
            <div>
              <label for="chkCityZip" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.3rem;">City &amp; Postal Code *</label>
              <input type="text" id="chkCityZip" required value="${(state.checkoutDraft && state.checkoutDraft.cityZip) || 'Bengaluru, KA 560038'}" placeholder="City, State & PIN/ZIP" style="width:100%;padding:0.75rem 0.9rem;border-radius:var(--radius-sm);border:1.5px solid var(--color-warm-beige);font-family:var(--font-body);outline:none;">
            </div>
            ${(() => {
              const rawMethod = (state.checkoutDraft && state.checkoutDraft.paymentMethod) || 'razorpay';
              const selectedMethod = rawMethod === 'cod' ? 'cod' : 'razorpay';
              return `
                <div>
                  <label for="chkPaymentMethod" style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);display:block;margin-bottom:0.45rem;">Payment Method</label>
                  <div style="display:flex;flex-direction:column;gap:0.55rem;margin-bottom:0.65rem;">
                    <button type="button" onclick="window.selectCheckoutPaymentMethod('razorpay')" style="display:flex;justify-content:space-between;align-items:center;padding:0.7rem 0.9rem;border-radius:var(--radius-sm);border:${selectedMethod === 'razorpay' ? '2px solid var(--color-deep-brown)' : '1.5px solid var(--color-warm-beige)'};background:${selectedMethod === 'razorpay' ? 'var(--color-cream)' : 'var(--color-white)'};cursor:pointer;text-align:left;">
                      <div>
                        <div style="font-weight:700;font-size:0.88rem;color:var(--color-deep-brown);">Razorpay Online Payment</div>
                        <div style="font-size:0.74rem;color:var(--color-muted-brown);">UPI, Cards &amp; NetBanking</div>
                      </div>
                      <span style="font-size:0.72rem;font-weight:800;padding:0.2rem 0.55rem;border-radius:999px;background:${selectedMethod === 'razorpay' ? 'var(--color-deep-brown)' : 'var(--color-warm-beige)'};color:${selectedMethod === 'razorpay' ? 'var(--color-white)' : 'var(--color-muted-brown)'};">${selectedMethod === 'razorpay' ? '✓ Selected' : 'Select'}</span>
                    </button>
                    <button type="button" onclick="window.selectCheckoutPaymentMethod('cod')" style="display:flex;justify-content:space-between;align-items:center;padding:0.7rem 0.9rem;border-radius:var(--radius-sm);border:${selectedMethod === 'cod' ? '2px solid var(--color-deep-brown)' : '1.5px solid var(--color-warm-beige)'};background:${selectedMethod === 'cod' ? 'var(--color-cream)' : 'var(--color-white)'};cursor:pointer;text-align:left;">
                      <div>
                        <div style="font-weight:700;font-size:0.88rem;color:var(--color-deep-brown);">Cash on Delivery (COD)</div>
                        <div style="font-size:0.74rem;color:var(--color-muted-brown);">Pay upon doorstep delivery</div>
                      </div>
                      <span style="font-size:0.72rem;font-weight:800;padding:0.2rem 0.55rem;border-radius:999px;background:${selectedMethod === 'cod' ? 'var(--color-deep-brown)' : 'var(--color-warm-beige)'};color:${selectedMethod === 'cod' ? 'var(--color-white)' : 'var(--color-muted-brown)'};">${selectedMethod === 'cod' ? '✓ Selected' : 'Select'}</span>
                    </button>
                  </div>
                  <select id="chkPaymentMethod" onchange="window.toggleCheckoutPaymentFields(this.value)" aria-label="Payment Method" style="display:none;">
                    <option value="razorpay" ${selectedMethod === 'razorpay' ? 'selected' : ''}>Razorpay Online Payment (UPI, Cards, NetBanking)</option>
                    <option value="cod" ${selectedMethod === 'cod' ? 'selected' : ''}>Cash on Delivery (COD)</option>
                  </select>
                </div>
                <div id="checkoutCardFields" style="display:none;grid-template-columns:1fr 90px 80px;gap:0.6rem;"></div>
                ${!state.authUser ? `
                  <div style="background:var(--color-soft-peach);border:1px solid var(--color-warm-beige);padding:0.75rem 0.9rem;border-radius:var(--radius-sm);font-size:0.84rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                    <span>Sign in required to place order</span>
                    <button type="button" class="btn btn-secondary btn-sm" style="padding:0.3rem 0.7rem;font-size:0.76rem;" onclick="window.openAuthModal('signin')">Sign In / Register</button>
                  </div>
                ` : ''}
                <div id="checkoutValidationError" role="alert" style="display:none;background:var(--status-conflict-bg);color:var(--status-conflict-ink);border:1px solid var(--status-conflict-border);padding:0.65rem 0.9rem;border-radius:var(--radius-sm);font-size:0.84rem;font-weight:600;"></div>
                <button type="submit" id="checkoutSubmitBtn" class="btn btn-primary" style="width:100%;margin-top:0.5rem;padding:1.1rem;font-size:1.05rem;">
                  ${selectedMethod === 'cod' ? `Confirm Order ($${totals.total.toFixed(2)}) →` : `Pay Now ($${totals.total.toFixed(2)} USD) →`}
                </button>
              `;
            })()}
          </form>
          <div style="font-size:0.75rem;color:var(--color-muted-brown);text-align:center;margin-top:1rem;">
            🔒 256-Bit Encrypted Marketplace Checkout • 100% Guaranteed Authentic Brands
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 15. INGREDIENT COMPATIBILITY CHECKER (Milestone 3 Module 3)
  // ==========================================================================
  function evaluateActivePair(idA, idB) {
    const catalog = GLOWORA_DATA.ingredientCatalog || [];
    const rules = GLOWORA_DATA.compatibilityRules || [];
    const itemA = catalog.find(i => i.id === idA);
    const itemB = catalog.find(i => i.id === idB);
    const nameA = itemA ? itemA.shortName : idA;
    const nameB = itemB ? itemB.shortName : idB;

    if (idA === idB) {
      return {
        idA,
        idB,
        nameA,
        nameB,
        level: 'note',
        badge: 'Duplicate Active Category',
        summary: `You selected ${nameA} twice. Layering two leave-on products centered on the same strong active increases total strength without extra benefit.`,
        guidance: itemA ? itemA.precaution : 'Use one primary step per routine.'
      };
    }

    const rule = rules.find(r =>
      (r.pair[0] === idA && r.pair[1] === idB) || (r.pair[0] === idB && r.pair[1] === idA)
    );
    if (rule) {
      return { idA, idB, nameA, nameB, level: rule.level, badge: rule.label, summary: rule.summary, guidance: rule.guidance };
    }

    const barrierIds = ['ceramides', 'centella', 'hyaluronic', 'snail'];
    const isOneBarrier = barrierIds.includes(idA) || barrierIds.includes(idB);
    const isNiacinamideSynergy = (idA === 'niacinamide' || idB === 'niacinamide') &&
      (['retinol', 'azelaic', 'bha', 'ceramides', 'hyaluronic', 'centella', 'snail'].includes(idA) &&
       ['retinol', 'azelaic', 'bha', 'ceramides', 'hyaluronic', 'centella', 'snail'].includes(idB));

    if (isOneBarrier || isNiacinamideSynergy) {
      return {
        idA,
        idB,
        nameA,
        nameB,
        level: 'synergy',
        badge: 'Supportive Pairing',
        summary: `${nameA} and ${nameB} complement one another cleanly—hydrating and barrier-buffering ingredients help reduce dryness alongside active steps.`,
        guidance: 'Apply water-based treatments first on clean skin, then seal with barrier moisturizers or SPF as needed.'
      };
    }

    return {
      idA,
      idB,
      nameA,
      nameB,
      level: 'compatible',
      badge: 'Generally Compatible',
      summary: `No direct molecular conflict is documented between ${nameA} and ${nameB} in standard cosmetic formulations.`,
      guidance: 'Introduce one new formula at a time and patch-test first, since individual skin sensitivity still varies.'
    };
  }

  function detectProductActives(prod) {
    if (!prod) return [];
    const catalog = GLOWORA_DATA.ingredientCatalog || [];
    const haystack = [
      ...(prod.actives || []),
      ...(prod.fullIngredients || []),
      prod.name || '',
      prod.subtitle || ''
    ].join(' ').toLowerCase();

    return catalog.filter(ing =>
      ing.aliases.some(alias => haystack.includes(alias.toLowerCase()))
    ).map(ing => ing.id);
  }

  function evaluateIngredientSet(activeIds) {
    const pairResults = [];
    for (let i = 0; i < activeIds.length; i++) {
      for (let j = i + 1; j < activeIds.length; j++) {
        pairResults.push(evaluateActivePair(activeIds[i], activeIds[j]));
      }
    }
    const cautions = pairResults.filter(p => p.level === 'caution');
    const notes = pairResults.filter(p => p.level === 'note');
    return { pairResults, cautions, notes };
  }

  window.setCheckerSearch = function (val) {
    state.checkerSearchQuery = val;
    evaluateCompatibility(true);
  };

  window.toggleCheckerActive = function (id) {
    const idx = state.selectedCheckerActives.indexOf(id);
    if (idx > -1) {
      state.selectedCheckerActives.splice(idx, 1);
    } else {
      if (state.selectedCheckerActives.length >= 5) {
        window.showToast('Compare up to 5 active ingredients at once', 'ℹ️');
        return;
      }
      state.selectedCheckerActives.push(id);
    }
    evaluateCompatibility();
  };

  window.applyCheckerPreset = function (ids) {
    state.selectedCheckerActives = [...ids];
    evaluateCompatibility();
  };

  function evaluateCompatibility(preserveSearchFocus = false) {
    const container = document.getElementById('ingredientCheckerContainer');
    if (!container) return;

    const catalog = GLOWORA_DATA.ingredientCatalog || [];
    const q = (state.checkerSearchQuery || '').trim().toLowerCase();
    const filteredCatalog = catalog.filter(ing => {
      if (!q) return true;
      return ing.name.toLowerCase().includes(q) ||
        ing.category.toLowerCase().includes(q) ||
        ing.benefit.toLowerCase().includes(q) ||
        ing.aliases.some(a => a.toLowerCase().includes(q));
    });

    const selected = state.selectedCheckerActives || [];
    const selectedItems = selected.map(id => catalog.find(i => i.id === id)).filter(Boolean);
    const evaluation = evaluateIngredientSet(selected);

    let overallBadge = 'Ready to Compare';
    let overallBg = 'var(--color-cream)';
    let overallBorder = 'var(--color-warm-beige)';
    let overallTextColor = 'var(--color-deep-brown)';
    let overallSummary = 'Select at least 2 ingredients below to compare how they layer together.';

    if (selected.length >= 2) {
      if (evaluation.cautions.length > 0) {
        overallBadge = `${evaluation.cautions.length} Compatibility Caution${evaluation.cautions.length > 1 ? 's' : ''} Found`;
        overallBg = 'var(--status-caution-bg)';
        overallBorder = 'var(--status-caution-border)';
        overallTextColor = 'var(--status-caution-ink)';
        overallSummary = 'These ingredients can generally be used in a weekly skincare routine, but layering certain pairs together at the exact same time may raise irritation or reduce stability. Follow the timing guidance below.';
      } else if (evaluation.notes.length > 0) {
        overallBadge = 'Generally Compatible (Timing Note)';
        overallBg = 'var(--color-soft-peach)';
        overallBorder = 'var(--color-warm-beige)';
        overallTextColor = 'var(--color-deep-brown)';
        overallSummary = 'Selected actives do not strictly clash in balanced formulas, though sensitive skin benefits from brief wait times between layers.';
      } else {
        overallBadge = 'Well-Suited Combination';
        overallBg = 'var(--status-synergy-bg)';
        overallBorder = 'var(--status-synergy-border)';
        overallTextColor = 'var(--status-synergy-ink)';
        overallSummary = 'Selected ingredients are generally supportive together for most skin types. Introduce new products gradually and discontinue use if irritation develops.';
      }
    }

    const matchingProducts = GLOWORA_DATA.products.filter(prod => {
      if (selected.length === 0) return false;
      const detected = detectProductActives(prod);
      return selected.some(id => detected.includes(id));
    }).slice(0, 4);

    container.innerHTML = `
      <div class="card-elevated" style="padding:clamp(1.75rem, 4.5vw, 3.5rem);margin-bottom:2rem;">
        <div style="text-align:center;max-width:680px;margin:0 auto 2.2rem;">
          <span class="eyebrow">Reference Compatibility Guide</span>
          <h1 style="font-size:clamp(2rem, 3.6vw, 2.8rem);margin:0.3rem 0 0.7rem;">Ingredient Compatibility Checker.</h1>
          <p style="color:var(--color-muted-brown);font-size:1rem;line-height:1.65;margin:0;">
            Search and select skincare actives to review potential layering interactions, usage precautions, and timing tips.
          </p>
        </div>

        <!-- Search & Quick Presets Bar -->
        <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:1.4rem;">
          <div style="flex:1;min-width:240px;">
            <input
              type="search"
              id="checkerSearchInput"
              value="${(state.checkerSearchQuery || '').replace(/"/g, '&quot;')}"
              placeholder="Search ingredients (e.g., Retinol, BHA, Vitamin C, Niacinamide, Ceramides)..."
              oninput="window.setCheckerSearch(this.value)"
              aria-label="Search skincare active ingredients"
              style="width:100%;padding:0.85rem 1.2rem;border-radius:var(--radius-pill);border:1.5px solid var(--color-warm-beige);background:var(--color-cream);font-family:var(--font-body);font-size:0.94rem;color:var(--color-deep-brown);outline:none;"
            >
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
            <span style="font-size:0.75rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-brown);">Presets:</span>
            <button type="button" class="shop-filter-chip" style="border:none;" onclick="window.applyCheckerPreset(['retinol','bha'])">Retinol + BHA</button>
            <button type="button" class="shop-filter-chip" style="border:none;" onclick="window.applyCheckerPreset(['vitc','niacinamide'])">Vit C + Niacinamide</button>
            <button type="button" class="shop-filter-chip" style="border:none;" onclick="window.applyCheckerPreset(['retinol','ceramides','hyaluronic'])">Retinol + Ceramides</button>
          </div>
        </div>

        <!-- Currently Selected Bar -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;padding:1rem 1.25rem;background:var(--color-cream);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);margin-bottom:1.8rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span style="font-size:0.78rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);margin-right:0.3rem;">Comparing (${selectedItems.length}/5):</span>
            ${selectedItems.length === 0
              ? '<span style="font-size:0.88rem;color:var(--color-muted-brown);">None selected yet — choose 2 or more below.</span>'
              : selectedItems.map(item => `
                <button type="button" onclick="window.toggleCheckerActive('${item.id}')" style="display:inline-flex;align-items:center;gap:0.4rem;background:var(--color-white);border:1px solid var(--color-deep-brown);color:var(--color-deep-brown);padding:0.32rem 0.8rem;border-radius:var(--radius-pill);font-size:0.82rem;font-weight:700;cursor:pointer;">
                  <span>${item.shortName}</span>
                  <span aria-hidden="true">×</span>
                </button>
              `).join('')}
          </div>
          ${selectedItems.length > 0 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="window.applyCheckerPreset([])" style="padding:0.35rem 0.9rem;font-size:0.78rem;">Clear All</button>` : ''}
        </div>

        <!-- Ingredient Selection Grid -->
        ${filteredCatalog.length === 0 ? `
          <div style="text-align:center;padding:2rem;background:var(--color-cream);border-radius:var(--radius-md);margin-bottom:2rem;">
            <p style="margin:0 0 0.8rem;color:var(--color-muted-brown);">No reference ingredients matched "${state.checkerSearchQuery}".</p>
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.setCheckerSearch('')">Show All Ingredients</button>
          </div>
        ` : `
          <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(215px, 1fr));gap:0.9rem;margin-bottom:2.2rem;">
            ${filteredCatalog.map(ing => {
              const isSelected = selected.includes(ing.id);
              return `
                <button
                  type="button"
                  aria-pressed="${isSelected}"
                  onclick="window.toggleCheckerActive('${ing.id}')"
                  style="text-align:left;padding:1rem 1.15rem;border-radius:var(--radius-md);border:2px solid ${isSelected ? 'var(--color-deep-brown)' : 'var(--color-warm-beige)'};background:${isSelected ? 'var(--color-soft-peach)' : 'var(--color-white)'};cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;gap:0.4rem;transition:all 0.2s ease;"
                >
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
                    <span style="font-weight:700;font-size:0.92rem;color:var(--color-deep-brown);line-height:1.3;">${ing.name}</span>
                    <span style="font-weight:800;font-size:0.95rem;color:var(--color-deep-brown);">${isSelected ? '✓' : '+'}</span>
                  </div>
                  <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--color-muted-rose);">${ing.category}</div>
                  <div style="font-size:0.8rem;color:var(--color-muted-brown);line-height:1.4;">${ing.benefit}</div>
                </button>
              `;
            }).join('')}
          </div>
        `}

        <!-- Compatibility Verdict Output -->
        <div id="compatibilityVerdictContainer" style="background:${overallBg};border:1px solid ${overallBorder};border-radius:var(--radius-card);padding:clamp(1.4rem, 3vw, 2rem);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.8rem;">
            <span class="badge" style="background:var(--color-white);color:${overallTextColor};border:1px solid ${overallBorder};font-weight:800;font-size:0.84rem;">${overallBadge}</span>
            <span style="font-size:0.78rem;color:var(--color-muted-brown);font-weight:700;">Evidence-Based Cosmetic Guidance</span>
          </div>
          <p style="margin:0 0 1.25rem;color:var(--color-deep-brown);font-size:0.98rem;line-height:1.6;">${overallSummary}</p>

          ${selected.length >= 2 ? `
            <div style="display:flex;flex-direction:column;gap:0.9rem;">
              ${evaluation.pairResults.map(pair => {
                const badgeBg = pair.level === 'caution' ? 'var(--status-caution-bg)'
                  : pair.level === 'synergy' ? 'var(--status-synergy-bg)' : 'var(--color-cream)';
                const badgeInk = pair.level === 'caution' ? 'var(--status-caution-ink)'
                  : pair.level === 'synergy' ? 'var(--status-synergy-ink)' : 'var(--color-deep-brown)';
                return `
                  <div style="background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);padding:1.15rem 1.35rem;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.5rem;">
                      <strong style="font-size:0.98rem;color:var(--color-deep-brown);">${pair.nameA} + ${pair.nameB}</strong>
                      <span class="badge" style="background:${badgeBg};color:${badgeInk};font-size:0.76rem;font-weight:800;">${pair.badge}</span>
                    </div>
                    <p style="margin:0 0 0.55rem;font-size:0.88rem;color:var(--color-muted-brown);line-height:1.5;">${pair.summary}</p>
                    <div style="font-size:0.84rem;color:var(--color-deep-brown);background:var(--color-cream);padding:0.65rem 0.85rem;border-radius:var(--radius-sm);">
                      <strong>Usage Precaution:</strong> ${pair.guidance}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            ${selectedItems.length > 0 ? `
              <div style="margin-top:1.25rem;background:var(--color-white);border:1px solid var(--color-warm-beige);border-radius:var(--radius-md);padding:1.1rem 1.35rem;">
                <div style="font-size:0.76rem;font-weight:800;text-transform:uppercase;color:var(--color-muted-rose);margin-bottom:0.55rem;">Individual Active Precautions & Best Time</div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:0.85rem;">
                  ${selectedItems.map(item => `
                    <div style="font-size:0.82rem;line-height:1.5;color:var(--color-muted-brown);">
                      <strong style="color:var(--color-deep-brown);">${item.shortName}</strong> (${item.bestTime}): ${item.precaution}
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          ` : ''}

          <div style="margin-top:1rem;font-size:0.76rem;color:var(--color-muted-brown);">
            Note: Cosmetic compatibility varies by product concentration, formula pH, and personal skin sensitivity. Always patch-test before layering new actives.
          </div>
        </div>
      </div>

      ${matchingProducts.length > 0 ? `
        <div style="margin-top:2.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:1.5rem;flex-wrap:wrap;gap:1rem;">
            <div>
              <span class="eyebrow">Catalog Formulations</span>
              <h2 style="font-size:clamp(1.5rem, 2.8vw, 2rem);margin:0;">Dear Skin Products With Selected Actives</h2>
            </div>
          </div>
          <div class="product-marketplace-grid">
            ${matchingProducts.map(prod => {
              const isWished = state.wishlist.includes(prod.id);
              return `
                <div class="product-marketplace-card">
                  <div class="product-img-box" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">
                    <img src="${prod.image}" alt="${prod.name}">
                    <span class="product-tag-discount" style="background:var(--color-soft-peach);color:var(--color-deep-brown);">${prod.routineStep || prod.category}</span>
                    <button class="product-wishlist-icon ${isWished ? 'active' : ''}" onclick="event.stopPropagation(); window.toggleWishlist('${prod.id}')">${isWished ? '❤️' : '♡'}</button>
                  </div>
                  <div class="product-info-box">
                    <div class="product-brand-tag">${prod.brandName}</div>
                    <h4 class="product-title-h4" onclick="window.switchView('pdp', {productId:'${prod.id}'})" style="cursor:pointer;">${prod.name}</h4>
                    <div class="product-price-row">
                      <span class="current-price">$${Number(prod.price).toFixed(2)}</span>
                      <button class="btn btn-primary btn-sm" onclick="window.addToCart('${prod.id}')">+ Add to Bag</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    `;

    if (preserveSearchFocus) {
      const inp = document.getElementById('checkerSearchInput');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        inp.setSelectionRange(len, len);
      }
    }
  }
  window.evaluateCompatibility = evaluateCompatibility;

  // ==========================================================================
  // 16. AUTH MODAL & SANCTUARY CONTROLLER
  // ==========================================================================
  let currentAuthMode = 'signin';
  const SECURITY_QUESTION_OPTIONS = [
    'What was the name of your first school?',
    'What was your childhood nickname?',
    'What is the name of your favourite childhood friend?',
    'What was the first concert you attended?',
    'What is the name of the city where your parents met?',
    "What was your first pet's name?"
  ];
  const recoveryState = {
    email: '',
    questions: [],
    resetToken: ''
  };

  function validateStrongPassword(pwd) {
    if (!pwd || pwd.length < 8) return 'Password must be at least 8 characters long.';
    if (!/[a-z]/.test(pwd) || !/[A-Z]/.test(pwd) || !/[\d\W_]/.test(pwd)) {
      return 'Password must include uppercase, lowercase, and a number or symbol.';
    }
    return null;
  }

  function clearAuthMessages(source) {
    const prefixes = source ? [source === 'page' ? 'authPage' : 'modalAuth'] : ['authPage', 'modalAuth'];
    prefixes.forEach(p => {
      const errEl = document.getElementById(p + 'Error');
      const okEl = document.getElementById(p + 'Success');
      if (errEl) errEl.style.display = 'none';
      if (okEl) okEl.style.display = 'none';
    });
  }

  function showAuthError(source, msg) {
    const errEl = document.getElementById(source === 'page' ? 'authPageError' : 'modalAuthError');
    if (errEl) {
      errEl.textContent = msg;
      errEl.style.display = 'block';
    }
    window.showToast(msg, '⚠️');
  }

  function showAuthSuccess(source, msg) {
    const okEl = document.getElementById(source === 'page' ? 'authPageSuccess' : 'modalAuthSuccess');
    if (okEl) {
      okEl.textContent = msg;
      okEl.style.display = 'block';
    }
    window.showToast(msg, '✨');
  }

  function populateSecurityDropdowns(prefix) {
    const s1 = document.getElementById(prefix + 'SecQ1');
    const s2 = document.getElementById(prefix + 'SecQ2');
    if (!s1 || !s2) return;
    if (!s1.options.length) {
      SECURITY_QUESTION_OPTIONS.forEach((q, idx) => {
        s1.add(new Option(q, q, idx === 0, idx === 0));
      });
    }
    if (!s2.options.length) {
      SECURITY_QUESTION_OPTIONS.forEach((q, idx) => {
        s2.add(new Option(q, q, idx === 1, idx === 1));
      });
    }
  }

  window.syncSecurityQuestionDropdowns = function (source = 'modal') {
    const prefix = source === 'page' ? 'authPage' : 'modalAuth';
    const s1 = document.getElementById(prefix + 'SecQ1');
    const s2 = document.getElementById(prefix + 'SecQ2');
    if (!s1 || !s2) return;
    populateSecurityDropdowns(prefix);
    Array.from(s2.options).forEach(opt => { opt.disabled = opt.value === s1.value; });
    Array.from(s1.options).forEach(opt => { opt.disabled = opt.value === s2.value; });
    if (s1.value === s2.value) {
      const alt = Array.from(s2.options).find(o => o.value !== s1.value);
      if (alt) s2.value = alt.value;
    }
  };

  window.openAuthModal = function (tab = 'signin') {
    if (!authModalBackdrop) return;
    window.switchAuthTab(tab);
    authModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeAuthModal = function () {
    if (authModalBackdrop) authModalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  const authModalContent = document.getElementById('authModalContent') || (authModalBackdrop ? authModalBackdrop.querySelector('.modal-auth-content') : null);
  let authBackdropMouseDown = false;

  if (authModalCloseBtn) {
    authModalCloseBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      window.closeAuthModal();
    });
  }
  if (authModalContent) {
    authModalContent.addEventListener('click', function (e) {
      e.stopPropagation();
    });
    authModalContent.addEventListener('mousedown', function (e) {
      authBackdropMouseDown = false;
      e.stopPropagation();
    });
  }
  if (authModalBackdrop) {
    authModalBackdrop.addEventListener('mousedown', function (e) {
      authBackdropMouseDown = (e.target === authModalBackdrop);
    });
    authModalBackdrop.addEventListener('click', function (e) {
      if (e.target === authModalBackdrop && authBackdropMouseDown) {
        window.closeAuthModal();
      }
      authBackdropMouseDown = false;
    });
  }

  window.switchAuthTab = function (tab) {
    if (tab === 'forgot' || tab === 'reset') {
      return window.openForgotRecovery(authModalBackdrop && authModalBackdrop.classList.contains('open') ? 'modal' : 'page');
    }
    currentAuthMode = tab === 'register' ? 'register' : 'signin';
    const isReg = currentAuthMode === 'register';

    const styleTab = (id, active) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.background = active ? 'var(--color-white)' : 'transparent';
      el.style.boxShadow = active ? '0 2px 8px rgba(0,0,0,0.06)' : 'none';
      el.style.fontWeight = active ? '700' : '600';
      el.style.color = active ? 'var(--color-deep-espresso)' : 'var(--color-muted-brown)';
    };

    styleTab('authTabSignIn', !isReg);
    styleTab('authTabRegister', isReg);
    styleTab('modalAuthTabSignIn', !isReg);
    styleTab('modalAuthTabRegister', isReg);

    const setDisplay = (id, show, disp = 'block') => {
      const el = document.getElementById(id);
      if (el) el.style.display = show ? disp : 'none';
    };

    // Show tabs + main form, hide recovery view
    setDisplay('modalAuthTabs', true, 'flex');
    setDisplay('modalAuthForm', true, 'flex');
    setDisplay('modalAuthRecoveryWrap', false);
    setDisplay('authPageTabs', true, 'flex');
    setDisplay('authPageForm', true, 'flex');
    setDisplay('authPageRecoveryWrap', false);

    // Titles
    const mTitle = document.getElementById('authModalTitle');
    const mSub = document.getElementById('authModalSubtitle');
    if (mTitle) mTitle.textContent = isReg ? 'Create Your Account' : 'Welcome Back';
    if (mSub) mSub.textContent = isReg
      ? 'Join Dear Skin for personalized skincare routines & order tracking.'
      : 'Sign in to access your personal routine regimen & Glow Score.';

    const pTitle = document.getElementById('authPageTitle');
    const pSub = document.getElementById('authPageSubtitle');
    if (pTitle) pTitle.textContent = isReg ? 'Create Your Account' : 'Welcome Back';
    if (pSub) pSub.textContent = isReg
      ? 'Set up your Dear Skin Sanctuary profile and account recovery questions.'
      : 'Sign in to sync your skincare profile, AM/PM routines, wishlist, and order history.';

    // Modal fields
    setDisplay('modalAuthNameField', isReg, 'flex');
    setDisplay('modalAuthPasswordField', true, 'flex');
    setDisplay('modalAuthPwdHint', isReg, 'block');
    setDisplay('modalAuthForgotLinkWrap', !isReg, 'block');
    setDisplay('modalAuthConfirmField', isReg, 'flex');
    setDisplay('modalAuthSecQWrap', isReg, 'block');

    // Page fields
    setDisplay('authPageNameWrap', isReg);
    setDisplay('authPagePasswordWrap', true);
    setDisplay('authPagePwdHint', isReg);
    setDisplay('authPageForgotLinkWrap', !isReg);
    setDisplay('authPageConfirmWrap', isReg);
    setDisplay('authPageSecQWrap', isReg);

    window.syncSecurityQuestionDropdowns('modal');
    window.syncSecurityQuestionDropdowns('page');

    const modalPwd = document.getElementById('modalAuthInputPassword');
    const pagePwd = document.getElementById('authPagePassword');
    if (modalPwd) modalPwd.required = true;
    if (pagePwd) pagePwd.required = true;

    const btnText = isReg ? 'Create Account' : 'Sign In';
    const modalBtn = document.getElementById('modalAuthSubmitBtn');
    const pageBtn = document.getElementById('authSubmitBtn');
    if (modalBtn) modalBtn.textContent = btnText;
    if (pageBtn) pageBtn.textContent = btnText;

    const switchHtml = isReg
      ? `Already have an account? <button type="button" onclick="window.switchAuthTab('signin')" style="background:none;border:none;padding:0;color:var(--color-deep-espresso);font-weight:700;cursor:pointer;text-decoration:underline;">Sign In</button>`
      : `Don't have an account? <button type="button" onclick="window.switchAuthTab('register')" style="background:none;border:none;padding:0;color:var(--color-deep-espresso);font-weight:700;cursor:pointer;text-decoration:underline;">Sign Up</button>`;
    const mPrompt = document.getElementById('modalAuthSwitchPrompt');
    const pPrompt = document.getElementById('authPageSwitchPrompt');
    if (mPrompt) mPrompt.innerHTML = switchHtml;
    if (pPrompt) pPrompt.innerHTML = switchHtml;

    clearAuthMessages();
  };

  window.openForgotRecovery = function (source = 'modal') {
    currentAuthMode = 'recovery';
    const prefix = source === 'page' ? 'authPage' : 'modalAuth';
    const otherPrefix = source === 'page' ? 'modalAuth' : 'authPage';

    [prefix, otherPrefix].forEach(p => {
      const tabs = document.getElementById(p + 'Tabs');
      const form = document.getElementById(p + 'Form');
      const rec = document.getElementById(p + 'RecoveryWrap');
      if (tabs) tabs.style.display = 'none';
      if (form) form.style.display = 'none';
      if (rec) rec.style.display = 'block';
    });

    const mTitle = document.getElementById('authModalTitle');
    const mSub = document.getElementById('authModalSubtitle');
    if (mTitle) mTitle.textContent = 'Recover Your Account';
    if (mSub) mSub.textContent = 'Verify your identity using your two saved security questions.';
    const pTitle = document.getElementById('authPageTitle');
    const pSub = document.getElementById('authPageSubtitle');
    if (pTitle) pTitle.textContent = 'Recover Your Account';
    if (pSub) pSub.textContent = 'Verify your identity using your two saved security questions.';

    const prefillEmail = (document.getElementById(source === 'page' ? 'authPageEmail' : 'modalAuthInputEmail')?.value || '').trim();
    const recEmailEl = document.getElementById(prefix + 'RecEmail');
    if (recEmailEl && prefillEmail) recEmailEl.value = prefillEmail;

    recoveryState.email = '';
    recoveryState.questions = [];
    recoveryState.resetToken = '';

    setRecoveryStep(prefix, 1);
    clearAuthMessages(source);
  };

  function setRecoveryStep(prefix, step) {
    const s1 = document.getElementById(prefix + 'RecStep1');
    const s2 = document.getElementById(prefix + 'RecStep2');
    const s3 = document.getElementById(prefix + 'RecStep3');
    const badge = document.getElementById(prefix + 'RecoveryStepBadge');
    if (s1) s1.style.display = step === 1 ? 'flex' : 'none';
    if (s2) s2.style.display = step === 2 ? 'flex' : 'none';
    if (s3) s3.style.display = step === 3 ? 'flex' : 'none';
    if (badge) badge.textContent = `Step ${step} of 3`;
  }

  window.handleRecoveryStep1 = async function (source = 'modal') {
    const prefix = source === 'page' ? 'authPage' : 'modalAuth';
    const email = (document.getElementById(prefix + 'RecEmail')?.value || '').trim();
    const btn = document.getElementById(prefix + 'RecBtn1');
    clearAuthMessages(source);
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showAuthError(source, 'Please enter a valid registered email address.');
    }
    if (btn) { btn.disabled = true; btn.textContent = 'Checking...'; }
    try {
      const res = await window.GloworaAPI.auth.recoveryIdentify(email);
      recoveryState.email = email;
      recoveryState.questions = res.questions || [];
      const q1El = document.getElementById(prefix + 'RecQ1Text');
      const q2El = document.getElementById(prefix + 'RecQ2Text');
      if (q1El) q1El.textContent = recoveryState.questions[0] || '';
      if (q2El) q2El.textContent = recoveryState.questions[1] || '';
      const a1El = document.getElementById(prefix + 'RecA1');
      const a2El = document.getElementById(prefix + 'RecA2');
      if (a1El) a1El.value = '';
      if (a2El) a2El.value = '';
      setRecoveryStep(prefix, 2);
    } catch (err) {
      showAuthError(source, err.message || 'Unable to verify account.');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Continue'; }
    }
  };

  window.handleRecoveryStep2 = async function (source = 'modal') {
    const prefix = source === 'page' ? 'authPage' : 'modalAuth';
    const a1 = (document.getElementById(prefix + 'RecA1')?.value || '').trim();
    const a2 = (document.getElementById(prefix + 'RecA2')?.value || '').trim();
    const btn = document.getElementById(prefix + 'RecBtn2');
    clearAuthMessages(source);
    if (!a1 || !a2) {
      return showAuthError(source, 'Please answer both security questions.');
    }
    if (btn) { btn.disabled = true; btn.textContent = 'Verifying...'; }
    try {
      const res = await window.GloworaAPI.auth.recoveryVerify(recoveryState.email, [a1, a2]);
      recoveryState.resetToken = res.resetToken;
      const npEl = document.getElementById(prefix + 'RecNewPwd');
      const cpEl = document.getElementById(prefix + 'RecConfirmPwd');
      if (npEl) npEl.value = '';
      if (cpEl) cpEl.value = '';
      setRecoveryStep(prefix, 3);
    } catch (err) {
      showAuthError(source, err.message || 'Security verification failed.');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Verify Answers'; }
    }
  };

  window.handleRecoveryStep3 = async function (source = 'modal') {
    const prefix = source === 'page' ? 'authPage' : 'modalAuth';
    const password = document.getElementById(prefix + 'RecNewPwd')?.value || '';
    const confirmPassword = document.getElementById(prefix + 'RecConfirmPwd')?.value || '';
    const btn = document.getElementById(prefix + 'RecBtn3');
    clearAuthMessages(source);
    const pwdErr = validateStrongPassword(password);
    if (pwdErr) return showAuthError(source, pwdErr);
    if (password !== confirmPassword) return showAuthError(source, 'Passwords do not match.');
    if (btn) { btn.disabled = true; btn.textContent = 'Updating...'; }
    try {
      const res = await window.GloworaAPI.auth.recoveryReset({
        resetToken: recoveryState.resetToken,
        password,
        confirmPassword
      });
      const emailSaved = recoveryState.email;
      recoveryState.email = '';
      recoveryState.questions = [];
      recoveryState.resetToken = '';
      window.switchAuthTab('signin');
      const signInEmailEl = document.getElementById(source === 'page' ? 'authPageEmail' : 'modalAuthInputEmail');
      if (signInEmailEl && emailSaved) signInEmailEl.value = emailSaved;
      showAuthSuccess(source, res.message || 'Password updated! Please sign in with your new password.');
    } catch (err) {
      showAuthError(source, err.message || 'Could not update password.');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Update Password'; }
    }
  };

  window.handleAuthSubmit = async function (e, source = 'modal') {
    if (e) e.preventDefault();
    const isPage = source === 'page';
    const prefix = isPage ? 'authPage' : 'modalAuth';
    const getVal = (id) => (document.getElementById(id)?.value || '').trim();
    const email = getVal(isPage ? 'authPageEmail' : 'modalAuthInputEmail');
    const password = document.getElementById(isPage ? 'authPagePassword' : 'modalAuthInputPassword')?.value || '';
    const confirmPassword = document.getElementById(isPage ? 'authPageConfirm' : 'modalAuthInputConfirm')?.value || '';
    const name = getVal(isPage ? 'authPageName' : 'modalAuthInputName');
    const submitBtn = document.getElementById(isPage ? 'authSubmitBtn' : 'modalAuthSubmitBtn');

    clearAuthMessages(source);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showAuthError(source, 'Please enter a valid email address.');
    }

    const origBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = currentAuthMode === 'register' ? 'Creating Account...' : 'Signing In...';
    }

    try {
      let authRes;
      if (currentAuthMode === 'register') {
        if (name.length < 2) throw new Error('Full name must be at least 2 characters.');
        const pwdErr = validateStrongPassword(password);
        if (pwdErr) throw new Error(pwdErr);
        if (password !== confirmPassword) throw new Error('Passwords do not match.');

        const q1 = getVal(prefix + 'SecQ1');
        const a1 = getVal(prefix + 'SecA1');
        const q2 = getVal(prefix + 'SecQ2');
        const a2 = getVal(prefix + 'SecA2');
        if (!q1 || !q2 || q1 === q2) {
          throw new Error('Please select two different security questions.');
        }
        if (a1.length < 2 || a2.length < 2) {
          throw new Error('Please provide answers for both security questions.');
        }

        authRes = await window.GloworaAPI.auth.register({
          name,
          email,
          password,
          confirmPassword,
          securityQuestions: [
            { question: q1, answer: a1 },
            { question: q2, answer: a2 }
          ]
        });
      } else {
        if (!password) throw new Error('Please enter your password.');
        authRes = await window.GloworaAPI.auth.login({ email, password });
      }

      await syncAccountDataFromBackend();
      window.closeAuthModal();
      window.showToast(currentAuthMode === 'register' ? `Account created! Welcome, ${authRes.user.name}.` : `Welcome, ${authRes.user.name}!`, '✨');
      if (typeof window.hasPendingSpinReward === 'function' && window.hasPendingSpinReward()) {
        window.switchView('storefront');
        if (typeof window.resumePendingSpinRewardClaim === 'function') {
          window.resumePendingSpinRewardClaim();
        }
        return;
      }
      window.switchView('dashboard');
    } catch (err) {
      showAuthError(source, err.message || 'Authentication failed.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origBtnText || (currentAuthMode === 'register' ? 'Create Account' : 'Sign In');
      }
    }
  };

  window.handleConciergeEnquirySubmit = async function (e) {
    if (e) e.preventDefault();
    const form = document.getElementById('conciergeEnquiryForm');
    const errBox = document.getElementById('conciergeEnquiryError');
    const okBox = document.getElementById('conciergeEnquirySuccess');
    const btn = document.getElementById('conciergeSubmitBtn');
    const name = (document.getElementById('conciergeNameInput')?.value || '').trim();
    const email = (document.getElementById('conciergeEmailInput')?.value || '').trim();
    const phone = (document.getElementById('conciergePhoneInput')?.value || '').trim();
    const subject = (document.getElementById('conciergeSubjectInput')?.value || 'General Skincare Enquiry').trim();
    const message = (document.getElementById('conciergeMessageInput')?.value || '').trim();

    if (errBox) errBox.style.display = 'none';
    if (okBox) okBox.style.display = 'none';

    const showErr = (msg) => {
      if (errBox) { errBox.textContent = msg; errBox.style.display = 'block'; }
      window.showToast(msg, '⚠️');
    };

    if (name.length < 2) return showErr('Please enter your full name (at least 2 characters).');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showErr('Please provide a valid email address.');
    if (message.length < 2) return showErr('Please enter your enquiry message.');

    const origText = btn ? btn.textContent : 'Send Message →';
    if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
    try {
      let res;
      if (window.GloworaAPI && window.GloworaAPI.commerce && typeof window.GloworaAPI.commerce.createEnquiry === 'function') {
        res = await window.GloworaAPI.commerce.createEnquiry({ name, email, phone, subject, message });
      } else {
        const rawRes = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, subject, message })
        });
        res = await rawRes.json();
        if (!rawRes.ok) throw new Error(res.error || 'Could not send enquiry.');
      }
      if (okBox) {
        okBox.textContent = `✓ ${res.message || 'Your enquiry has been sent!'}`;
        okBox.style.display = 'block';
      }
      if (form) form.reset();
      window.showToast('Enquiry sent! Our skincare concierge will contact you shortly.', '💌');
    } catch (err) {
      showErr(err.message || 'Could not send enquiry. Please try again.');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = origText; }
    }
  };

  window.openLogoutConfirm = function () {
    if (typeof window.closeMobileMenu === 'function') window.closeMobileMenu();
    const backdrop = document.getElementById('logoutConfirmBackdrop');
    if (!backdrop) {
      return window.handleLogout();
    }
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    const cancelBtn = document.getElementById('logoutCancelBtn');
    if (cancelBtn) setTimeout(() => cancelBtn.focus(), 40);
  };

  window.closeLogoutConfirm = function () {
    const backdrop = document.getElementById('logoutConfirmBackdrop');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  window.confirmLogout = async function () {
    const btn = document.getElementById('logoutConfirmBtn');
    if (btn) btn.disabled = true;
    try {
      await window.handleLogout({ redirect: 'storefront' });
    } finally {
      if (btn) btn.disabled = false;
      window.closeLogoutConfirm();
    }
  };

  const logoutBackdropEl = document.getElementById('logoutConfirmBackdrop');
  if (logoutBackdropEl) {
    logoutBackdropEl.addEventListener('click', function (e) {
      if (e.target === logoutBackdropEl) window.closeLogoutConfirm();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && logoutBackdropEl && logoutBackdropEl.classList.contains('open')) {
      window.closeLogoutConfirm();
    }
  });

  window.handleLogout = async function (opts = {}) {
    try {
      if (window.GloworaAPI && window.GloworaAPI.auth) {
        await window.GloworaAPI.auth.logout();
      }
    } catch (_) {
      // Clear local session state cleanly regardless
    }

    state.authUser = null;
    state.orders = [];
    state.userRewards = [];
    state.routineHistory = [];
    state.dashboardTab = 'overview';
    state.user = {
      name: 'Guest',
      email: '',
      skinType: 'Combination Dehydrated',
      concerns: ['Dryness & Dehydration', 'Loss of Luminosity'],
      ingredientPreferences: ['Snail Mucin', 'Niacinamide', 'Centella'],
      avoidIngredients: [],
      streak: 1,
      barrierScore: 82,
      loyaltyPoints: 0,
      shippingAddress: ''
    };
    state.wishlist = [];
    state.cart = [];
    state.appliedPromo = null;
    state.discountPercent = 0;

    ['glowora_user', 'glowora_wishlist', 'glowora_cart', 'glowora_quiz', 'glowora_am_routine', 'glowora_pm_routine', 'glowora_tracker_date'].forEach(k => {
      try { localStorage.removeItem(k); } catch (_) {}
    });

    const dashContent = document.getElementById('dashboardTabContent');
    if (dashContent) dashContent.innerHTML = '';
    const adminContent = document.getElementById('adminPortalContainer');
    if (adminContent) adminContent.innerHTML = '';

    document.querySelectorAll('.dash-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.dashTab === 'overview');
    });

    syncAuthUI();
    updateBadges();
    renderCart();
    syncHomepageWishlistButtons();
    window.showToast('You have been logged out securely.', '🔒');

    const redirectView = (opts && opts.redirect) || 'storefront';
    window.switchView(redirectView);
  };

  // Hero Campaign Product Click Handler
  window.handleHeroProductClick = function (productId) {
    window.openPdpModal(productId);
  };

  // ==========================================================================
  // 17. HERO CAROUSEL CONTROLLER (Preserved 4s interval, 700ms transition)
  // ==========================================================================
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
        }, 4000);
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

  // ==========================================================================
  // 17B. PROMOTIONAL TRIO CAROUSEL CONTROLLER
  // ==========================================================================
  function initPromoTrioCarousel() {
    const track = document.getElementById('promoTrioTrack');
    const prevBtn = document.getElementById('promoPrevBtn');
    const nextBtn = document.getElementById('promoNextBtn');
    const dots = document.querySelectorAll('#promoCarouselDots .promo-dot');

    if (!track) return;

    function getCardWidth() {
      const card = track.querySelector('.promo-card');
      return card ? card.offsetWidth + 16 : 350;
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        track.scrollBy({ left: -getCardWidth(), behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        track.scrollBy({ left: getCardWidth(), behavior: 'smooth' });
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        const targetIndex = parseInt(dot.getAttribute('data-promo-target'), 10);
        const card = track.children[targetIndex];
        if (card) {
          track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
        }
      });
    });

    // Update active dot on scroll
    let scrollTimeout;
    track.addEventListener('scroll', function () {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(function () {
        const scrollLeft = track.scrollLeft;
        const cardW = getCardWidth();
        const activeIdx = Math.min(dots.length - 1, Math.max(0, Math.round(scrollLeft / cardW)));
        dots.forEach(function (d, i) {
          d.classList.toggle('active', i === activeIdx);
          d.setAttribute('aria-selected', i === activeIdx ? 'true' : 'false');
        });
      }, 50);
    });
  }

  // ==========================================================================
  // 17C. NEW ARRIVALS HORIZONTAL CAROUSEL CONTROLLER
  // ==========================================================================
  function initNewArrivalsCarousel() {
    const row = document.getElementById('newArrivalsRow');
    const prevBtn = document.getElementById('newArrivalsPrevBtn');
    const nextBtn = document.getElementById('newArrivalsNextBtn');

    if (!row) return;

    function getScrollStep() {
      const card = row.querySelector('.new-arrival-card-v2');
      if (card) {
        const cardWidth = card.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(row).gap) || 20;
        return (cardWidth + gap) * 2; // scroll ~1-2 cards per click
      }
      return 380;
    }

    function updateArrows() {
      if (!prevBtn || !nextBtn) return;
      const maxScroll = Math.max(0, row.scrollWidth - row.clientWidth);
      const atStart = row.scrollLeft <= 5;
      const atEnd = row.scrollLeft >= maxScroll - 5;

      prevBtn.disabled = atStart;
      prevBtn.style.opacity = atStart ? '0.35' : '1';
      prevBtn.style.cursor = atStart ? 'not-allowed' : 'pointer';

      nextBtn.disabled = atEnd;
      nextBtn.style.opacity = atEnd ? '0.35' : '1';
      nextBtn.style.cursor = atEnd ? 'not-allowed' : 'pointer';
    }

    if (prevBtn) {
      prevBtn.onclick = function (e) {
        e.preventDefault();
        row.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
      };
    }

    if (nextBtn) {
      nextBtn.onclick = function (e) {
        e.preventDefault();
        row.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
      };
    }

    row.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();

    // Mouse Drag to Scroll
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let hasMoved = false;

    row.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      isDown = true;
      hasMoved = false;
      row.classList.add('is-dragging');
      startX = e.pageX - row.offsetLeft;
      scrollLeft = row.scrollLeft;
    });

    window.addEventListener('mouseup', function () {
      if (!isDown) return;
      isDown = false;
      row.classList.remove('is-dragging');
      setTimeout(function () { hasMoved = false; }, 60);
    });

    row.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - row.offsetLeft;
      const walk = (x - startX) * 1.4;
      if (Math.abs(walk) > 4) {
        hasMoved = true;
      }
      row.scrollLeft = scrollLeft - walk;
    });

    // Prevent navigation / modal click if dragging
    row.addEventListener('click', function (e) {
      if (hasMoved) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  // ==========================================================================
  // 17B. LUXURY BRANDS SHOWCASE CAROUSEL (Section 6)
  // ==========================================================================
  function initLuxuryBrandsCarousel() {
    const grid = document.getElementById('luxuryBrandsGrid');
    const prevBtn = document.getElementById('luxuryPrevBtn');
    const nextBtn = document.getElementById('luxuryNextBtn');
    const dotsContainer = document.getElementById('luxuryPaginationDots');
    if (!grid) return;

    const cards = grid.querySelectorAll('.spotlight-brand-card, .luxury-brand-card');
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.luxury-dot') : [];
    const totalPages = dots.length || 4;
    let currentPage = 0;

    function goToPage(pageIndex) {
      if (pageIndex < 0) pageIndex = 0;
      if (pageIndex >= totalPages) pageIndex = totalPages - 1;
      currentPage = pageIndex;

      // Soft slide animation feedback on cards
      cards.forEach((card, idx) => {
        card.style.opacity = '0.7';
        card.style.transform = 'translateY(4px)';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = '';
        }, 120 + (idx % 4) * 30);
      });

      dots.forEach(function (dot, idx) {
        const isActive = idx === currentPage;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      if (prevBtn) {
        prevBtn.style.opacity = currentPage === 0 ? '0.45' : '1';
      }
      if (nextBtn) {
        nextBtn.style.opacity = currentPage === totalPages - 1 ? '0.45' : '1';
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.preventDefault();
        goToPage(currentPage - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.preventDefault();
        goToPage(currentPage + 1);
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function (e) {
        e.preventDefault();
        goToPage(idx);
      });
    });

    goToPage(0);
  }

  // ==========================================================================
  // 17D. "PICK YOUR FAV" STEP-BY-STEP ROTATING ELLIPSE (Section 5)
  // ==========================================================================
  function initPickYourFavEllipse() {
    const assembly = document.getElementById('ellipseRotatingAssembly');
    if (!assembly) return;

    const uprightNodes = assembly.querySelectorAll('.fav-holder-upright');
    let currentAngle = 0;
    const STEP_ANGLE = 15; // 15 degrees per step
    const DURATION_MS = 700; // 700ms smooth transition
    const PAUSE_MS = 1500; // 1.5s pause
    const INTERVAL_MS = DURATION_MS + PAUSE_MS; // 2200ms

    function step() {
      currentAngle += STEP_ANGLE;
      assembly.style.transition = 'transform ' + DURATION_MS + 'ms cubic-bezier(0.4, 0, 0.2, 1)';
      assembly.style.transform = 'rotate(' + currentAngle + 'deg)';

      // Counter-rotate product render and its inner category label together to keep both strictly upright
      uprightNodes.forEach(function (node) {
        node.style.transition = 'transform ' + DURATION_MS + 'ms cubic-bezier(0.4, 0, 0.2, 1)';
        node.style.transform = 'rotate(' + (-currentAngle) + 'deg)';
      });
    }

    let intervalId = setInterval(step, INTERVAL_MS);

    // Pause on hover so user can inspect miniature 3D products or click tooltips
    assembly.addEventListener('mouseenter', function () {
      clearInterval(intervalId);
    });
    assembly.addEventListener('mouseleave', function () {
      clearInterval(intervalId);
      intervalId = setInterval(step, INTERVAL_MS);
    });
  }

  // ==========================================================================
  // 18. INITIALIZE APPLICATION
  // ==========================================================================
  initHeroCarousel();
  initPromoTrioCarousel();
  initNewArrivalsCarousel();
  initPickYourFavEllipse();
  initLuxuryBrandsCarousel();
  initCollectionsMegaMenu();
  initBrandsMegaMenu();
  updateBadges();
  syncHomepageWishlistButtons();
  renderCart();
  syncAuthUI();
  updateHeaderAppearance();
  applyRouteFromUrl(false);

  // Hydrate catalog and user account session dynamically from backend SQLite API
  window.refreshCatalogFromBackend().then(() => {
    syncAccountDataFromBackend();
  });
});
