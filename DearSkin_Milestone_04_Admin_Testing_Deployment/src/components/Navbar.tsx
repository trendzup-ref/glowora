import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';

interface NavbarProps {
  onNavigate: (view: string, filter?: Record<string, string>) => void;
  currentView: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const { cart, user, openCart, openAuthModal } = useMarketplace();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isStorefront = currentView === 'storefront';
  const headerClass = `site-header ${
    !isStorefront ? 'solid-header' : isScrolled ? 'scrolled' : 'hero-transparent-header'
  }`;

  return (
    <>
      {/* Top Promotional Announcement Bar */}
      <aside className="site-announcement-bar" aria-label="Marketplace Offers">
        <div className="container announcement-inner">
          <span>✨ Complimentary Deluxe K-Beauty Minis on orders over $65</span>
          <span style={{ opacity: 0.4 }}>•</span>
          <span>100% Verified Authentic Brands</span>
          <span style={{ opacity: 0.4 }}>•</span>
          <span>Free Carbon-Neutral Express Shipping</span>
          <span style={{ opacity: 0.4 }}>•</span>
          <button
            type="button"
            className="link-plain"
            style={{ color: 'inherit', textDecoration: 'underline', fontWeight: 700, cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
            onClick={() => openAuthModal('signin')}
          >
            {user ? `Hi, ${user.name.split(' ')[0]}` : 'Sign In / Join'}
          </button>
        </div>
      </aside>

      {/* Main Transparent / Sticky Navbar */}
      <header className={headerClass} id="siteHeader">
        <div className="container">
          <div className="navbar-main-row">
            {/* Left: Brand Logo */}
            <button
              type="button"
              className="brand-logo link-plain"
              onClick={() => onNavigate('storefront')}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              GLOWORA<span className="brand-dot"></span>
            </button>

            {/* Center: Main Editorial Links */}
            <nav className="nav-links-center" aria-label="Main Navigation">
              <button
                type="button"
                className={`nav-editorial-link ${currentView === 'storefront' ? 'active' : ''}`}
                onClick={() => onNavigate('storefront')}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Home
              </button>
              <button
                type="button"
                className={`nav-editorial-link ${currentView === 'shop' ? 'active' : ''}`}
                onClick={() => onNavigate('shop')}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Shop
              </button>
              <button
                type="button"
                className={`nav-editorial-link ${currentView === 'brands' ? 'active' : ''}`}
                onClick={() => onNavigate('brands')}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Brands
              </button>
              <button
                type="button"
                className="nav-editorial-link"
                onClick={() => onNavigate('shop', { category: 'Serums' })}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Skincare
              </button>
              <button
                type="button"
                className={`nav-editorial-link ${currentView === 'quiz' ? 'active' : ''}`}
                onClick={() => onNavigate('quiz')}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Skin Finder
              </button>
            </nav>

            {/* Right: Search, Account + Glow Score, Wishlist, Shopping Bag */}
            <div className="navbar-actions-right">
              {/* Search Toggle */}
              <button
                type="button"
                className="nav-action-btn search-toggle-btn"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label="Search Marketplace"
                title="Search Formulations"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>

              {/* Account & Subtle My Glow Pill */}
              <div 
                className="account-glow-cluster" 
                onClick={() => onNavigate('dashboard')} 
                title="Account & Skin Profile"
                style={{ cursor: 'pointer' }}
              >
                <button
                  type="button"
                  className="nav-action-btn"
                  aria-label="My Account"
                  title="My Sanctuary Profile"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </button>
                <span className="my-glow-subtle-pill" title={`My Glow Score: ${user ? user.barrierScore : 78}/100`}>
                  <span className="glow-sparkle">✨</span>
                  <span className="glow-score">{user ? user.barrierScore : 78}</span>
                </span>
              </div>

              {/* Wishlist */}
              <button
                type="button"
                className="nav-action-btn"
                onClick={() => onNavigate('wishlist')}
                aria-label="Wishlist"
                title="Curated Wishlist"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>

              {/* Shopping Bag Button */}
              <button
                type="button"
                className="nav-action-btn cart-trigger-btn"
                onClick={openCart}
                aria-label="Open Shopping Bag"
                title="Shopping Bag"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                {totalCartCount > 0 && (
                  <span className="cart-count-badge">{totalCartCount}</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Search Drawer */}
        <div className={`search-overlay-drawer ${isSearchOpen ? 'open' : ''}`}>
          <div className="container search-drawer-inner">
            <div className="search-input-box-expanded">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                placeholder="Search 450+ authentic products, clinical actives & brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search Marketplace"
              />
              <button
                type="button"
                className="search-drawer-close"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
              >
                ✕
              </button>
            </div>

            <div className="search-suggestions-dropdown">
              <div className="dropdown-section-title">Trending Brands on Glowora</div>
              <div className="brand-pills-row">
                {['COSRX', 'Beauty of Joseon', 'Paula’s Choice', 'Laneige', 'Vilvah', 'Dr. Jart+'].map(brand => (
                  <button
                    key={brand}
                    type="button"
                    className="brand-search-pill"
                    onClick={() => {
                      onNavigate('shop');
                      setSearchQuery(brand);
                      setIsSearchOpen(false);
                    }}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
