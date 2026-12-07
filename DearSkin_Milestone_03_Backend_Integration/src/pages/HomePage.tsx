import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Product, Brand } from '../types';
import { ProductCard } from '../components/ProductCard';
import { BrandShowcase } from '../components/BrandShowcase';
import { SpinWinSection } from '../components/SpinWinSection';
import { useMarketplace } from '../context/MarketplaceContext';

interface HomePageProps {
  products: Product[];
  brands: Brand[];
  onNavigate: (view: string, filter?: Record<string, string>) => void;
  onSelectProduct: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  brands,
  onNavigate,
  onSelectProduct
}) => {
  const { addToCart, toggleWishlist, wishlist } = useMarketplace();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalSlides = 3;

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, currentSlide]);

  const categoryTrackRef = useRef<HTMLDivElement>(null);
  const scrollCategoryTrack = (dir: number) => {
    if (categoryTrackRef.current) {
      categoryTrackRef.current.scrollBy({ left: dir * 180 * 3, behavior: 'smooth' });
    }
  };

  const newArrivalsRowRef = useRef<HTMLDivElement>(null);
  const [newArrivalsCanScrollLeft, setNewArrivalsCanScrollLeft] = useState(false);
  const [newArrivalsCanScrollRight, setNewArrivalsCanScrollRight] = useState(true);

  const updateNewArrivalsArrows = useCallback(() => {
    const el = newArrivalsRowRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setNewArrivalsCanScrollLeft(el.scrollLeft > 5);
    setNewArrivalsCanScrollRight(el.scrollLeft < maxScroll - 5);
  }, []);

  // Section 5: Pick Your Fav step-by-step 15deg rotation
  const [favRotationAngle, setFavRotationAngle] = useState(0);
  const [favIsPaused, setFavIsPaused] = useState(false);

  useEffect(() => {
    if (favIsPaused) return;
    const interval = setInterval(() => {
      setFavRotationAngle(prev => prev + 15);
    }, 2200); // 700ms transition + 1500ms pause
    return () => clearInterval(interval);
  }, [favIsPaused]);

  const scrollNewArrivals = (direction: 'left' | 'right') => {
    const el = newArrivalsRowRef.current;
    if (!el) return;
    const card = el.querySelector('.new-arrival-card-v2') as HTMLElement | null;
    const cardW = card ? card.offsetWidth + 20 : 380;
    const step = cardW * 2;
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  const [luxuryCarouselPage, setLuxuryCarouselPage] = useState<number>(0);

  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);

  return (
    <div className="homepage-storefront">
      {/* 1. Full-Width Luxury Editorial Skincare Advertising Campaign Hero Carousel */}
      <section
        className="editorial-campaign-hero"
        id="heroSection"
        aria-label="Skincare Advertising Campaign Carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Hero Carousel Slides Container */}
        <div className="hero-carousel-container" id="heroCarouselContainer">

          {/* SLIDE 1: Glass Skin Campaign */}
          <div
            className={`hero-slide hero-slide-1 ${currentSlide === 0 ? 'active' : ''}`}
            data-slide-index="0"
            role="tabpanel"
            id="heroSlide0"
            aria-label="Slide 1 of 3: Glass Skin Campaign"
            aria-hidden={currentSlide !== 0}
          >
            {/* Full-width edge-to-edge campaign background photograph (no collages, no frames) */}
            <img
              className="hero-slide-bg"
              src="https://plus.unsplash.com/premium_photo-1682096423780-41ca1b04af68?auto=format&fit=crop&w=2400&q=85"
              alt="Young woman with naturally radiant, dewy, glass-like skin gently applying rich white moisturizing cream to her cheek"
              loading="eager"
            />

            {/* Subtle warm cream gradient scrim overlay */}
            <div className="hero-slide-overlay" aria-hidden="true"></div>

            {/* Left-aligned editorial typography & CTAs */}
            <div className="container hero-banner-stage">
              <div className="hero-editorial-content">
                <div className="hero-eyebrow-line">
                  <span className="eyebrow-bullet">✦</span>
                  <span className="eyebrow-text">THE GLOW COLLECTION</span>
                </div>

                <h1 className="hero-editorial-heading">
                  Your Skin.<br />
                  <span className="heading-serif-italic">Your Natural Glow.</span>
                </h1>

                <p className="hero-editorial-desc">
                  Give your skin the hydration and nourishment it deserves. Reveal a naturally radiant, healthy-looking glow.
                </p>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn-editorial-shop"
                    onClick={() => onNavigate('shop')}
                    aria-label="Shop Now"
                  >
                    <span>SHOP NOW</span>
                    <svg className="btn-arrow" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>

                  <button
                    type="button"
                    className="btn-editorial-explore"
                    onClick={() => onNavigate('collections')}
                    aria-label="Explore Collection"
                  >
                    <span>EXPLORE COLLECTION</span>
                  </button>
                </div>

                {/* Small decorative text element */}
                <div className="hero-editorial-note">
                  <span className="note-sparkle">🌸</span>
                  <span className="note-text">A little love for your skin, every day.</span>
                </div>

                {/* Clean Editorial Trust Markers */}
                <div className="hero-editorial-guarantees">
                  <span className="guarantee-item">Dermatologist Tested</span>
                  <span className="guarantee-sep">•</span>
                  <span className="guarantee-item">Clinically Proven Hydration</span>
                  <span className="guarantee-sep">•</span>
                  <span className="guarantee-item">Cruelty-Free Actives</span>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 2: Serum Campaign */}
          <div
            className={`hero-slide hero-slide-2 ${currentSlide === 1 ? 'active' : ''}`}
            data-slide-index="1"
            role="tabpanel"
            id="heroSlide1"
            aria-label="Slide 2 of 3: Serum Campaign"
            aria-hidden={currentSlide !== 1}
          >
            {/* Full-width edge-to-edge campaign background photograph */}
            <img
              className="hero-slide-bg"
              src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=2400&q=85"
              alt="Beautiful woman with glowing, hydrated glass skin in soft peach and blush-pink atmosphere"
              loading="lazy"
            />

            {/* Subtle warm peach/cream gradient scrim overlay */}
            <div className="hero-slide-overlay overlay-serum" aria-hidden="true"></div>

            {/* Left-aligned editorial typography & CTAs */}
            <div className="container hero-banner-stage">
              <div className="hero-editorial-content">
                <div className="hero-eyebrow-line">
                  <span className="eyebrow-bullet">✦</span>
                  <span className="eyebrow-text">A DAILY DOSE OF RADIANCE</span>
                </div>

                <h1 className="hero-editorial-heading">
                  A Few Drops.<br />
                  <span className="heading-serif-italic">Endless Glow.</span>
                </h1>

                <p className="hero-editorial-desc">
                  Powerful skincare essentials that hydrate, brighten and bring out your skin&apos;s natural beauty.
                </p>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn-editorial-shop"
                    onClick={() => onNavigate('shop', { category: 'Serums' })}
                    aria-label="Explore Serums"
                  >
                    <span>EXPLORE SERUMS</span>
                    <svg className="btn-arrow" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>

                  <button
                    type="button"
                    className="btn-editorial-explore"
                    onClick={() => onNavigate('routine')}
                    aria-label="Discover Routine"
                  >
                    <span>DISCOVER ROUTINE</span>
                  </button>
                </div>

                {/* Small decorative text element */}
                <div className="hero-editorial-note">
                  <span className="note-sparkle">✨</span>
                  <span className="note-text">Concentrated botanical actives for transformative radiance.</span>
                </div>

                {/* Clean Editorial Trust Markers */}
                <div className="hero-editorial-guarantees">
                  <span className="guarantee-item">Triple Hyaluronic Complex</span>
                  <span className="guarantee-sep">•</span>
                  <span className="guarantee-item">Vitamin C + Niacinamide</span>
                  <span className="guarantee-sep">•</span>
                  <span className="guarantee-item">Instant Glass Sheen</span>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 3: Botanical Beauty Campaign */}
          <div
            className={`hero-slide hero-slide-3 ${currentSlide === 2 ? 'active' : ''}`}
            data-slide-index="2"
            role="tabpanel"
            id="heroSlide2"
            aria-label="Slide 3 of 3: Botanical Beauty Campaign"
            aria-hidden={currentSlide !== 2}
          >
            {/* Full-width edge-to-edge campaign background photograph */}
            <img
              className="hero-slide-bg"
              src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=2400&q=85"
              alt="Radiant skincare beauty surrounded by soft blush pink floral atmosphere celebrating natural botanicals"
              loading="lazy"
            />

            {/* Subtle warm ivory/sage gradient scrim overlay */}
            <div className="hero-slide-overlay overlay-sage" aria-hidden="true"></div>

            {/* Left-aligned editorial typography & CTAs */}
            <div className="container hero-banner-stage">
              <div className="hero-editorial-content">
                <div className="hero-eyebrow-line">
                  <span className="eyebrow-bullet">✦</span>
                  <span className="eyebrow-text">NATURE MEETS BEAUTY</span>
                </div>

                <h1 className="hero-editorial-heading">
                  Let Your Natural<br />
                  <span className="heading-serif-italic">Beauty Bloom.</span>
                </h1>

                <p className="hero-editorial-desc">
                  Celebrate your skin with gentle care inspired by nature and made for everyday radiance.
                </p>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn-editorial-shop"
                    onClick={() => onNavigate('shop')}
                    aria-label="Discover Collection"
                  >
                    <span>DISCOVER COLLECTION</span>
                    <svg className="btn-arrow" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>

                  <button
                    type="button"
                    className="btn-editorial-explore"
                    onClick={() => onNavigate('collections')}
                    aria-label="View Botanicals"
                  >
                    <span>VIEW BOTANICALS</span>
                  </button>
                </div>

                {/* Small decorative text element */}
                <div className="hero-editorial-note">
                  <span className="note-sparkle">🌿</span>
                  <span className="note-text">Organic plant extracts harvested at peak vitality.</span>
                </div>

                {/* Clean Editorial Trust Markers */}
                <div className="hero-editorial-guarantees">
                  <span className="guarantee-item">100% Vegan Formulary</span>
                  <span className="guarantee-sep">•</span>
                  <span className="guarantee-item">Cold-Pressed Botanicals</span>
                  <span className="guarantee-sep">•</span>
                  <span className="guarantee-item">Sensitive Skin Safe</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Carousel Navigation Arrows (Frosted Glass Circular Buttons) */}
        <button
          type="button"
          className="hero-carousel-arrow arrow-prev"
          id="heroPrevBtn"
          onClick={prevSlide}
          aria-label="Previous slide"
          title="Previous slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button
          type="button"
          className="hero-carousel-arrow arrow-next"
          id="heroNextBtn"
          onClick={nextSlide}
          aria-label="Next slide"
          title="Next slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>

        {/* Bottom Pagination Indicators (Active Expands to Pill) */}
        <div className="hero-carousel-dots" role="tablist" aria-label="Campaign Slide Indicators">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              className={`carousel-dot ${currentSlide === idx ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
              role="tab"
              aria-selected={currentSlide === idx}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Seamless Organic Flow into Category Section (#FFF9F2) */}
        <div className="editorial-hero-wave" aria-hidden="true">
          <svg className="wave-transition-svg" viewBox="0 0 1440 90" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,25 C320,65 600,10 920,45 C1200,75 1360,20 1440,35 L1440,90 L0,90 Z" fill="rgba(246, 216, 200, 0.4)" />
            <path d="M0,42 C260,15 540,70 860,30 C1160,5 1340,55 1440,45 L1440,90 L0,90 Z" fill="rgba(243, 221, 224, 0.55)" />
            <path d="M0,58 C340,90 700,20 1040,65 C1240,85 1360,45 1440,55 L1440,90 L0,90 Z" fill="#FFF9F2" />
          </svg>
        </div>
      </section>

      {/* Promotional Trio Banners Section (Bridal Glow, Everyday Glow Kit, Glow More Spend Less) */}
      <section className="section-promo-trio" id="promoTrioSection">
        <div className="container promo-trio-container">
          <div className="promo-trio-carousel-wrapper">
            <button
              type="button"
              className="promo-nav-arrow promo-nav-prev"
              id="promoPrevBtn"
              aria-label="Previous promotional banner"
              onClick={() => {
                const track = document.getElementById('promoTrioTrack');
                if (track) track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className="promo-trio-track" id="promoTrioTrack">
              {/* Banner 1: Bridal Glow Collection */}
              <div
                className="promo-card promo-card-bridal"
                data-promo-index="0"
                role="region"
                aria-label="Bridal Glow Collection"
                onClick={() => onNavigate('shop', { collection: 'bridal-glow' })}
              >
                <div className="promo-card-visual">
                  <img
                    src="/assets/images/promotions/promo-bridal-glow.jpg"
                    alt="Bridal Glow Collection - Radiant skin for your special day"
                    className="promo-card-img"
                    width={1024}
                    height={991}
                    loading="lazy"
                  />
                  <div className="promo-card-content content-bridal">
                    <button
                      type="button"
                      className="btn-promo-ui btn-bridal"
                      aria-label="Shop Bridal Edit"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('shop', { collection: 'bridal-glow' });
                      }}
                    >
                      <span>Shop Bridal Edit</span>
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Banner 2: Your Everyday Glow Kit */}
              <div
                className="promo-card promo-card-everyday"
                data-promo-index="1"
                role="region"
                aria-label="Your Everyday Glow Kit"
                onClick={() => onNavigate('shop', { collection: 'skincare-starter-kit' })}
              >
                <div className="promo-card-visual">
                  <img
                    src="/assets/images/promotions/promo-everyday-glow.jpg"
                    alt="YOUR EVERYDAY Glow Kit - Cleanse. Treat. Hydrate. Glow."
                    className="promo-card-img"
                    width={1024}
                    height={1024}
                    loading="lazy"
                  />
                  <div className="promo-card-content content-everyday">
                    <button
                      type="button"
                      className="btn-promo-ui btn-everyday"
                      aria-label="Shop Now"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('shop', { collection: 'skincare-starter-kit' });
                      }}
                    >
                      <span>Shop Now</span>
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Banner 3: Hydration Collection */}
              <div
                className="promo-card promo-card-hydration promo-card-glowmore"
                data-promo-index="2"
                role="region"
                aria-label="Hydration Collection - Give Your Skin a Drink"
                onClick={() => onNavigate('shop', { collection: 'hydration-collection' })}
              >
                <div className="promo-card-visual">
                  <img
                    src="/assets/images/promotions/promo-hydration-collection.jpg"
                    alt="Hydration Collection - Give Your Skin a Drink. Deep hydration starts with the right care."
                    className="promo-card-img"
                    width={1024}
                    height={992}
                    loading="lazy"
                  />
                  <div className="promo-card-content content-hydration content-glowmore">
                    <button
                      type="button"
                      className="btn-promo-ui btn-hydration btn-glowmore"
                      aria-label="Shop Hydration"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('shop', { collection: 'hydration-collection' });
                      }}
                    >
                      <span>Shop Hydration</span>
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="promo-nav-arrow promo-nav-next"
              id="promoNextBtn"
              aria-label="Next promotional banner"
              onClick={() => {
                const track = document.getElementById('promoTrioTrack');
                if (track) track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          <div className="promo-carousel-dots" id="promoCarouselDots" role="tablist" aria-label="Promotional Banners">
            <button
              type="button"
              className="promo-dot active"
              data-promo-target="0"
              aria-label="Go to Banner 1: Bridal Glow Collection"
              onClick={() => {
                const track = document.getElementById('promoTrioTrack');
                const card = track?.children[0] as HTMLElement | undefined;
                if (card && track) track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
              }}
            />
            <button
              type="button"
              className="promo-dot"
              data-promo-target="1"
              aria-label="Go to Banner 2: Your Everyday Glow Kit"
              onClick={() => {
                const track = document.getElementById('promoTrioTrack');
                const card = track?.children[1] as HTMLElement | undefined;
                if (card && track) track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
              }}
            />
            <button
              type="button"
              className="promo-dot"
              data-promo-target="2"
              aria-label="Go to Banner 3: Glow More, Spend Less"
              onClick={() => {
                const track = document.getElementById('promoTrioTrack');
                const card = track?.children[2] as HTMLElement | undefined;
                if (card && track) track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
              }}
            />
          </div>
        </div>
      </section>

      {/* 2. ✨ Curated New Arrivals (The Latest Edit - 6-Card Horizontal Row, 4:5 Image Proportions) */}
      <section className="section-new-arrivals" id="new">
        <div className="container">
          <div className="new-arrivals-header">
            <div className="new-arrivals-title-group">
              <span className="eyebrow">FRESH FORMULARY DROPS</span>
              <h2>The Latest Edit.</h2>
            </div>
            <div className="new-arrivals-actions">
              <div className="carousel-nav-arrows" aria-label="New arrivals carousel navigation">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollNewArrivals('left')}
                  disabled={!newArrivalsCanScrollLeft}
                  style={{
                    opacity: newArrivalsCanScrollLeft ? 1 : 0.35,
                    cursor: newArrivalsCanScrollLeft ? 'pointer' : 'not-allowed'
                  }}
                  aria-label="Previous drops"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollNewArrivals('right')}
                  disabled={!newArrivalsCanScrollRight}
                  style={{
                    opacity: newArrivalsCanScrollRight ? 1 : 0.35,
                    cursor: newArrivalsCanScrollRight ? 'pointer' : 'not-allowed'
                  }}
                  aria-label="Next drops"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('shop')} aria-label="View All New Drops">
                View All New Drops →
              </button>
            </div>
          </div>

          {/* Horizontally Scrollable Product Carousel on Desktop (6 initially visible, 3 accessible via scroll) */}
          <div
            className="new-arrivals-row"
            id="newArrivalsRowReact"
            ref={newArrivalsRowRef}
            onScroll={updateNewArrivalsArrows}
          >
            {/* Card 1: The Ordinary (3D Sculptural Podium Photography) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-ordinary-niacinamide');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-ordinary-niacinamide') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-ordinary-niacinamide'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-ordinary-niacinamide') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/ordinary-podium.jpg" alt="The Ordinary Niacinamide 10% + Zinc 1% on 3D Sculptural Podium" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">The Ordinary</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-ordinary-niacinamide');
                  if (prod) onSelectProduct(prod);
                }}>
                  Niacinamide 10% + Zinc 1% Serum
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$6.00</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-ordinary-niacinamide'); if (p) addToCart(p); }} aria-label="Add The Ordinary Niacinamide to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 2: COSRX (Dreamy Pastel Cloud Photography) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-cosrx-snail');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-cosrx-snail') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-cosrx-snail'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-cosrx-snail') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/cosrx-clouds.jpg" alt="COSRX Advanced Snail 96 Mucin Power Essence in Dreamy Pastel Clouds" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">COSRX</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-cosrx-snail');
                  if (prod) onSelectProduct(prod);
                }}>
                  Advanced Snail 96 Mucin Power Essence
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$24.00</span>
                    <span className="card-price-original">$28.00</span>
                    <span className="card-price-discount">14% OFF</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-cosrx-snail'); if (p) addToCart(p); }} aria-label="Add COSRX Snail Mucin to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 3: Laneige (Floral Luxury Photography) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-laneige-cream');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-laneige-cream') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-laneige-cream'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-laneige-cream') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/laneige-floral.jpg" alt="Laneige Water Bank Blue Hyaluronic Cream in Blooming Floral Luxury" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">Laneige</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-laneige-cream');
                  if (prod) onSelectProduct(prod);
                }}>
                  Water Bank Blue Hyaluronic Cream
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$40.00</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-laneige-cream'); if (p) addToCart(p); }} aria-label="Add Laneige Water Bank to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 4: CeraVe (Artistic Studio Photography) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-cerave-cleanser');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-cerave-cleanser') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-cerave-cleanser'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-cerave-cleanser') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/cerave-studio.jpg" alt="CeraVe Hydrating Facial Cleanser in Artistic Studio Composition" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">CeraVe</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-cerave-cleanser');
                  if (prod) onSelectProduct(prod);
                }}>
                  Hydrating Facial Cleanser
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$15.00</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-cerave-cleanser'); if (p) addToCart(p); }} aria-label="Add CeraVe Cleanser to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 5: Minimalist (Dreamy Sunset Clouds Photography) */}
            <div className="new-arrival-card-v2">
              <div
                className="card-image-box"
                onClick={() => {
                  const prod = products.find(p => p.id === 'prod-minimalist-nia');
                  if (prod) onSelectProduct(prod);
                }}
              >
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-minimalist-nia') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-minimalist-nia'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-minimalist-nia') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/minimalist-clouds.jpg" alt="Minimalist 10% Niacinamide Serum in Dreamy Sunset Clouds" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">Minimalist</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-minimalist-nia');
                  if (prod) onSelectProduct(prod);
                }}>
                  10% Niacinamide Serum with Zinc
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$10.00</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-minimalist-nia'); if (p) addToCart(p); }} aria-label="Add Minimalist Serum to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 6: Cetaphil (3D Sculptural Podium Photography) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-cetaphil-cleanser');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-cetaphil-cleanser') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-cetaphil-cleanser'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-cetaphil-cleanser') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/cetaphil-podium.jpg" alt="Cetaphil Gentle Skin Cleanser on Sculptural Travertine Podium" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">Cetaphil</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-cetaphil-cleanser');
                  if (prod) onSelectProduct(prod);
                }}>
                  Gentle Skin Cleanser
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$14.00</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-cetaphil-cleanser'); if (p) addToCart(p); }} aria-label="Add Cetaphil Cleanser to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 7: Foxtale (Real Product Packaging) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-foxtale-vitc');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-foxtale-vitc') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-foxtale-vitc'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-foxtale-vitc') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/foxtale-vitc.jpg" alt="Foxtale Vitamin C Face Serum" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">Foxtale</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-foxtale-vitc');
                  if (prod) onSelectProduct(prod);
                }}>
                  Vitamin C Face Serum
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$16.00</span>
                    <span className="card-price-original">$19.00</span>
                    <span className="card-price-discount">15% OFF</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-foxtale-vitc'); if (p) addToCart(p); }} aria-label="Add Foxtale Vitamin C to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 8: The Derma Co. (Real Product Packaging) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-dermaco-vitc');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-dermaco-vitc') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-dermaco-vitc'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-dermaco-vitc') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/dermaco-vitc.jpg" alt="The Derma Co. 10% Vitamin C Face Serum" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">The Derma Co.</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-dermaco-vitc');
                  if (prod) onSelectProduct(prod);
                }}>
                  10% Vitamin C Face Serum
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$14.00</span>
                    <span className="card-price-original">$18.00</span>
                    <span className="card-price-discount">22% OFF</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-dermaco-vitc'); if (p) addToCart(p); }} aria-label="Add The Derma Co. Serum to Bag">+ Add</button>
                </div>
              </div>
            </div>

            {/* Card 9: Plum (Real Product Packaging) */}
            <div className="new-arrival-card-v2">
              <div className="card-image-box" onClick={() => {
                const prod = products.find(p => p.id === 'prod-plum-moisturizer');
                if (prod) onSelectProduct(prod);
              }}>
                <span className="card-badge-new">NEW</span>
                <button
                  type="button"
                  className={`card-wishlist-btn ${wishlist.includes('prod-plum-moisturizer') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist('prod-plum-moisturizer'); }}
                  aria-label="Save to Wishlist"
                >
                  {wishlist.includes('prod-plum-moisturizer') ? '❤️' : '♡'}
                </button>
                <img src="/assets/images/new-arrivals/plum-moisturizer.jpg" alt="Plum Green Tea Oil-Free Moisturizer" className="card-campaign-img" loading="lazy" />
              </div>
              <div className="card-info-box">
                <span className="card-brand-name">Plum</span>
                <h4 className="card-product-name" onClick={() => {
                  const prod = products.find(p => p.id === 'prod-plum-moisturizer');
                  if (prod) onSelectProduct(prod);
                }}>
                  Green Tea Oil-Free Moisturizer
                </h4>
                <div className="card-price-action-row">
                  <div className="card-price-wrap">
                    <span className="card-price-current">$12.00</span>
                    <span className="card-price-original">$15.00</span>
                    <span className="card-price-discount">20% OFF</span>
                  </div>
                  <button type="button" className="card-add-btn" onClick={() => { const p = products.find(x => x.id === 'prod-plum-moisturizer'); if (p) addToCart(p); }} aria-label="Add Plum Moisturizer to Bag">+ Add</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Premium Skincare Campaign Banner (Wide 3:1 Editorial Promotional Banner) */}
      <section className="section-campaign-promo" id="campaignPromoSection">
        <div className="container">
          <div className="campaign-promo-card">
            {/* 2K Ultra-Sharp Artwork: Pure Studio Backdrop & Skincare Products (No Baked-In Text) */}
            <img
              src="/assets/images/campaign/skincare-campaign-banner.jpg"
              alt="Glowora Luxury Skincare Collection - Caudalie, The Ordinary, Laneige, and CeraVe"
              className="campaign-promo-bg-img"
              width={2048}
              height={768}
              loading="lazy"
            />

            {/* Independent Editorial Typography & Real Interactive CTA Button Overlay */}
            <div className="campaign-promo-editorial">
              <div className="campaign-eyebrow-wrap">
                <span className="campaign-eyebrow-line" aria-hidden="true"></span>
                <span className="campaign-eyebrow">RADIANT SKIN, ALWAYS</span>
                <span className="campaign-eyebrow-line" aria-hidden="true"></span>
              </div>
              <h2 className="campaign-heading">
                Glow Brighter.<br />
                <span className="heading-accent">Feel Better.</span>
              </h2>
              <p className="campaign-desc">
                Discover skincare that works<br />for your unique skin.
              </p>
              <div className="campaign-cta-wrap">
                <button
                  type="button"
                  className="btn-campaign-cta-real"
                  onClick={() => onNavigate('shop')}
                  aria-label="Explore Skincare"
                >
                  <span className="btn-text">Explore Skincare</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. "PICK YOUR FAV" (Exact Replication of Figma Frame 1) */}
      <section className="section-circular-showcase" id="circularShowcaseSection" aria-label="Pick Your Fav - Interactive Skincare Orbit">
        <div className="container">
          <div className="circular-showcase-frame">
            
            {/* Left Side: Editorial Typography ("Pick your") */}
            <div className="circular-showcase-content">
              <h2 className="fav-heading-main">Pick your</h2>
            </div>

            {/* Right Side: Large Donut Ellipse with Center "Fav" & 10 Rotating 3D Products */}
            <div
              className="fav-ellipse-stage"
              onMouseEnter={() => setFavIsPaused(true)}
              onMouseLeave={() => setFavIsPaused(false)}
            >
              {/* Ambient Radial Glow & Orbital Decorative Curves */}
              <div className="fav-radial-glow" aria-hidden="true" />
              <div className="fav-orbital-ring-outer" aria-hidden="true" />
              
              {/* Floating Champagne Sparkles */}
              <span className="fav-sparkle fav-sparkle-1" aria-hidden="true">✦</span>
              <span className="fav-sparkle fav-sparkle-2" aria-hidden="true">✧</span>
              <span className="fav-sparkle fav-sparkle-3" aria-hidden="true">✦</span>

              {/* Large Circular Donut Ellipse */}
              <div className="fav-donut-wrapper">
                {/* Outer Soft Sage Ring Base */}
                <div className="fav-donut-ring-base" aria-hidden="true" />

                {/* Stationary Warm Ivory Inner Center with Huge Bold "Fav" */}
                <div className="fav-center-hole">
                  <span className="fav-center-text">Fav</span>
                </div>

                {/* Step-by-Step Rotating Assembly (15° Clockwise Steps with 1.5s Pause) */}
                <div
                  className="fav-rotating-assembly"
                  id="ellipseRotatingAssembly"
                  aria-label="10 Miniature 3D Skincare Products"
                  style={{
                    transform: `rotate(${favRotationAngle}deg)`,
                    transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {/* Product 1: Serum Dropper */}
                  <div
                    className="fav-product-holder fav-holder-1"
                    onClick={() => onNavigate('shop', { category: 'Serums' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Serum Dropper Bottle"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-serum-dropper.svg"
                      alt="3D Serum Dropper"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Vitamin C Serum</span>
                  </div>

                  {/* Product 2: Moisturizer Jar */}
                  <div
                    className="fav-product-holder fav-holder-2"
                    onClick={() => onNavigate('shop', { category: 'Moisturizers' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Moisturizer Jar"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-moisturizer-jar.svg"
                      alt="3D Moisturizer Jar"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Barrier Cream</span>
                  </div>

                  {/* Product 3: Cleanser Squeeze Tube */}
                  <div
                    className="fav-product-holder fav-holder-3"
                    onClick={() => onNavigate('shop', { category: 'Cleansers' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Cleanser Tube"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-cleanser-tube.svg"
                      alt="3D Cleanser Tube"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Gentle Cleanser</span>
                  </div>

                  {/* Product 4: Sunscreen Tube */}
                  <div
                    className="fav-product-holder fav-holder-4"
                    onClick={() => onNavigate('shop', { category: 'Sunscreens' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Sunscreen Tube"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-sunscreen-tube.svg"
                      alt="3D Sunscreen Tube"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">SPF 50+ Sunscreen</span>
                  </div>

                  {/* Product 5: Toner Bottle */}
                  <div
                    className="fav-product-holder fav-holder-5"
                    onClick={() => onNavigate('shop', { category: 'Toners' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Toner Bottle"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-toner-bottle.svg"
                      alt="3D Toner Bottle"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Balancing Toner</span>
                  </div>

                  {/* Product 6: Face Oil Bottle */}
                  <div
                    className="fav-product-holder fav-holder-6"
                    onClick={() => onNavigate('shop', { category: 'Serums' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Face Oil Bottle"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-face-oil.svg"
                      alt="3D Face Oil"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Glow Face Oil</span>
                  </div>

                  {/* Product 7: Eye Cream Jar */}
                  <div
                    className="fav-product-holder fav-holder-7"
                    onClick={() => onNavigate('shop', { category: 'Eye Care' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Eye Cream Jar"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-eye-cream.svg"
                      alt="3D Eye Cream"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Peptide Eye Cream</span>
                  </div>

                  {/* Product 8: Skincare Pump Bottle */}
                  <div
                    className="fav-product-holder fav-holder-8"
                    onClick={() => onNavigate('shop', { category: 'Moisturizers' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Skincare Pump Bottle"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-pump-bottle.svg"
                      alt="3D Pump Lotion"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Hydra Emulsion</span>
                  </div>

                  {/* Product 9: Essence Bottle */}
                  <div
                    className="fav-product-holder fav-holder-9"
                    onClick={() => onNavigate('shop', { category: 'Serums' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Essence Bottle"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-essence-bottle.svg"
                      alt="3D Essence Bottle"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Radiance Essence</span>
                  </div>

                  {/* Product 10: Night Cream Container */}
                  <div
                    className="fav-product-holder fav-holder-10"
                    onClick={() => onNavigate('shop', { category: 'Moisturizers' })}
                    role="button"
                    tabIndex={0}
                    aria-label="3D Night Cream Container"
                  >
                    <img
                      src="/assets/images/ellipse-3d/3d-night-cream.svg"
                      alt="3D Night Cream"
                      className="fav-product-img"
                      style={{
                        transform: `rotate(${-favRotationAngle}deg)`,
                        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    <span className="fav-holder-tooltip">Renewal Night Cream</span>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================
          SECTION 6: BEAUTY BRAND SHOWCASE (Beauty Takes the Spotlight - Exact Replication)
          ======================================================================== */}
      <section className="section-luxury-brands" id="luxuryBrandsSection" aria-label="Beauty Takes the Spotlight - Brand Showcase">
        <div className="container luxury-showcase-container">
          
          {/* Top Section Header: Cursive Beauty, Bold Headline, Subtitle */}
          <div className="spotlight-section-header">
            <div className="spotlight-script-line">
              <span className="spotlight-flourish-star left" aria-hidden="true">✦</span>
              <span className="spotlight-script-word">Beauty</span>
              <span className="spotlight-flourish-star right" aria-hidden="true">✦</span>
            </div>

            <h2 className="spotlight-main-heading">
              <span className="spotlight-heading-sparkle left" aria-hidden="true">✦</span>
              Takes the Spotlight.
              <span className="spotlight-heading-sparkle right" aria-hidden="true">✦</span>
            </h2>

            <p className="spotlight-subtitle">
              Discover your favourite brands, all in one place <span className="spotlight-heart">♡</span>
            </p>
          </div>

          {/* Carousel Stage & Exactly 12 Brand Displays (3 rows × 4 columns) */}
          <div className="luxury-carousel-wrapper spotlight-carousel-stage">
            {/* Left Circular Arrow Button */}
            <button
              type="button"
              className="spotlight-arrow-btn spotlight-arrow-prev"
              id="luxuryPrevBtn"
              aria-label="Previous brands"
              title="Previous Brands"
              onClick={() => onNavigate('shop')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* 12 Brand Displays Grid (4 columns × 3 rows) */}
            <div className="spotlight-brands-grid" id="luxuryBrandsGrid">
              
              {/* 1. Vaseline (Row 1, Brand 1) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'vaseline' })} aria-label="Shop Vaseline" title="Shop Vaseline">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="/assets/images/spotlight-brands/products/vaseline-hero.png" alt="Vaseline Intensive Care Lotion" className="prod-img prod-hero" loading="lazy" />
                    <img src="/assets/images/spotlight-brands/products/vaseline-supporting.png" alt="Vaseline Petroleum Jelly" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-vaseline">Vaseline<b>.</b></span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Up To 40% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 2. medicube (Row 1, Brand 2) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'medicube' })} aria-label="Shop medicube" title="Shop medicube">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="/assets/images/spotlight-brands/products/medicube-hero.png" alt="medicube Zero Pore Pad" className="prod-img prod-hero" loading="lazy" />
                    <img src="/assets/images/spotlight-brands/products/medicube-supporting.png" alt="medicube Collagen Cream" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-medicube">medicube<sup>⊞</sup></span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Flat 20% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 3. TIRTIR (Row 1, Brand 3) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'tirtir' })} aria-label="Shop TIRTIR" title="Shop TIRTIR">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/tirtir-hero.png" alt="TIRTIR Mask Fit Red Cushion" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/tirtir-supporting.png" alt="TIRTIR Glossy Mist" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-tirtir">TIRTIR</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Flat 15% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 4. Bioderma (Row 1, Brand 4) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'bioderma' })} aria-label="Shop Bioderma" title="Shop Bioderma">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/bioderma-hero.png" alt="Bioderma Sensibio H2O Micellar Water" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/bioderma-supporting.png" alt="Bioderma Sensibio Soothing Cream" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-bioderma">BIODERMA</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Up To 30% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 5. Morphe (Row 2, Brand 5) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'morphe' })} aria-label="Shop Morphe" title="Shop Morphe">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/morphe-hero.png" alt="Morphe 35O Palette" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/morphe-supporting.png" alt="Morphe Lip Gloss" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-morphe">M O R P H E</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Flat 20% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 6. ISDIN (Row 2, Brand 6) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'isdin' })} aria-label="Shop ISDIN" title="Shop ISDIN">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/isdin-hero.png" alt="ISDIN Fusion Water Sunscreen" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/isdin-supporting.png" alt="ISDIN Hyaluronic Concentrate" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-isdin"><span className="isdin-icon" />ISDIN</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Up To 30% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 7. Pantene (Row 2, Brand 7) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'pantene' })} aria-label="Shop Pantene" title="Shop Pantene">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/pantene-hero.png" alt="Pantene Pro-V Shampoo" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/pantene-supporting.png" alt="Pantene Treatment Oil" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-pantene">PANTENE</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Up To 40% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 8. Schwarzkopf (Row 2, Brand 8) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'schwarzkopf' })} aria-label="Shop Schwarzkopf" title="Shop Schwarzkopf">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/schwarzkopf-hero.png" alt="Schwarzkopf Gliss Shampoo" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/schwarzkopf-supporting.png" alt="Schwarzkopf Hair Serum" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-schwarzkopf">Schwarzkopf</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Flat 25% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 9. Faces Canada (Row 3, Brand 9) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'faces-canada' })} aria-label="Shop Faces Canada" title="Shop Faces Canada">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/faces-canada-hero.png" alt="Faces Canada Ultime Pro HD Foundation" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/faces-canada-supporting.png" alt="Faces Canada Matte Lipstick" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-faces">FACESCANADA</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Up To 35% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 10. MARS (Row 3, Brand 10) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'mars' })} aria-label="Shop MARS" title="Shop MARS">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/mars-hero.png" alt="MARS Liquid Lipstick" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/mars-supporting.png" alt="MARS Compact Powder" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-mars"><span className="mars-icon">⚇</span>MARS</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Flat 20% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 11. Biolage (Row 3, Brand 11) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'biolage' })} aria-label="Shop Biolage" title="Shop Biolage">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/biolage-hero.png" alt="Biolage Hydrasource Shampoo" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/biolage-supporting.png" alt="Biolage All-In-One Hair Oil" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-biolage">BIOLAGE</span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Up To 30% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

              {/* 12. The Derma Co. (Row 3, Brand 12) */}
              <article className="spotlight-brand-card" onClick={() => onNavigate('shop', { brand: 'the-derma-co' })} aria-label="Shop The Derma Co." title="Shop The Derma Co.">
                <div className="spotlight-stage">
                  <div className="spotlight-arch" aria-hidden="true" />
                  <div className="spotlight-products-pair">
                    <img src="assets/images/spotlight-brands/products/the-derma-co-hero.png" alt="The Derma Co. Face Cream" className="prod-img prod-hero" loading="lazy" />
                    <img src="assets/images/spotlight-brands/products/the-derma-co-supporting.png" alt="The Derma Co. 10% Niacinamide Serum" className="prod-img prod-supporting" loading="lazy" />
                  </div>
                  <div className="spotlight-podium" aria-hidden="true">
                    <div className="podium-top-disc" />
                    <div className="podium-cylinder" />
                    <div className="podium-base-shadow" />
                  </div>
                </div>
                <div className="spotlight-brand-name-wrap">
                  <span className="spotlight-brand-name logo-dermaco">the derma<span className="dermaco-dot">co</span></span>
                </div>
                <div className="spotlight-offer-wrap">
                  <div className="spotlight-offer">Flat 15% Off</div>
                  <div className="spotlight-subtext">On Entire Range</div>
                </div>
              </article>

            </div>

            {/* Right Circular Arrow Button */}
            <button
              type="button"
              className="spotlight-arrow-btn spotlight-arrow-next"
              id="luxuryNextBtn"
              aria-label="Next brands"
              title="Next Brands"
              onClick={() => onNavigate('shop')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

</div>
      </section>

      {/* Promotional Spin & Win Section */}
      <SpinWinSection />

      {/* Section 1 — Trust Benefits Strip */}
      <section className="glowora-trust-strip" id="trustBenefitsSection" aria-label="Glowora Trust & Authenticity Benefits">
        <div className="glowora-trust-container">
          <div className="glowora-trust-item">
            <div className="glowora-trust-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>
            <div className="glowora-trust-text">
              <h4 className="glowora-trust-title">100% Authentic</h4>
              <p className="glowora-trust-sub">Direct brand distribution</p>
            </div>
          </div>

          <div className="glowora-trust-item">
            <div className="glowora-trust-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="1"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div className="glowora-trust-text">
              <h4 className="glowora-trust-title">Free Shipping</h4>
              <p className="glowora-trust-sub">On all orders above ₹499</p>
            </div>
          </div>

          <div className="glowora-trust-item">
            <div className="glowora-trust-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M16 11l2 2 4-4"/>
              </svg>
            </div>
            <div className="glowora-trust-text">
              <h4 className="glowora-trust-title">Certified Beauty Advisors</h4>
              <p className="glowora-trust-sub">Personalized skincare guidance</p>
            </div>
          </div>

          <div className="glowora-trust-item">
            <div className="glowora-trust-icon-box" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="1 4 1 10 7 10"/>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
              </svg>
            </div>
            <div className="glowora-trust-text">
              <h4 className="glowora-trust-title">Easy Returns</h4>
              <p className="glowora-trust-sub">Hassle-free 15-day policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Newsletter Subscription */}
      <section className="glowora-newsletter-section" id="newsletterSection" aria-label="Glowora Newsletter Subscription">
        <div className="glowora-newsletter-card">
          <span className="glowora-newsletter-badge">THE GLOW CLUB</span>
          <h2 className="glowora-newsletter-heading">Be the first to hear about all things Glowora</h2>
          <p className="glowora-newsletter-desc">
            Stay connected for exclusive offers, skincare tips and the latest beauty updates, delivered straight to your inbox.
          </p>
          <form className="glowora-newsletter-form" onSubmit={(e) => {
            e.preventDefault();
            const input = document.getElementById('gloworaReactEmail') as HTMLInputElement;
            const fb = document.getElementById('gloworaReactFeedback');
            if (!input || !fb) return;
            const val = input.value.trim();
            if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
              fb.className = 'glowora-newsletter-feedback error';
              fb.textContent = 'Please enter a valid email address.';
              return;
            }
            fb.className = 'glowora-newsletter-feedback success';
            fb.textContent = '✓ Welcome to the Glow Club! Check your inbox for your exclusive welcome gift.';
            input.value = '';
          }}>
            <input 
              type="email" 
              className="glowora-newsletter-input" 
              id="gloworaReactEmail" 
              placeholder="Enter your email address" 
              required 
              aria-label="Email Address for Glowora Newsletter"
            />
            <button type="submit" className="glowora-newsletter-btn">
              Subscribe
            </button>
          </form>
          <div className="glowora-newsletter-feedback" id="gloworaReactFeedback" role="status" aria-live="polite"></div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
