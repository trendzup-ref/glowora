/**
 * Glowora Backend API Client
 * Connects frontend views to RESTful SQLite-backed Express/Node HTTP endpoints.
 */
(function (global) {
  async function apiRequest(path, options = {}) {
    const fetchOpts = {
      method: options.method || 'GET',
      credentials: 'same-origin',
      headers: { ...(options.headers || {}) }
    };

    if (options.body !== undefined) {
      fetchOpts.headers['Content-Type'] = 'application/json';
      fetchOpts.body = typeof options.body === 'string' ? options.body : JSON.stringify(options.body);
    }

    const res = await fetch(path, fetchOpts);
    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch (_) {
      data = { error: text || 'Unexpected server response.' };
    }

    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  function qs(params) {
    const sp = new URLSearchParams();
    Object.entries(params || {}).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        sp.set(k, String(v));
      }
    });
    const str = sp.toString();
    return str ? `?${str}` : '';
  }

  global.GloworaAPI = {
    auth: {
      me: () => apiRequest('/api/auth/me'),
      securityQuestions: () => apiRequest('/api/auth/security-questions'),
      register: (payload) => apiRequest('/api/auth/register', { method: 'POST', body: payload }),
      login: (payload) => apiRequest('/api/auth/login', { method: 'POST', body: payload }),
      logout: () => apiRequest('/api/auth/logout', { method: 'POST' }),
      recoveryIdentify: (email) => apiRequest('/api/auth/recovery/identify', { method: 'POST', body: { email } }),
      recoveryVerify: (email, answers) => apiRequest('/api/auth/recovery/verify', { method: 'POST', body: { email, answers } }),
      recoveryReset: (payload) => apiRequest('/api/auth/recovery/reset', { method: 'POST', body: payload })
    },
    profile: {
      get: () => apiRequest('/api/profile'),
      update: (payload) => apiRequest('/api/profile', { method: 'PUT', body: payload }),
      getSkinPrefs: () => apiRequest('/api/skin-preferences'),
      updateSkinPrefs: (payload) => apiRequest('/api/skin-preferences', { method: 'PUT', body: payload }),
      submitQuiz: (answers) => apiRequest('/api/quiz/submit', { method: 'POST', body: answers })
    },
    catalog: {
      products: (filters) => apiRequest('/api/products' + qs(filters)),
      product: (id) => apiRequest(`/api/products/${encodeURIComponent(id)}`),
      categories: () => apiRequest('/api/categories'),
      brands: () => apiRequest('/api/brands'),
      brand: (id) => apiRequest(`/api/brands/${encodeURIComponent(id)}`),
      recommendations: (params) => apiRequest('/api/recommendations' + qs(params)),
      ingredients: (q) => apiRequest('/api/ingredients' + qs({ q })),
      compareIngredients: (ingredients) => apiRequest('/api/ingredients/compare', { method: 'POST', body: { ingredients } })
    },
    routines: {
      get: () => apiRequest('/api/routines'),
      replace: (period, items) => apiRequest(`/api/routines/${period}`, { method: 'PUT', body: { items } }),
      addItem: (period, productId) => apiRequest(`/api/routines/${period}/items`, { method: 'POST', body: { productId } }),
      removeItem: (period, productId) => apiRequest(`/api/routines/${period}/items/${encodeURIComponent(productId)}`, { method: 'DELETE' }),
      getTracking: (date) => apiRequest('/api/routine-tracking' + qs({ date })),
      updateTracking: (payload) => apiRequest('/api/routine-tracking', { method: 'PUT', body: payload })
    },
    commerce: {
      getCart: () => apiRequest('/api/cart'),
      addCartItem: (productId, size, quantity) => apiRequest('/api/cart/items', { method: 'POST', body: { productId, size, quantity } }),
      updateCartItem: (productId, size, quantity) => apiRequest('/api/cart/items', { method: 'PATCH', body: { productId, size, quantity } }),
      removeCartItem: (productId, size) => apiRequest('/api/cart/items', { method: 'DELETE', body: { productId, size } }),
      setPromo: (code) => apiRequest('/api/cart/promo', { method: 'POST', body: { code } }),
      getWishlist: () => apiRequest('/api/wishlist'),
      addWishlist: (productId) => apiRequest(`/api/wishlist/${encodeURIComponent(productId)}`, { method: 'POST' }),
      removeWishlist: (productId) => apiRequest(`/api/wishlist/${encodeURIComponent(productId)}`, { method: 'DELETE' }),
      getOrders: () => apiRequest('/api/orders'),
      createOrder: (payload) => apiRequest('/api/orders', { method: 'POST', body: payload }),
      getReviews: (productId) => apiRequest(`/api/products/${encodeURIComponent(productId)}/reviews`),
      createReview: (productId, payload) => apiRequest(`/api/products/${encodeURIComponent(productId)}/reviews`, { method: 'POST', body: payload }),
      subscribeNewsletter: (email) => apiRequest('/api/newsletter', { method: 'POST', body: { email } }),
      getRewards: () => apiRequest('/api/rewards'),
      claimReward: (payload) => apiRequest('/api/rewards/claim', { method: 'POST', body: payload }),
      createEnquiry: (payload) => apiRequest('/api/enquiries', { method: 'POST', body: payload })
    },
    payments: {
      getRazorpayConfig: () => apiRequest('/api/payments/razorpay/config'),
      createRazorpayOrder: (payload) => apiRequest('/api/payments/razorpay/order', { method: 'POST', body: payload }),
      verifyRazorpayPayment: (payload) => apiRequest('/api/payments/razorpay/verify', { method: 'POST', body: payload }),
      reportRazorpayStatus: (payload) => apiRequest('/api/payments/razorpay/status', { method: 'POST', body: payload })
    },
    adminAuth: {
      me: () => apiRequest('/api/admin/auth/me'),
      login: (payload) => apiRequest('/api/admin/auth/login', { method: 'POST', body: payload }),
      logout: () => apiRequest('/api/admin/auth/logout', { method: 'POST' }),
      forgotPassword: (email) => apiRequest('/api/admin/auth/forgot-password', { method: 'POST', body: { email } }),
      resetPassword: (payload) => apiRequest('/api/admin/auth/reset-password', { method: 'POST', body: payload })
    },
    admin: {
      overview: () => apiRequest('/api/admin/overview'),
      products: (q) => apiRequest('/api/admin/products' + qs({ q })),
      createProduct: (payload) => apiRequest('/api/admin/products', { method: 'POST', body: payload }),
      updateProduct: (id, payload) => apiRequest(`/api/admin/products/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
      deleteProduct: (id) => apiRequest(`/api/admin/products/${encodeURIComponent(id)}`, { method: 'DELETE' }),
      uploadImage: (dataUrl) => apiRequest('/api/admin/uploads', { method: 'POST', body: { dataUrl } }),
      inventory: () => apiRequest('/api/admin/inventory'),
      inventoryLogs: () => apiRequest('/api/admin/inventory/logs'),
      updateInventory: (id, payload) => apiRequest(`/api/admin/inventory/${encodeURIComponent(id)}`, { method: 'PATCH', body: payload }),
      categories: () => apiRequest('/api/admin/categories'),
      createCategory: (payload) => apiRequest('/api/admin/categories', { method: 'POST', body: payload }),
      updateCategory: (id, payload) => apiRequest(`/api/admin/categories/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
      deleteCategory: (id) => apiRequest(`/api/admin/categories/${encodeURIComponent(id)}`, { method: 'DELETE' }),
      brands: () => apiRequest('/api/admin/brands'),
      createBrand: (payload) => apiRequest('/api/admin/brands', { method: 'POST', body: payload }),
      updateBrand: (id, payload) => apiRequest(`/api/admin/brands/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
      orders: (filters) => apiRequest('/api/admin/orders' + qs(filters)),
      orderDetails: (id) => apiRequest(`/api/admin/orders/${encodeURIComponent(id)}`),
      updateOrderStatus: (id, status) => apiRequest(`/api/admin/orders/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: { status } }),
      users: () => apiRequest('/api/admin/users'),
      userDetails: (id) => apiRequest(`/api/admin/users/${encodeURIComponent(id)}`),
      updateUser: (id, payload) => apiRequest(`/api/admin/users/${encodeURIComponent(id)}`, { method: 'PATCH', body: payload }),
      reviews: () => apiRequest('/api/admin/reviews'),
      moderateReview: (id, status) => apiRequest(`/api/admin/reviews/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: { status } }),
      deleteReview: (id) => apiRequest(`/api/admin/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' }),
      collections: () => apiRequest('/api/admin/collections'),
      createCollection: (payload) => apiRequest('/api/admin/collections', { method: 'POST', body: payload }),
      updateCollection: (id, payload) => apiRequest(`/api/admin/collections/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
      updateCollectionProducts: (id, productIds) => apiRequest(`/api/admin/collections/${encodeURIComponent(id)}/products`, { method: 'PUT', body: { productIds } }),
      deleteCollection: (id) => apiRequest(`/api/admin/collections/${encodeURIComponent(id)}`, { method: 'DELETE' }),
      concerns: () => apiRequest('/api/admin/concerns'),
      recommendations: (params) => apiRequest('/api/admin/recommendations' + qs(params)),
      enquiries: (filters) => apiRequest('/api/admin/enquiries' + qs(filters)),
      enquiryDetails: (id) => apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}`),
      updateEnquiry: (id, payload) => apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'PATCH', body: payload }),
      deleteEnquiry: (id) => apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'DELETE' }),
      settings: () => apiRequest('/api/admin/settings'),
      updateSettings: (payload) => apiRequest('/api/admin/settings', { method: 'PUT', body: payload })
    }
  };
})(window);
