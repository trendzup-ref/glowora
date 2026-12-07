import React, { useState, useEffect, useRef } from 'react';

interface PrizeSegment {
  id: string;
  name: string;
  subtext: string;
  description: string;
  prefix: string;
  bg: string;
  textColor: string;
  subColor: string;
  badge: string;
  isFreeShipping?: boolean;
  isExtraReward?: boolean;
}

const PRIZES: PrizeSegment[] = [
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
    description: 'Enjoy 10% off on all authentic skincare & luxury beauty collections over ₹50.',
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
    description: '24 Extra Glowora Devotee Points credited straight to your sanctuary wallet.',
    prefix: 'GLOW-24PTS',
    bg: '#FFD4E2',
    textColor: '#3A0E20',
    subColor: '#5E2537',
    badge: 'EXTRA REWARD'
  }
];

interface ClaimedVoucher {
  code: string;
  prizeName: string;
  description: string;
  createdAt: string;
}

export const SpinWinSection: React.FC = () => {
  const [isWheelModalOpen, setIsWheelModalOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [winningPrize, setWinningPrize] = useState<PrizeSegment | null>(null);
  const [pendingReward, setPendingReward] = useState<PrizeSegment | null>(null);
  const [claimedVoucher, setClaimedVoucher] = useState<ClaimedVoucher | null>(null);
  const [hasSpunToday, setHasSpunToday] = useState(false);

  // Sub-Modals
  const [showResultModal, setShowResultModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showVoucherModal, setShowVoucherModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string>('GLOW-15OFF-W89K');

  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Load state
  useEffect(() => {
    try {
      const storedAuth = localStorage.getItem('glowora_user_auth_state');
      if (storedAuth) {
        const authData = JSON.parse(storedAuth);
        setIsAuthenticated(!!authData.isLoggedIn);
      }

      const storedSpin = localStorage.getItem('glowora_spin_win_session');
      if (storedSpin) {
        const spinData = JSON.parse(storedSpin);
        const todayStr = new Date().toISOString().split('T')[0];
        if (spinData.date === todayStr) {
          setHasSpunToday(true);
          if (spinData.prize) setWinningPrize(spinData.prize);
          if (spinData.pendingReward) setPendingReward(spinData.pendingReward);
          if (spinData.voucher) setClaimedVoucher(spinData.voucher);
        }
      }
    } catch (e) {
      console.warn('SpinWin state load error', e);
    }
  }, []);

  // Step 1: CTA Click -> Always opens wheel popup modal in fresh, unspun state
  const handleCtaClick = () => {
    setIsSpinning(false);
    setCurrentRotation(0);
    setShowResultModal(false);
    setShowAuthModal(false);
    setShowVoucherModal(false);
    setIsWheelModalOpen(true);
  };

  // Step 2: Spin The Wheel Action
  const handleSpinTheWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    const prizeIndex = Math.floor(Math.random() * PRIZES.length);
    const chosenPrize = PRIZES[prizeIndex];

    // Pointer is at the top (0°). Slice bisector is at (prizeIndex * 45 + 22.5)°.
    const targetMod = (360 - (prizeIndex * 45 + 22.5) % 360 + 360) % 360;
    const currentMod = (currentRotation % 360 + 360) % 360;
    let delta = (targetMod - currentMod + 360) % 360;
    if (delta < 45) delta += 360;

    const fullSpins = 360 * 5;
    const finalAngle = currentRotation + fullSpins + delta;
    setCurrentRotation(finalAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setWinningPrize(chosenPrize);
      setPendingReward(chosenPrize);

      const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
      const code = `${chosenPrize.prefix}-${randomSuffix}`;
      setGeneratedCode(code);

      setIsWheelModalOpen(false);
      triggerConfetti();
      setShowResultModal(true);
    }, 5400);
  };

  // Step 4: Claim click
  const handleClaimReward = () => {
    setShowResultModal(false);
    awardVoucher(pendingReward || winningPrize || PRIZES[0]);
  };

  // Auth submit
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = authName.trim() || authEmail.split('@')[0] || 'Devotee';
    const formatted = name.charAt(0).toUpperCase() + name.slice(1);
    setIsAuthenticated(true);

    localStorage.setItem('glowora_user_auth_state', JSON.stringify({
      isLoggedIn: true,
      user: { name: formatted, email: authEmail }
    }));

    setShowAuthModal(false);
    awardVoucher(pendingReward || winningPrize || PRIZES[0]);
  };

  const handleDemoLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('glowora_user_auth_state', JSON.stringify({
      isLoggedIn: true,
      user: { name: 'Elena Vance', email: 'elena.vance@glowora.com' }
    }));
    setShowAuthModal(false);
    awardVoucher(pendingReward || winningPrize || PRIZES[0]);
  };

  // Award voucher
  const awardVoucher = (prize: PrizeSegment) => {
    const voucher: ClaimedVoucher = {
      code: generatedCode || `${prize.prefix}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      prizeName: prize.name,
      description: prize.description,
      createdAt: new Date().toISOString()
    };

    setClaimedVoucher(voucher);
    setPendingReward(null);

    const todayStr = new Date().toISOString().split('T')[0];
    localStorage.setItem('glowora_spin_win_session', JSON.stringify({
      date: todayStr,
      prize: prize,
      pendingReward: null,
      voucher: voucher
    }));

    triggerConfetti();
    setShowVoucherModal(true);
  };

  // Copy code
  const handleCopyCode = () => {
    if (!claimedVoucher) return;
    navigator.clipboard.writeText(claimedVoucher.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  // Reset demo
  const handleResetDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.removeItem('glowora_spin_win_session');
    setHasSpunToday(false);
    setWinningPrize(null);
    setPendingReward(null);
    setClaimedVoucher(null);
    setCurrentRotation(0);
  };

  // Confetti
  const triggerConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const colors = ['#ECC880', '#D4AF37', '#D5E0D3', '#E8E0F0', '#F3F0E7', '#382824'];
    for (let i = 0; i < 120; i++) {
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

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rot += p.rotSpeed;
        p.opacity -= 0.007;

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
    };
    render();
  };

  // Wheel SVG geometry
  const size = 500;
  const center = size / 2;
  const radius = 244;
  const anglePerSlice = 45;
  const startRad = (-anglePerSlice / 2) * (Math.PI / 180);
  const endRad = (anglePerSlice / 2) * (Math.PI / 180);
  const x1 = center + radius * Math.sin(startRad);
  const y1 = center - radius * Math.cos(startRad);
  const x2 = center + radius * Math.sin(endRad);
  const y2 = center - radius * Math.cos(endRad);
  const sectorPathD = `M ${center} ${center} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;

  return (
    <section className="glowora-spin-section-wrap" id="spinWinSection">
      <canvas ref={canvasRef} className="glowora-confetti-canvas-overlay" />

      {/* EXACT 1440 × 446px PROMOTIONAL BANNER FRAME */}
      <div className="glowora-spin-banner-frame">
        {/* Luminous Silk Wave Background Overlay */}
        <svg className="spin-silk-waves" viewBox="0 0 1440 446" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-50 480 C 260 430, 420 180, 850 160 C 1100 150, 1300 240, 1500 210 L 1500 480 Z" fill="url(#reactSilkWaveGrad1)" opacity="0.45" />
          <path d="M-50 360 C 220 320, 480 120, 920 140 C 1150 150, 1340 80, 1500 60 L 1500 480 Z" fill="url(#reactSilkWaveGrad2)" opacity="0.32" />
          <path d="M-20 400 C 350 380, 560 240, 980 220 C 1220 210, 1380 320, 1500 300" stroke="rgba(255,255,255,0.65)" strokeWidth="2.5" fill="none" />
          <defs>
            <linearGradient id="reactSilkWaveGrad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#FFE4ED" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFD1DF" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="reactSilkWaveGrad2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFF0F5" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        {/* 3D Glossy Floating Pearl Bubbles */}
        <div className="spin-floating-bubble bubble-top-left" aria-hidden="true" />
        <div className="spin-floating-bubble bubble-mid-right" aria-hidden="true" />
        <div className="spin-floating-bubble bubble-bottom-center" aria-hidden="true" />

        {/* Luminous Golden Sparkle Stars */}
        <span className="spin-sparkle-star star-1" aria-hidden="true">✦</span>
        <span className="spin-sparkle-star star-2" aria-hidden="true">✦</span>
        <span className="spin-sparkle-star star-3" aria-hidden="true">✦</span>
        <span className="spin-sparkle-star star-4" aria-hidden="true">✦</span>
        <span className="spin-sparkle-star star-5" aria-hidden="true">✦</span>

        {/* LEFT SIDE: EDITORIAL PROMOTIONAL COPY */}
        <div className="spin-banner-content">
          <h2 className="spin-banner-heading">Feeling Lucky?</h2>
          <div className="spin-banner-subheading">Spin &amp; Win!</div>

          <p className="spin-banner-desc">
            Your next beauty treat is just one spin away! Unlock exciting rewards on your favourite beauty essentials.
          </p>

          <div className="spin-banner-action-row">
            <button
              type="button"
              className="spin-the-wheel-cta-btn"
              id="spinNowCtaBtn"
              onClick={handleCtaClick}
              aria-label="Open Spin and Win Wheel"
            >
              <span>SPIN THE WHEEL →</span>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: LARGE EDITORIAL CIRCULAR REWARD-WHEEL ILLUSTRATION (BLEEDING) */}
        <div className="spin-banner-visual" id="spinBannerVisual">
          <div className="spin-bleed-wheel-wrap" id="bleedWheelWrap">
            
            {/* Starburst Flare at 10 o'clock on outer rim */}
            <div className="spin-rim-flare" aria-hidden="true">
              <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
                <circle cx="40" cy="40" r="18" fill="url(#reactFlareCenterGlow)" />
                <path d="M40 0 L42 35 L75 30 L45 42 L80 40 L45 45 L70 58 L42 45 L40 80 L38 45 L10 58 L35 42 L0 40 L35 38 L10 22 L38 35 Z" fill="url(#reactFlareRayGrad)" opacity="0.95" />
                <circle cx="40" cy="40" r="5" fill="#FFFFFF" />
                <defs>
                  <radialGradient id="reactFlareCenterGlow" cx="40" cy="40" r="20" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="40%" stopColor="#FFF3D4" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#FFD6A4" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="reactFlareRayGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFDF7" />
                    <stop offset="50%" stopColor="#FFD899" />
                    <stop offset="100%" stopColor="#D49B45" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="spin-bleed-wheel-bezel">
              <div className="spin-bleed-studs-ring" id="bleedStudsRing">
                {Array.from({ length: 32 }).map((_, i) => {
                  const angle = (i * 360) / 32;
                  const rad = (angle * Math.PI) / 180;
                  const r = 265;
                  const x = 270 + r * Math.sin(rad);
                  const y = 270 - r * Math.cos(rad);
                  return (
                    <span
                      key={i}
                      className="bleed-bezel-stud"
                      style={{
                        position: 'absolute',
                        left: `${x}px`,
                        top: `${y}px`,
                        width: '8.5px',
                        height: '8.5px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #FFF5ED 40%, #E8C9B5 75%, #C29668 100%)',
                        boxShadow: '0 1px 3px rgba(80, 20, 40, 0.3)',
                        border: '0.5px solid #D4AF37',
                        transform: 'translate(-50%, -50%)',
                        display: 'block'
                      }}
                    />
                  );
                })}
              </div>
              <div className="spin-bleed-wheel-disk" id="bleedWheelDisk">
                <div className="spin-bleed-svg-container" id="bleedWheelSvgContainer">
                  <svg
                    viewBox={`0 0 ${size} ${size}`}
                    className="spin-bleed-svg"
                    style={{ width: '100%', height: '100%', display: 'block' }}
                  >
                    <defs>
                      <linearGradient id="reactWheelGoldDivide" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FFE099" />
                        <stop offset="50%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#997A26" />
                      </linearGradient>
                    </defs>
                    <g>
                      {PRIZES.map((prize, idx) => {
                        const rot = idx * 45 + 22.5;
                        const shouldFlip = rot > 135 && rot < 255;
                        const textContent = prize.isFreeShipping ? (
                          <>
                            <text
                              x={center}
                              y={center - 184}
                              fontFamily="'Playfair Display', Georgia, serif"
                              fontWeight="800"
                              fontSize="12"
                              fill={prize.textColor}
                              textAnchor="middle"
                              dominantBaseline="central"
                            >
                              FREE
                            </text>
                            <text
                              x={center}
                              y={center - 168}
                              fontFamily="'Playfair Display', Georgia, serif"
                              fontWeight="800"
                              fontSize="11"
                              fill={prize.textColor}
                              textAnchor="middle"
                              dominantBaseline="central"
                            >
                              SHIPPING
                            </text>
                          </>
                        ) : prize.isExtraReward ? (
                          <>
                            <text
                              x={center}
                              y={center - 180}
                              fontFamily="'Playfair Display', Georgia, serif"
                              fontWeight="800"
                              fontSize="11"
                              letterSpacing="0.02em"
                              fill={prize.textColor}
                              textAnchor="middle"
                              dominantBaseline="central"
                            >
                              EXTRA REWARD
                            </text>
                            <text
                              x={center}
                              y={center - 163}
                              fontFamily="'Plus Jakarta Sans', sans-serif"
                              fontWeight="600"
                              fontSize="8.8"
                              fill={prize.subColor || '#5E2537'}
                              textAnchor="middle"
                              dominantBaseline="central"
                            >
                              {prize.subtext}
                            </text>
                          </>
                        ) : (
                          <>
                            <text
                              x={center}
                              y={center - 178}
                              fontFamily="'Playfair Display', Georgia, serif"
                              fontWeight="800"
                              fontSize={prize.name === 'FREE GIFT' ? '13' : '14.5'}
                              fill={prize.textColor}
                              textAnchor="middle"
                              dominantBaseline="central"
                            >
                              {prize.name}
                            </text>
                            <text
                              x={center}
                              y={center - 161}
                              fontFamily="'Plus Jakarta Sans', sans-serif"
                              fontWeight="600"
                              fontSize="8.8"
                              fill={prize.subColor || '#5E2537'}
                              textAnchor="middle"
                              dominantBaseline="central"
                            >
                              {prize.subtext}
                            </text>
                          </>
                        );

                        return (
                          <g key={prize.id} transform={`rotate(${rot} ${center} ${center})`}>
                            <path
                              d={sectorPathD}
                              fill={prize.bg}
                            />
                            <line
                              x1={center}
                              y1={center}
                              x2={x1.toFixed(2)}
                              y2={y1.toFixed(2)}
                              stroke="url(#reactWheelGoldDivide)"
                              strokeWidth="1.5"
                            />
                            <line
                              x1={center}
                              y1={center}
                              x2={x2.toFixed(2)}
                              y2={y2.toFixed(2)}
                              stroke="url(#reactWheelGoldDivide)"
                              strokeWidth="1.5"
                            />
                            {shouldFlip ? (
                              <g transform={`rotate(180 ${center} ${center - 172})`}>
                                {textContent}
                              </g>
                            ) : (
                              textContent
                            )}
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                </div>
              </div>
              <div className="spin-bleed-center-emblem">
                <div className="emblem-inner">
                  <span className="emblem-sparkle">✦</span>
                  <span className="emblem-label">GLOW</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* POPUP SPINNING WHEEL MODAL */}
      <div className={`glowora-wheel-modal-overlay ${isWheelModalOpen ? 'active' : ''}`}>
        <div className="glowora-wheel-modal-dialog">
          <button
            type="button"
            className="wheel-modal-close-btn"
            id="wheelModalCloseBtn"
            onClick={() => setIsWheelModalOpen(false)}
            aria-label="Close"
          >
            ×
          </button>

          <div className="wheel-modal-eyebrow">✦ THE GLOWORA FORTUNE WHEEL ✦</div>
          <h3 className="wheel-modal-title">Spin for Your Beauty Treat</h3>
          <p className="wheel-modal-subtitle">One spin could unlock your next beauty treat!</p>

          {/* Interactive Wheel Inside Modal */}
          <div className="wheel-stage-modal">
            <div className="wheel-bezel-ring">
              <div
                className="wheel-disk-rotator"
                id="modalWheelDisk"
                style={{
                  transform: `rotate(${currentRotation}deg)`,
                  transition: isSpinning ? 'transform 5.2s cubic-bezier(0.12, 0.88, 0.22, 1)' : 'transform 0.5s ease'
                }}
              >
                <svg viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                  <defs>
                    <linearGradient id="modalWheelGoldDivide" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFE099" />
                      <stop offset="50%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#997A26" />
                    </linearGradient>
                  </defs>
                  <g>
                    {PRIZES.map((prize, idx) => {
                      const rotation = idx * anglePerSlice + 22.5;
                      const shouldFlip = rotation > 135 && rotation < 255;
                      const textContent = prize.isFreeShipping ? (
                        <>
                          <text
                            x={center}
                            y={center - 184}
                            fontFamily="'Playfair Display', Georgia, serif"
                            fontWeight="800"
                            fontSize="12"
                            fill={prize.textColor}
                            textAnchor="middle"
                            dominantBaseline="central"
                          >
                            FREE
                          </text>
                          <text
                            x={center}
                            y={center - 168}
                            fontFamily="'Playfair Display', Georgia, serif"
                            fontWeight="800"
                            fontSize="11"
                            fill={prize.textColor}
                            textAnchor="middle"
                            dominantBaseline="central"
                          >
                            SHIPPING
                          </text>
                        </>
                      ) : prize.isExtraReward ? (
                        <>
                          <text
                            x={center}
                            y={center - 180}
                            fontFamily="'Playfair Display', Georgia, serif"
                            fontWeight="800"
                            fontSize="11"
                            letterSpacing="0.02em"
                            fill={prize.textColor}
                            textAnchor="middle"
                            dominantBaseline="central"
                          >
                            EXTRA REWARD
                          </text>
                          <text
                            x={center}
                            y={center - 163}
                            fontFamily="'Plus Jakarta Sans', sans-serif"
                            fontWeight="600"
                            fontSize="8.8"
                            fill={prize.subColor || '#5E2537'}
                            textAnchor="middle"
                            dominantBaseline="central"
                          >
                            {prize.subtext}
                          </text>
                        </>
                      ) : (
                        <>
                          <text
                            x={center}
                            y={center - 178}
                            fontFamily="'Playfair Display', Georgia, serif"
                            fontWeight="800"
                            fontSize={prize.name === 'FREE GIFT' ? '13' : '14.5'}
                            fill={prize.textColor}
                            textAnchor="middle"
                            dominantBaseline="central"
                          >
                            {prize.name}
                          </text>
                          <text
                            x={center}
                            y={center - 161}
                            fontFamily="'Plus Jakarta Sans', sans-serif"
                            fontWeight="600"
                            fontSize="8.8"
                            fill={prize.subColor || '#5E2537'}
                            textAnchor="middle"
                            dominantBaseline="central"
                          >
                            {prize.subtext}
                          </text>
                        </>
                      );

                      return (
                        <g key={prize.id} transform={`rotate(${rotation} ${center} ${center})`}>
                          <path d={sectorPathD} fill={prize.bg} />
                          <line
                            x1={center}
                            y1={center}
                            x2={x1.toFixed(2)}
                            y2={y1.toFixed(2)}
                            stroke="url(#modalWheelGoldDivide)"
                            strokeWidth="1.5"
                          />
                          <line
                            x1={center}
                            y1={center}
                            x2={x2.toFixed(2)}
                            y2={y2.toFixed(2)}
                            stroke="url(#modalWheelGoldDivide)"
                            strokeWidth="1.5"
                          />
                          {shouldFlip ? (
                            <g transform={`rotate(180 ${center} ${center - 172})`}>
                              {textContent}
                            </g>
                          ) : (
                            textContent
                          )}
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>

              {/* Center Medallion */}
              <div className="wheel-center-medallion">
                <span className="wheel-center-star">✦</span>
                <span className="wheel-center-brand">GLOW</span>
              </div>
            </div>

            {/* Top Pointer */}
            <div className="wheel-top-pointer">
              <div className="wheel-pointer-gem" />
              <svg className="wheel-pointer-svg" viewBox="0 0 28 44" fill="none">
                <path d="M14 44 L3 10 C1 5 5 0 14 0 C23 0 27 5 25 10 L14 44 Z" fill="url(#pointerGoldGrad2)" />
                <defs>
                  <linearGradient id="pointerGoldGrad2" x1="0" y1="0" x2="28" y2="44" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFF4D4" />
                    <stop offset="0.45" stopColor="#D4AF37" />
                    <stop offset="1" stopColor="#7F5F1B" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <button
            type="button"
            className="spin-action-modal-btn"
            id="spinTheWheelBtn"
            disabled={isSpinning}
            onClick={handleSpinTheWheel}
          >
            {isSpinning ? '✦ UNLOCKING FORTUNE...' : 'SPIN NOW'}
          </button>
        </div>
      </div>

      {/* SUB-MODAL 1: RESULT CELEBRATION */}
      <div className={`glowora-submodal-overlay ${showResultModal ? 'active' : ''}`}>
        <div className="glowora-submodal-card">
          <button
            type="button"
            className="wheel-modal-close-btn"
            id="subResultCloseBtn"
            onClick={() => setShowResultModal(false)}
            aria-label="Close"
          >
            ×
          </button>
          <div className="submodal-trophy">🎁</div>
          <div className="submodal-eyebrow">Fortune Unlocked!</div>
          <h3 className="submodal-title">Congratulations!</h3>
          <div className="submodal-reward-pill">
            {winningPrize ? `You've unlocked ${winningPrize.name}!` : "You've unlocked 15% OFF!"}
          </div>
          <p className="submodal-desc">
            {winningPrize?.description || 'Your reward is active and ready to be redeemed.'}
          </p>
          <div
            className="submodal-coupon-preview"
            style={{
              background: '#FFF9F5',
              border: '1px dashed #D4AF37',
              borderRadius: '12px',
              padding: '0.75rem 1.2rem',
              margin: '0.9rem 0 1.2rem',
              textAlign: 'center'
            }}
          >
            <span
              style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#7A6B68',
                display: 'block',
                marginBottom: '0.25rem'
              }}
            >
              Your Exclusive Coupon Code
            </span>
            <strong
              style={{
                fontFamily: "'DM Sans', monospace",
                fontSize: '1.15rem',
                letterSpacing: '0.08em',
                color: '#520D27',
                fontWeight: 700
              }}
            >
              {generatedCode}
            </strong>
          </div>
          <button
            type="button"
            className="spin-action-modal-btn"
            id="subClaimRewardBtn"
            onClick={handleClaimReward}
          >
            CLAIM YOUR REWARD →
          </button>
        </div>
      </div>

      {/* SUB-MODAL 2: AUTHENTICATION FOR LOGGED-OUT USERS */}
      <div className={`glowora-submodal-overlay ${showAuthModal ? 'active' : ''}`}>
        <div className="glowora-submodal-card">
          <button
            type="button"
            className="wheel-modal-close-btn"
            id="subAuthCloseBtn"
            onClick={() => setShowAuthModal(false)}
            aria-label="Close"
          >
            ×
          </button>
          <div className="submodal-trophy">✦</div>
          <div className="submodal-eyebrow">Preserve Your Reward</div>
          <h3 className="submodal-title" style={{ fontSize: '2rem' }}>Claim Your Beauty Reward</h3>
          
          <div style={{
            background: '#D5E0D3',
            border: '1px solid rgba(56, 61, 50, 0.3)',
            borderRadius: '999px',
            padding: '0.45rem 1.1rem',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#383D32',
            display: 'inline-block',
            marginBottom: '1rem'
          }}>
            🎁 Unlocked: {pendingReward?.name || winningPrize?.name || '15% OFF'} (Saved in Session)
          </div>

          <p className="submodal-desc" style={{ marginBottom: '1.2rem', fontSize: '0.92rem' }}>
            Your beauty reward is waiting! Login or create an account to claim your exclusive offer.
          </p>

          <div style={{ display: 'flex', background: 'rgba(56,40,36,0.06)', padding: '4px', borderRadius: '999px', maxWidth: '300px', margin: '0 auto 1.4rem' }}>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '0.6rem',
                borderRadius: '999px',
                border: 'none',
                background: authTab === 'signin' ? '#FFF' : 'transparent',
                fontWeight: 700,
                color: '#382824',
                cursor: 'pointer'
              }}
              onClick={() => setAuthTab('signin')}
            >
              Sign In
            </button>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '0.6rem',
                borderRadius: '999px',
                border: 'none',
                background: authTab === 'signup' ? '#FFF' : 'transparent',
                fontWeight: 700,
                color: '#382824',
                cursor: 'pointer'
              }}
              onClick={() => setAuthTab('signup')}
            >
              Create Account
            </button>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', textAlign: 'left' }} onSubmit={handleAuthSubmit}>
            {authTab === 'signup' && (
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#382824' }}>Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Elena Vance"
                  value={authName}
                  onChange={e => setAuthName(e.target.value)}
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #D5E0D3', marginTop: '0.2rem', boxSizing: 'border-box' }}
                />
              </div>
            )}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#382824' }}>Email Address</label>
              <input
                type="email"
                required
                placeholder="devotee@glowora.com"
                value={authEmail}
                onChange={e => setAuthEmail(e.target.value)}
                style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #D5E0D3', marginTop: '0.2rem', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#382824' }}>Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={authPassword}
                onChange={e => setAuthPassword(e.target.value)}
                style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #D5E0D3', marginTop: '0.2rem', boxSizing: 'border-box' }}
              />
            </div>
            <button type="submit" className="spin-action-modal-btn" style={{ width: '100%', marginTop: '0.6rem' }}>
              {authTab === 'signup' ? 'Create Account & Claim' : 'Sign In & Claim'}
            </button>
          </form>

          <button
            type="button"
            onClick={handleDemoLogin}
            style={{ background: 'none', border: 'none', color: '#383D32', textDecoration: 'underline', marginTop: '0.8rem', cursor: 'pointer', fontSize: '0.82rem' }}
          >
            ⚡ Quick Demo Login (Elena Vance)
          </button>
        </div>
      </div>

      {/* SUB-MODAL 3: VOUCHER SUCCESS */}
      <div className={`glowora-submodal-overlay ${showVoucherModal ? 'active' : ''}`}>
        <div className="glowora-submodal-card">
          <button
            type="button"
            className="wheel-modal-close-btn"
            id="subVoucherCloseBtn"
            onClick={() => setShowVoucherModal(false)}
            aria-label="Close"
          >
            ×
          </button>
          <div className="submodal-trophy">✨</div>
          <div className="submodal-eyebrow">Reward Successfully Claimed</div>
          <h3 className="submodal-title" style={{ fontSize: '2.1rem' }}>{claimedVoucher?.prizeName || '15% OFF'}</h3>
          <p className="submodal-desc" style={{ marginBottom: '1rem' }}>
            {claimedVoucher?.description || 'Your exclusive discount voucher has been generated and added to your wallet.'}
          </p>

          <div
            className="spin-coupon-box"
            onClick={handleCopyCode}
            style={{ cursor: 'pointer' }}
            title="Click to copy coupon code"
          >
            <div className="spin-coupon-details">
              <div className="spin-coupon-label">Exclusive Coupon Code</div>
              <div className="spin-coupon-code">{claimedVoucher?.code || 'GLOW-15OFF-W89K'}</div>
            </div>
            <button
              type="button"
              className={`spin-copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopyCode}
            >
              <span>{copied ? '✓ Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          <p style={{ fontSize: '0.82rem', color: '#7A6B68', margin: '0.8rem 0 1.4rem' }}>
            ✓ Valid for 7 days • Auto-applied at checkout • 100% Guaranteed Brand Authenticity
          </p>

          <button
            type="button"
            className="spin-action-modal-btn"
            style={{ width: '100%' }}
            onClick={() => setShowVoucherModal(false)}
          >
            Shop Eligible Formulations →
          </button>
        </div>
      </div>

    </section>
  );
};

export default SpinWinSection;
