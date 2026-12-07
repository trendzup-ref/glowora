/**
 * Dear Skin - Spin & Win Interactive Wheel Engine
 * Preserves exact promotional banner & 8-wedge wheel visual design.
 * Integrates wheel spin physics, segment-matched rewards, persistent Won / Pending Login / Claimed state,
 * and backend authentication + /api/rewards/claim persistence.
 */
(function () {
  'use strict';

  // 8 PRIZE SEGMENTS FOR POPUP INTERACTIVE WHEEL
  const PRIZES = [
    {
      id: 'prize-5',
      name: '5% OFF',
      subtext: 'Site-wide',
      description: 'An instant 5% privilege discount across all verified partner brands.',
      prefix: 'GLOW-5OFF',
      bg: '#FFF1E8',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: '5% PRIVILEGE'
    },
    {
      id: 'prize-10',
      name: '10% OFF',
      subtext: 'Over ₹50',
      description: 'Enjoy 10% off on all authentic skincare & luxury beauty collections.',
      prefix: 'GLOW-10OFF',
      bg: '#FFD4E2',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: '10% DISCOUNT'
    },
    {
      id: 'prize-15',
      name: '15% OFF',
      subtext: 'Curated Order',
      description: 'Receive 15% off your curated multi-brand skincare basket.',
      prefix: 'GLOW-15OFF',
      bg: '#FFF1E8',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: '15% DISCOUNT'
    },
    {
      id: 'prize-20',
      name: '20% OFF',
      subtext: 'Bestsellers',
      description: 'Unlock 20% off on award-winning barrier serums and moisturizers.',
      prefix: 'GLOW-20OFF',
      bg: '#FFD4E2',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: '20% DISCOUNT'
    },
    {
      id: 'prize-freegift',
      name: 'FREE GIFT',
      subtext: 'Deluxe Mini',
      description: 'A deluxe mini COSRX Snail Essence or Laneige Sleep Mask with your purchase.',
      prefix: 'GLOW-LUXGIFT',
      bg: '#FFF1E8',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: 'FREE BEAUTY GIFT'
    },
    {
      id: 'prize-freeship',
      name: 'FREE SHIPPING',
      isFreeShipping: true,
      subtext: 'Complimentary',
      description: 'Complimentary priority climate-controlled shipping on your next order.',
      prefix: 'GLOW-FREESHIP',
      bg: '#FFD4E2',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: 'FREE SHIPPING'
    },
    {
      id: 'prize-25',
      name: '25% OFF',
      subtext: 'Min. Order',
      description: 'Grand Fortune: 25% off on your entire high-potency skincare ritual.',
      prefix: 'GLOW-25VIP',
      bg: '#FFF1E8',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: 'GRAND VIP DISCOUNT'
    },
    {
      id: 'prize-extrareward',
      name: 'EXTRA REWARD',
      isExtraReward: true,
      subtext: '24 Points',
      description: '24 Extra Dear Skin Devotee Points credited straight to your sanctuary account.',
      prefix: 'GLOW-24PTS',
      bg: '#FFD4E2',
      textColor: '#3A0E20',
      subColor: '#5E2537',
      badge: 'EXTRA REWARD'
    }
  ];

  // BANNER DECORATIVE SEGMENTS (PRESERVED DESIGN)
  const BANNER_SEGMENTS = [
    { id: '5off', name: '5% OFF', sub: 'Site-wide', bg: '#FFF1E8', color: '#3A0E20', subColor: '#5E2537' },
    { id: '10off', name: '10% OFF', sub: 'Over ₹50', bg: '#FFD4E2', color: '#3A0E20', subColor: '#5E2537' },
    { id: '15off', name: '15% OFF', sub: 'Curated Order', bg: '#FFF1E8', color: '#3A0E20', subColor: '#5E2537' },
    { id: '20off', name: '20% OFF', sub: 'Bestsellers', bg: '#FFD4E2', color: '#3A0E20', subColor: '#5E2537' },
    { id: 'freegift', name: 'FREE GIFT', sub: 'Deluxe Mini', bg: '#FFF1E8', color: '#3A0E20', subColor: '#5E2537' },
    { id: 'freeship', name: 'FREE SHIPPING', isFreeShipping: true, sub: '', bg: '#FFD4E2', color: '#3A0E20', subColor: '#5E2537' },
    { id: '25off', name: '25% OFF', sub: 'Min. Order', bg: '#FFF1E8', color: '#3A0E20', subColor: '#5E2537' },
    { id: 'extrareward', name: 'EXTRA REWARD', isExtraReward: true, sub: '24 Points', bg: '#FFD4E2', color: '#3A0E20', subColor: '#5E2537' }
  ];

  const PENDING_REWARD_KEY = 'glowora_pending_spin_reward';
  const LEGACY_KEYS = ['glowora_user_auth_state', 'glowora_spin_win_session', 'glowora_claimed_vouchers'];

  const state = {
    isSpinning: false,
    isClaiming: false,
    currentRotation: 0,
    pendingReward: null, // { rewardKey, prizeId, prizeName, subtext, description, badge, couponCode, status: 'Won' | 'Pending Login' | 'Claimed', wonAt }
    lastClaimedReward: null,
    activeSpinTimer: null,
    activeTransitionHandler: null
  };

  function getAuthUser() {
    return typeof window.__gloworaAuthUser === 'function' ? window.__gloworaAuthUser() : null;
  }

  function loadPendingReward() {
    try {
      const raw = localStorage.getItem(PENDING_REWARD_KEY) || sessionStorage.getItem(PENDING_REWARD_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.rewardKey || !parsed.prizeId || parsed.status === 'Claimed') return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function persistPendingReward(reward) {
    state.pendingReward = reward;
    try {
      if (reward && reward.status !== 'Claimed') {
        const serialized = JSON.stringify(reward);
        localStorage.setItem(PENDING_REWARD_KEY, serialized);
        sessionStorage.setItem(PENDING_REWARD_KEY, serialized);
      } else {
        localStorage.removeItem(PENDING_REWARD_KEY);
        sessionStorage.removeItem(PENDING_REWARD_KEY);
      }
    } catch (_) {
      // ignore storage quota failures
    }
    updateUI();
    updateAuthPendingRewardBanner();
  }

  function clearPendingReward() {
    state.pendingReward = null;
    try {
      localStorage.removeItem(PENDING_REWARD_KEY);
      sessionStorage.removeItem(PENDING_REWARD_KEY);
    } catch (_) {}
    updateUI();
    updateAuthPendingRewardBanner();
  }

  function getPrizeByAngle(finalAngle) {
    const sliceAngle = 360 / PRIZES.length; // 45 deg
    const normalizedRot = ((finalAngle % 360) + 360) % 360;
    // Wheel rotates clockwise by normalizedRot degrees; top needle sits at 0 deg.
    // Slice i starts at i * 45 deg and ends at (i + 1) * 45 deg clockwise from 12 o'clock.
    const pointUnderNeedle = ((360 - normalizedRot) % 360 + 360) % 360;
    const index = Math.floor(pointUnderNeedle / sliceAngle) % PRIZES.length;
    return { index, prize: PRIZES[index] };
  }

  function init() {
    LEGACY_KEYS.forEach(k => {
      try { localStorage.removeItem(k); } catch (_) {}
    });
    state.pendingReward = loadPendingReward();
    renderBannerDecorativeWheel();
    renderModalInteractiveWheel();
    renderBezelGoldenStuds();
    bindEvents();
    updateUI();
    updateAuthPendingRewardBanner();
  }

  // 1. RENDER DECORATIVE WHEEL ON BANNER (BLEEDING WHEEL - PRESERVED DESIGN)
  function renderBannerDecorativeWheel() {
    const container = document.getElementById('bleedWheelSvgContainer');
    if (!container) return;

    const size = 520;
    const center = size / 2;
    const radius = 250;
    const anglePerSlice = 360 / BANNER_SEGMENTS.length;

    const startRad = (-anglePerSlice / 2) * (Math.PI / 180);
    const endRad = (anglePerSlice / 2) * (Math.PI / 180);

    const x1 = center + radius * Math.sin(startRad);
    const y1 = center - radius * Math.cos(startRad);
    const x2 = center + radius * Math.sin(endRad);
    const y2 = center - radius * Math.cos(endRad);

    const sectorPathD = `M ${center} ${center} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;

    let svgHtml = `
      <svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;">
        <defs>
          <linearGradient id="goldDivideGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFE099"/>
            <stop offset="50%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#997A26"/>
          </linearGradient>
        </defs>
        <g>
    `;

    BANNER_SEGMENTS.forEach((seg, idx) => {
      const rotation = idx * anglePerSlice + 22.5;
      const shouldFlip = rotation > 135 && rotation < 255;

      let textContent = '';
      if (seg.isFreeShipping) {
        textContent = `
          <text x="${center}" y="76" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="12" fill="${seg.color}" text-anchor="middle" dominant-baseline="central">FREE</text>
          <text x="${center}" y="92" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="11" fill="${seg.color}" text-anchor="middle" dominant-baseline="central">SHIPPING</text>
        `;
      } else if (seg.isExtraReward) {
        textContent = `
          <text x="${center}" y="80" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="11" letter-spacing="0.02em" fill="${seg.color}" text-anchor="middle" dominant-baseline="central">EXTRA REWARD</text>
          <text x="${center}" y="97" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="8.8" fill="${seg.subColor}" text-anchor="middle" dominant-baseline="central">${seg.sub}</text>
        `;
      } else {
        const headingSize = seg.name === 'FREE GIFT' ? '13' : '14.5';
        textContent = `
          <text x="${center}" y="82" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="${headingSize}" fill="${seg.color}" text-anchor="middle" dominant-baseline="central">${seg.name}</text>
          <text x="${center}" y="99" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="8.8" fill="${seg.subColor}" text-anchor="middle" dominant-baseline="central">${seg.sub}</text>
        `;
      }

      const textBlock = shouldFlip
        ? `<g transform="rotate(180 ${center} 88)">${textContent}</g>`
        : textContent;

      svgHtml += `
        <g transform="rotate(${rotation} ${center} ${center})">
          <path d="${sectorPathD}" fill="${seg.bg}" />
          <line x1="${center}" y1="${center}" x2="${x1.toFixed(2)}" y2="${y1.toFixed(2)}" stroke="url(#goldDivideGrad)" stroke-width="1.5" />
          <line x1="${center}" y1="${center}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="url(#goldDivideGrad)" stroke-width="1.5" />
          ${textBlock}
        </g>
      `;
    });

    svgHtml += `</g></svg>`;
    container.innerHTML = svgHtml;
  }

  // 2. RENDER INTERACTIVE WHEEL INSIDE POPUP MODAL (IDENTICAL 8 SEGMENTS)
  function renderModalInteractiveWheel() {
    const container = document.getElementById('modalWheelSvgContainer');
    if (!container) return;

    const size = 520;
    const center = size / 2;
    const radius = 250;
    const anglePerSlice = 360 / PRIZES.length;

    const startRad = (-anglePerSlice / 2) * (Math.PI / 180);
    const endRad = (anglePerSlice / 2) * (Math.PI / 180);

    const x1 = center + radius * Math.sin(startRad);
    const y1 = center - radius * Math.cos(startRad);
    const x2 = center + radius * Math.sin(endRad);
    const y2 = center - radius * Math.cos(endRad);

    const sectorPathD = `M ${center} ${center} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;

    let svgHtml = `
      <svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;">
        <defs>
          <linearGradient id="modalGoldDivideGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFE099"/>
            <stop offset="50%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#997A26"/>
          </linearGradient>
        </defs>
        <g id="modalWheelRotationGroup">
    `;

    PRIZES.forEach((prize, idx) => {
      const rotation = idx * anglePerSlice + 22.5;
      const shouldFlip = rotation > 135 && rotation < 255;

      let textContent = '';
      if (prize.isFreeShipping) {
        textContent = `
          <text x="${center}" y="76" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="12" fill="${prize.textColor}" text-anchor="middle" dominant-baseline="central">FREE</text>
          <text x="${center}" y="92" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="11" fill="${prize.textColor}" text-anchor="middle" dominant-baseline="central">SHIPPING</text>
        `;
      } else if (prize.isExtraReward) {
        textContent = `
          <text x="${center}" y="80" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="11" letter-spacing="0.02em" fill="${prize.textColor}" text-anchor="middle" dominant-baseline="central">EXTRA REWARD</text>
          <text x="${center}" y="97" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="8.8" fill="${prize.subColor || '#5E2537'}" text-anchor="middle" dominant-baseline="central">${prize.subtext}</text>
        `;
      } else {
        const headingSize = prize.name === 'FREE GIFT' ? '13' : '14.5';
        textContent = `
          <text x="${center}" y="82" font-family="'Playfair Display', Georgia, serif" font-weight="800" font-size="${headingSize}" fill="${prize.textColor}" text-anchor="middle" dominant-baseline="central">${prize.name}</text>
          <text x="${center}" y="99" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="8.8" fill="${prize.subColor || '#5E2537'}" text-anchor="middle" dominant-baseline="central">${prize.subtext}</text>
        `;
      }

      const textBlock = shouldFlip
        ? `<g transform="rotate(180 ${center} 88)">${textContent}</g>`
        : textContent;

      svgHtml += `
        <g transform="rotate(${rotation} ${center} ${center})">
          <path d="${sectorPathD}" fill="${prize.bg}" />
          <line x1="${center}" y1="${center}" x2="${x1.toFixed(2)}" y2="${y1.toFixed(2)}" stroke="url(#modalGoldDivideGrad)" stroke-width="1.5" />
          <line x1="${center}" y1="${center}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="url(#modalGoldDivideGrad)" stroke-width="1.5" />
          ${textBlock}
        </g>
      `;
    });

    svgHtml += `</g></svg>`;
    container.innerHTML = svgHtml;
  }

  // 3. RENDER 32 PEARL BULBS ON THE BANNER BEZEL
  function renderBezelGoldenStuds() {
    const bezel = document.getElementById('spinBezelStudsRing');
    if (!bezel) return;

    bezel.querySelectorAll('.spin-gold-stud').forEach(el => el.remove());
    const count = 32;
    const radiusPct = 49.1;

    for (let i = 0; i < count; i++) {
      const angle = (i * 360 / count) * (Math.PI / 180);
      const x = 50 + radiusPct * Math.sin(angle);
      const y = 50 - radiusPct * Math.cos(angle);

      const stud = document.createElement('div');
      stud.className = 'spin-gold-stud';
      stud.style.left = `${x.toFixed(2)}%`;
      stud.style.top = `${y.toFixed(2)}%`;
      bezel.appendChild(stud);
    }
  }

  function bindEvents() {
    const ctaBtn = document.getElementById('spinNowCtaBtn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', openSpinOrPendingRewardModal);
    }

    const closeWheelBtn = document.getElementById('wheelModalCloseBtn');
    if (closeWheelBtn) {
      closeWheelBtn.addEventListener('click', () => {
        if (state.isSpinning) return;
        toggleModal('gloworaWheelModal', false);
      });
    }

    const closeResBtn = document.getElementById('subResultCloseBtn');
    if (closeResBtn) closeResBtn.addEventListener('click', () => toggleModal('subResultModal', false));

    const closeVoucherBtn = document.getElementById('subVoucherCloseBtn');
    if (closeVoucherBtn) closeVoucherBtn.addEventListener('click', () => toggleModal('subVoucherModal', false));

    const spinWheelBtn = document.getElementById('spinTheWheelBtn');
    if (spinWheelBtn) {
      spinWheelBtn.addEventListener('click', handleSpinTheWheel);
    }

    const claimRewardBtn = document.getElementById('subClaimRewardBtn');
    if (claimRewardBtn) {
      claimRewardBtn.addEventListener('click', handleClaimRewardClick);
    }

    const copyCodeBtn = document.getElementById('subCopyCodeBtn');
    if (copyCodeBtn) {
      copyCodeBtn.addEventListener('click', handleCopyCode);
    }

    const couponBox = document.querySelector('.spin-coupon-box');
    if (couponBox) {
      couponBox.style.cursor = 'pointer';
      couponBox.addEventListener('click', handleCopyCode);
    }

    document.querySelectorAll('.glowora-wheel-modal-overlay, .glowora-submodal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          if (overlay.id === 'gloworaWheelModal' && state.isSpinning) return;
          overlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });
  }

  function openSpinOrPendingRewardModal() {
    if (state.isSpinning) return;
    const pending = loadPendingReward();
    if (pending && (pending.status === 'Won' || pending.status === 'Pending Login')) {
      state.pendingReward = pending;
      showResultModal(pending);
      return;
    }
    openFreshWheelModal();
  }

  function openFreshWheelModal() {
    if (state.isSpinning) return;
    toggleModal('subResultModal', false);
    toggleModal('subVoucherModal', false);

    const disk = document.getElementById('modalWheelDisk');
    if (disk) {
      disk.style.transition = 'none';
      disk.style.transform = 'rotate(0deg)';
      state.currentRotation = 0;
      void disk.offsetWidth;
    }

    const spinBtn = document.getElementById('spinTheWheelBtn');
    if (spinBtn) {
      spinBtn.disabled = false;
      spinBtn.innerHTML = '<span>SPIN NOW</span>';
    }

    toggleModal('gloworaWheelModal', true);
  }

  // SPIN ANIMATION + PRECISE SEGMENT DETERMINATION AFTER STOP
  function handleSpinTheWheel() {
    if (state.isSpinning) return;
    const pending = loadPendingReward();
    if (pending && (pending.status === 'Won' || pending.status === 'Pending Login')) {
      toggleModal('gloworaWheelModal', false);
      showResultModal(pending);
      return;
    }

    state.isSpinning = true;
    const spinBtn = document.getElementById('spinTheWheelBtn');
    if (spinBtn) {
      spinBtn.disabled = true;
      spinBtn.innerHTML = '<span>✦ SPINNING...</span>';
    }

    const chosenIndex = Math.floor(Math.random() * PRIZES.length);
    const jitter = (Math.random() * 20) - 10; // safe [-10, +10] within +/-22.5 wedge
    const targetMod = ((360 - (chosenIndex * 45 + 22.5 + jitter)) % 360 + 360) % 360;
    const currentMod = ((state.currentRotation % 360) + 360) % 360;
    let delta = (targetMod - currentMod + 360) % 360;
    if (delta < 45) delta += 360;

    const fullSpins = 360 * 5;
    const finalAngle = state.currentRotation + fullSpins + delta;
    state.currentRotation = finalAngle;

    const disk = document.getElementById('modalWheelDisk');
    let settled = false;

    const finishSpin = () => {
      if (settled) return;
      settled = true;

      if (state.activeSpinTimer) {
        clearTimeout(state.activeSpinTimer);
        state.activeSpinTimer = null;
      }
      if (disk && state.activeTransitionHandler) {
        disk.removeEventListener('transitionend', state.activeTransitionHandler);
        state.activeTransitionHandler = null;
      }

      // Compute winning reward from the exact segment stopped under the top pointer
      const { prize } = getPrizeByAngle(finalAngle);
      const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
      const reward = {
        rewardKey: `rw-${Date.now()}-${randomSuffix}`,
        prizeId: prize.id,
        prizeName: prize.name,
        subtext: prize.subtext,
        description: prize.description,
        badge: prize.badge,
        couponCode: `${prize.prefix}-${randomSuffix}`,
        status: 'Won',
        wonAt: new Date().toISOString()
      };

      state.isSpinning = false;
      persistPendingReward(reward);

      if (spinBtn) {
        spinBtn.disabled = false;
        spinBtn.innerHTML = '<span>SPIN NOW</span>';
      }

      toggleModal('gloworaWheelModal', false);
      triggerConfetti();
      showResultModal(reward);
    };

    if (disk) {
      if (state.activeTransitionHandler) {
        disk.removeEventListener('transitionend', state.activeTransitionHandler);
      }
      state.activeTransitionHandler = (e) => {
        if (e.target === disk && e.propertyName === 'transform') {
          finishSpin();
        }
      };
      disk.addEventListener('transitionend', state.activeTransitionHandler);

      void disk.offsetWidth;
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      disk.style.transition = reducedMotion ? 'transform 0.35s ease-out' : 'transform 5.2s cubic-bezier(0.12, 0.88, 0.22, 1)';
      disk.style.transform = `rotate(${finalAngle}deg)`;

      // Fallback timer strictly after CSS transition finishes
      state.activeSpinTimer = setTimeout(finishSpin, reducedMotion ? 450 : 5450);
    } else {
      state.activeSpinTimer = setTimeout(finishSpin, 300);
    }
  }

  function showResultModal(reward) {
    if (!reward) return;
    const titleEl = document.getElementById('subResultPrizeTitle');
    const badgeEl = document.getElementById('subResultPrizeBadge');
    const descEl = document.getElementById('subResultPrizeDesc');
    const statusEl = document.getElementById('subResultStatusNote');
    const errEl = document.getElementById('subResultError');
    const claimBtn = document.getElementById('subClaimRewardBtn');

    if (badgeEl) badgeEl.textContent = reward.badge || 'Fortune Unlocked!';
    if (titleEl) {
      titleEl.textContent = reward.prizeId === 'prize-extrareward'
        ? `You've won ${reward.prizeName} (${reward.subtext}) for your Dear Skin account!`
        : `You've won ${reward.prizeName} on your next Dear Skin order!`;
    }
    if (descEl) descEl.textContent = reward.description || '';
    if (errEl) {
      errEl.style.display = 'none';
      errEl.textContent = '';
    }
    if (statusEl) {
      const authed = getAuthUser();
      if (reward.status === 'Pending Login' && authed) {
        statusEl.textContent = `Signed in as ${authed.name} • Click Claim My Reward to save to your account`;
      } else {
        statusEl.textContent = `Status: ${reward.status} • Click below to claim your reward`;
      }
    }
    if (claimBtn) {
      claimBtn.disabled = false;
      claimBtn.innerHTML = '<span>Claim My Reward</span>';
    }

    toggleModal('subResultModal', true);
  }

  async function handleClaimRewardClick() {
    if (state.isClaiming) return;
    const reward = loadPendingReward() || state.pendingReward;
    const errEl = document.getElementById('subResultError');
    const claimBtn = document.getElementById('subClaimRewardBtn');
    if (errEl) errEl.style.display = 'none';

    if (!reward || reward.status === 'Claimed') {
      if (errEl) {
        errEl.textContent = 'This reward has already been claimed.';
        errEl.style.display = 'block';
      }
      return;
    }

    const authUser = getAuthUser();

    // Case 1: User is NOT logged in -> preserve reward as Pending Login & redirect to Login page
    if (!authUser) {
      reward.status = 'Pending Login';
      persistPendingReward(reward);
      toggleModal('subResultModal', false);
      toggleModal('gloworaWheelModal', false);

      if (typeof window.switchView === 'function') {
        window.switchView('auth');
      }
      if (typeof window.switchAuthTab === 'function') {
        window.switchAuthTab('signin');
      }
      updateAuthPendingRewardBanner();
      if (typeof window.showToast === 'function') {
        window.showToast(`Sign in to claim your ${reward.prizeName} reward.`, '🎁');
      }
      return;
    }

    // Case 2: User IS logged in -> Claim directly via backend API and save to account
    state.isClaiming = true;
    if (claimBtn) {
      claimBtn.disabled = true;
      claimBtn.innerHTML = '<span>Saving to Your Account...</span>';
    }

    try {
      if (!window.GloworaAPI || !window.GloworaAPI.commerce || !window.GloworaAPI.commerce.claimReward) {
        throw new Error('Reward service is unavailable. Please refresh.');
      }

      const res = await window.GloworaAPI.commerce.claimReward({
        rewardKey: reward.rewardKey,
        prizeId: reward.prizeId,
        prizeName: reward.prizeName,
        description: reward.description,
        couponCode: reward.couponCode
      });

      const claimed = res.reward || { ...reward, status: 'Claimed' };
      state.lastClaimedReward = claimed;

      // Clear temporary pending reward storage cleanly
      clearPendingReward();

      if (typeof window.__syncAccountDataFromBackend === 'function') {
        await window.__syncAccountDataFromBackend().catch(() => {});
      }

      toggleModal('subResultModal', false);
      triggerConfetti();
      showVoucherModal(claimed);
      if (typeof window.showToast === 'function') {
        window.showToast(`Reward claimed & saved to ${authUser.name}'s account!`, '✨');
      }
    } catch (err) {
      if (err && (err.status === 409 || /already been claimed/i.test(err.message || ''))) {
        clearPendingReward();
      }
      if (errEl) {
        errEl.textContent = err.message || 'Unable to claim reward right now.';
        errEl.style.display = 'block';
      }
      if (claimBtn) {
        claimBtn.disabled = false;
        claimBtn.innerHTML = '<span>Claim My Reward</span>';
      }
    } finally {
      state.isClaiming = false;
    }
  }

  function showVoucherModal(voucher) {
    const codeEl = document.getElementById('subVoucherCodeText');
    const titleEl = document.getElementById('subVoucherTitle');
    const descEl = document.getElementById('subVoucherDesc');
    const copyBtn = document.getElementById('subCopyCodeBtn');

    if (codeEl) codeEl.textContent = voucher.couponCode || voucher.code || '';
    if (titleEl) titleEl.textContent = voucher.prizeName || '';
    if (descEl) descEl.textContent = `${voucher.description || ''} Saved cleanly to your Dear Skin account.`;
    if (copyBtn) {
      copyBtn.innerHTML = '<span>Copy Code</span>';
      copyBtn.classList.remove('copied');
    }

    toggleModal('subVoucherModal', true);
  }

  function handleCopyCode() {
    const codeEl = document.getElementById('subVoucherCodeText');
    const copyBtn = document.getElementById('subCopyCodeBtn');
    if (!codeEl) return;

    const code = codeEl.textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        if (copyBtn) {
          copyBtn.innerHTML = '<span>✓ Copied!</span>';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.innerHTML = '<span>Copy Code</span>';
            copyBtn.classList.remove('copied');
          }, 3000);
        }
      }).catch(() => {});
    }
  }

  function updateAuthPendingRewardBanner() {
    const banner = document.getElementById('authPagePendingRewardBanner');
    if (!banner) return;
    const pending = loadPendingReward();
    if (pending && (pending.status === 'Won' || pending.status === 'Pending Login')) {
      banner.style.display = 'block';
      banner.textContent = `🎁 Reward Preserved (${pending.status}): You've won ${pending.prizeName} — Sign in or create an account below to claim it.`;
    } else {
      banner.style.display = 'none';
      banner.textContent = '';
    }
  }

  function updateUI() {
    const ctaBtn = document.getElementById('spinNowCtaBtn');
    if (ctaBtn) {
      ctaBtn.innerHTML = '<span>SPIN THE WHEEL →</span>';
    }

    const noteEl = document.getElementById('spinPendingBannerNote');
    const pending = loadPendingReward();
    if (noteEl) {
      if (pending && (pending.status === 'Won' || pending.status === 'Pending Login')) {
        noteEl.style.display = 'inline-block';
        noteEl.textContent = `🎁 Pending Reward (${pending.status}): ${pending.prizeName} — Click here to claim`;
      } else {
        noteEl.style.display = 'none';
        noteEl.textContent = '';
      }
    }
  }

  function toggleModal(modalId, show) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    if (show) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function triggerConfetti() {
    const canvas = document.getElementById('gloworaConfettiCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#D4AF37', '#C98F91', '#F3DDE0', '#F6D8C8', '#382824'];
    for (let i = 0; i < 110; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.45,
        w: Math.random() * 10 + 6,
        h: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 16,
        vy: -Math.random() * 14 - 6,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        gravity: 0.38,
        opacity: 1
      });
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rot += p.rotSpeed;
        p.opacity -= 0.008;

        if (p.opacity > 0 && p.y < canvas.height + 50) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      });

      if (alive > 0) requestAnimationFrame(render);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    render();
  }

  // Public integration hooks for Dear Skin auth redirect & resume flow
  window.hasPendingSpinReward = function () {
    const p = loadPendingReward();
    return Boolean(p && (p.status === 'Won' || p.status === 'Pending Login'));
  };

  window.openPendingSpinRewardModal = function () {
    const p = loadPendingReward();
    if (p) showResultModal(p);
  };

  window.resumePendingSpinRewardClaim = function () {
    const p = loadPendingReward();
    if (!p) return;
    const section = document.getElementById('spinWinSection');
    if (section && section.scrollIntoView) {
      section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => showResultModal(p), 120);
  };

  window.updateAuthPendingRewardBanner = updateAuthPendingRewardBanner;
  window.__spinWinDebug = function () {
    return {
      isSpinning: state.isSpinning,
      isClaiming: state.isClaiming,
      currentRotation: state.currentRotation,
      pendingReward: loadPendingReward(),
      lastClaimedReward: state.lastClaimedReward,
      prizes: PRIZES.map(p => p.name),
      prizeAtAngle: (deg) => getPrizeByAngle(deg)
    };
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
