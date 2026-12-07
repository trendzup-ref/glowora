import React, { useState } from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { BrandShowcase } from './components/BrandShowcase';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { DashboardPage } from './pages/DashboardPage';
import { SkinQuiz } from './components/SkinQuiz';
import { IngredientChecker } from './components/IngredientChecker';
import { RoutineBuilder } from './components/RoutineBuilder';
import { Product, Brand } from './types';

// Mock Marketplace Dataset for React Components
const MOCK_BRANDS: Brand[] = [
  {
    id: 'brand-cosrx',
    name: 'COSRX',
    country: 'Seoul, South Korea',
    tagline: 'Minimalist Functional Dermocosmetics',
    heroImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=200&q=80',
    description: 'COSRX delivers dermatological solutions formulated with minimal, high-concentration actives.',
    founderStory: 'Founded in Seoul in 2013, COSRX stands for Cosmetics + RX (Prescription).',
    productCount: 42,
    certifications: ['Cruelty-Free', 'Hypoallergenic Tested', 'Paraben-Free']
  },
  {
    id: 'brand-boj',
    name: 'Beauty of Joseon',
    country: 'Seoul, South Korea',
    tagline: 'Modern Hanbang Herbal Wisdom',
    heroImage: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    logo: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=200&q=80',
    description: 'Reinterpreting traditional Korean Hanbang herbs including Ginseng, Rice Bran, and Green Plum.',
    founderStory: 'Inspired by the 19th-century Joseon beauty encyclopedia Gyuhap Chongseo.',
    productCount: 28,
    certifications: ['EWG Green', 'Cruelty-Free', 'Artificial Fragrance-Free']
  },
  {
    id: 'brand-paula',
    name: 'Paula’s Choice',
    country: 'Seattle, USA',
    tagline: 'Truth in Clinical Beauty',
    heroImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    logo: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200&q=80',
    description: 'Evidence-based skincare with exact concentrations of BHA, Niacinamide, and Retinoids.',
    founderStory: 'Founded by Paula Begoun in 1995 with an uncompromising commitment to peer-reviewed science.',
    productCount: 54,
    certifications: ['Leaping Bunny Certified', 'Non-Irritating Certified', 'Fragrance-Free']
  },
  {
    id: 'brand-laneige',
    name: 'Laneige',
    country: 'Seoul, South Korea',
    tagline: 'Water Science™ Dermal Barrier Mastery',
    heroImage: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80',
    logo: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=200&q=80',
    description: 'Pioneers of Water Bank technology and cellular lip replenishment.',
    founderStory: 'Over 28 years of dedicated research into cellular hydration dynamics.',
    productCount: 36,
    certifications: ['Dermatologist Tested', 'Moisture Clinically Proven']
  }
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-cosrx-snail',
    brandId: 'brand-cosrx',
    brandName: 'COSRX',
    name: 'Advanced Snail 96 Mucin Power Essence',
    subtitle: '96.3% Snail Secretion Filtrate for Glass-Skin Barrier Repair',
    category: 'Serums',
    price: 25,
    originalPrice: 28,
    discount: '11% OFF',
    rating: 4.9,
    reviewsCount: 3420,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    description: 'Formulated with 96.3% snail secretion filtrate to protect against moisture loss.',
    concerns: ['Dryness & Dehydration', 'Dullness'],
    skinTypes: ['Dry', 'Combination', 'Sensitive', 'Normal'],
    keyActives: [
      { name: 'Snail Secretion Filtrate', percentage: '96.3%', benefit: 'Soothes damaged skin & stimulates cell repair' },
      { name: 'Sodium Hyaluronate', percentage: '1.0%', benefit: 'Deep cellular water replenishment' }
    ],
    howToUse: 'Apply 2 pumps onto damp skin after cleansing and toning. Pat gently until absorbed.',
    fullIngredients: ['Snail Secretion Filtrate', 'Betaine', 'Sodium Hyaluronate', 'Panthenol', 'Arginine', 'Allantoin'],
    volume: '100ml / 3.38 fl. oz.',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'prod-boj-sun',
    brandId: 'brand-boj',
    brandName: 'Beauty of Joseon',
    name: 'Relief Sun : Rice + Probiotics SPF50+ PA++++',
    subtitle: 'Organic Chemical Sunscreen with 30% Rice Extract & Grain Ferments',
    category: 'Sunscreens',
    price: 18,
    originalPrice: 20,
    discount: '10% OFF',
    rating: 4.95,
    reviewsCount: 5120,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
    description: 'Lightweight chemical sunscreen enriched with 30% rice extract and grain probiotics.',
    concerns: ['Uneven Tone', 'Dullness', 'Sensitive & Redness'],
    skinTypes: ['Dry', 'Normal', 'Combination', 'Sensitive'],
    keyActives: [
      { name: 'Rice Bran Extract', percentage: '30%', benefit: 'Nourishes with amino acids, minerals, and Vitamin E' },
      { name: 'Fermented Grain Probiotics', benefit: 'Strengthens cutaneous microbiome resistance' }
    ],
    howToUse: 'Apply evenly as the final step of your AM ritual at least 15 minutes before UV exposure.',
    fullIngredients: ['Water', 'Oryza Sativa (Rice) Extract', 'Dibutyl Adipate', 'Diethylamino Hydroxybenzoyl Hexyl Benzoate'],
    volume: '50ml / 1.69 fl. oz.',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'prod-paula-bha',
    brandId: 'brand-paula',
    brandName: 'Paula’s Choice',
    name: 'Skin Perfecting 2% BHA Liquid Exfoliant',
    subtitle: 'Clinically Proven Salicylic Acid for Pore Refinement & Cellular Turnover',
    category: 'Serums',
    price: 35,
    rating: 4.85,
    reviewsCount: 4210,
    image: 'https://images.unsplash.com/photo-1608248597359-5776d54cf882?auto=format&fit=crop&w=600&q=80',
    description: 'A global cult favorite that dissolves built-up dead skin cells inside the pore lining.',
    concerns: ['Acne & Blemishes', 'Uneven Tone'],
    skinTypes: ['Oily', 'Combination', 'Normal'],
    keyActives: [
      { name: 'Salicylic Acid (BHA)', percentage: '2.0%', benefit: 'Lipophilic acid that penetrates sebum-plugged pores' },
      { name: 'Green Tea Extract', benefit: 'Potent antioxidant calming agent' }
    ],
    howToUse: 'Apply once daily in the evening using a cotton pad or fingertips over face and neck.',
    fullIngredients: ['Water', 'Methylpropanediol', 'Butylene Glycol', 'Salicylic Acid', 'Polysorbate 20', 'Camellia Sinensis Leaf Extract'],
    volume: '118ml / 4.0 fl. oz.',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'prod-laneige-lip',
    brandId: 'brand-laneige',
    brandName: 'Laneige',
    name: 'Lip Sleeping Mask — Berry',
    subtitle: 'Antioxidant Berry Fruit Complex™ with Moisture Wrap™ Shield',
    category: 'Lip Care',
    price: 24,
    rating: 4.9,
    reviewsCount: 6840,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
    description: 'An overnight lip mask that melts away dead skin flakes and infuses intense hydration.',
    concerns: ['Dryness & Dehydration'],
    skinTypes: ['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'],
    keyActives: [
      { name: 'Berry Fruit Complex™', benefit: 'Vitamin C-rich antioxidant protection' },
      { name: 'Moisture Wrap™', benefit: 'Hyaluronic acid and mineral hydro-network' }
    ],
    howToUse: 'Apply generously with spatula across lips before bedtime. Wipe away gently in morning.',
    fullIngredients: ['Diisostearyl Malate', 'Hydrogenated Polyisobutene', 'Phytosteryl/Isostearyl/Cetyl/Stearyl/Behenyl Dimer Dilinoleate'],
    volume: '20g / 0.70 oz.',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'prod-foxtale-vitc',
    brandId: 'brand-foxtale',
    brandName: 'Foxtale',
    name: 'Vitamin C Face Serum',
    subtitle: '15% L-Ascorbic Acid & Vitamin E Radiance Elixir',
    category: 'Serums',
    price: 16,
    originalPrice: 19,
    discount: '15% OFF',
    rating: 4.88,
    reviewsCount: 920,
    image: '/assets/images/new-arrivals/foxtale-vitc.jpg',
    description: 'A fast-absorbing 15% Vitamin C formulation stabilized with pure Vitamin E to visibly brighten dull skin.',
    concerns: ['Dullness', 'Uneven Tone'],
    skinTypes: ['Combination', 'Oily', 'Normal', 'Sensitive'],
    keyActives: [
      { name: 'L-Ascorbic Acid', percentage: '15%', benefit: 'Visibly brightens and fades dark spots' }
    ],
    howToUse: 'Apply 2-3 drops onto clean, dry skin in the morning before moisturizer and sunscreen.',
    fullIngredients: ['Aqua', 'L-Ascorbic Acid', 'Propanediol', 'Tocopherol'],
    volume: '30ml / 1.0 fl. oz.',
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-dermaco-vitc',
    brandId: 'brand-dermaco',
    brandName: 'The Derma Co.',
    name: '10% Vitamin C Face Serum',
    subtitle: '10% Vitamin C + 5% Niacinamide & Hyaluronic Acid Formula',
    category: 'Serums',
    price: 14,
    originalPrice: 18,
    discount: '22% OFF',
    rating: 4.85,
    reviewsCount: 1150,
    image: '/assets/images/new-arrivals/dermaco-vitc.jpg',
    description: 'Designed by dermatologists, this 10% Vitamin C and 5% Niacinamide dual serum targets post-acne marks.',
    concerns: ['Pigmentation & Dark Spots', 'Acne & Blemishes'],
    skinTypes: ['Sensitive', 'Combination', 'Oily', 'Normal'],
    keyActives: [
      { name: '3-O-Ethyl Ascorbic Acid', percentage: '10%', benefit: 'Gentle radiance and spot correction' }
    ],
    howToUse: 'Dispense 3-4 drops and gently massage across cleansed face and neck until absorbed.',
    fullIngredients: ['Purified Water', '3-O-Ethyl Ascorbic Acid', 'Niacinamide'],
    volume: '30ml / 1.0 fl. oz.',
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-plum-moisturizer',
    brandId: 'brand-plum',
    brandName: 'Plum',
    name: 'Green Tea Oil-Free Moisturizer',
    subtitle: 'Oil-Free Lightweight Gel with Green Tea, Niacinamide & HA',
    category: 'Moisturizers',
    price: 12,
    originalPrice: 15,
    discount: '20% OFF',
    rating: 4.89,
    reviewsCount: 1380,
    image: '/assets/images/new-arrivals/plum-moisturizer.jpg',
    description: 'A weightless, 100% vegan, oil-free moisturizer formulated with antioxidant-rich green tea extract.',
    concerns: ['Acne & Blemishes', 'Uneven Tone'],
    skinTypes: ['Oily', 'Combination', 'Normal'],
    keyActives: [
      { name: 'Green Tea Extract', percentage: '2%', benefit: 'Controls oil and clarifies blemishes' }
    ],
    howToUse: 'Dot across cleansed face and neck, then massage gently upward until completely absorbed.',
    fullIngredients: ['Aqua', 'Camellia Sinensis Leaf Extract', 'Niacinamide'],
    volume: '50ml / 1.7 fl. oz.',
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-ordinary-niacinamide',
    brandId: 'brand-ordinary',
    brandName: 'The Ordinary',
    name: 'Niacinamide 10% + Zinc 1% Dermal Clarifier',
    subtitle: 'High-Strength Vitamin and Mineral Blemish Formula',
    category: 'Serums',
    price: 10,
    originalPrice: 12,
    discount: '17% OFF',
    rating: 4.85,
    reviewsCount: 5210,
    image: '/assets/images/new-arrivals/ordinary-podium.jpg',
    description: 'High-potency Vitamin B3 and Zinc PCA serum to balance excess sebum and clarify pores.',
    concerns: ['Acne & Blemishes', 'Uneven Tone'],
    skinTypes: ['Oily', 'Combination', 'Normal'],
    keyActives: [{ name: 'Niacinamide', percentage: '10%', benefit: 'Refines pores and regulates oil' }],
    howToUse: 'Apply morning and evening before creams.',
    fullIngredients: ['Aqua', 'Niacinamide', 'Zinc PCA'],
    volume: '30ml',
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-laneige-cream',
    brandId: 'brand-laneige',
    brandName: 'Laneige',
    name: 'Water Bank Blue Hyaluronic Cream',
    subtitle: '100-Hour Barrier Hydration Moisture Cushion',
    category: 'Moisturizers',
    price: 40,
    originalPrice: 45,
    discount: '11% OFF',
    rating: 4.89,
    reviewsCount: 1750,
    image: '/assets/images/new-arrivals/laneige-floral.jpg',
    description: 'Bio-fermented Blue Hyaluronic Acid delivers deep continuous hydration.',
    concerns: ['Dryness & Dehydration', 'Dullness'],
    skinTypes: ['Dry', 'Normal', 'Sensitive'],
    keyActives: [{ name: 'Blue Hyaluronic Acid', benefit: 'Micro-molecular barrier hydration' }],
    howToUse: 'Apply evenly as the final moisturizing step.',
    fullIngredients: ['Water', 'Squalane', 'Ceramide NP', 'Hydrolyzed Hyaluronic Acid'],
    volume: '50ml',
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-cerave-cleanser',
    brandId: 'brand-cerave',
    brandName: 'CeraVe',
    name: 'Hydrating Facial Cleanser',
    subtitle: '3 Essential Ceramides Non-Foaming Lotion Cleanser',
    category: 'Cleansers',
    price: 15,
    originalPrice: 18,
    discount: '17% OFF',
    rating: 4.91,
    reviewsCount: 3890,
    image: '/assets/images/new-arrivals/cerave-studio.jpg',
    description: 'Cleanses without disrupting the natural protective barrier.',
    concerns: ['Dryness & Dehydration', 'Sensitive & Redness'],
    skinTypes: ['Dry', 'Normal', 'Sensitive'],
    keyActives: [{ name: 'Ceramides 1, 3, 6-II', benefit: 'Restores skin barrier' }],
    howToUse: 'Massage onto wet skin and rinse thoroughly.',
    fullIngredients: ['Aqua', 'Glycerin', 'Ceramide NP', 'Hyaluronic Acid'],
    volume: '237ml',
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-minimalist-nia',
    brandId: 'brand-minimalist',
    brandName: 'Minimalist',
    name: '10% Niacinamide Serum with Zinc',
    subtitle: 'Clinical Active Serum with EUK-134 Antioxidant',
    category: 'Serums',
    price: 10,
    originalPrice: 12,
    discount: '17% OFF',
    rating: 4.87,
    reviewsCount: 1980,
    image: '/assets/images/new-arrivals/minimalist-clouds.jpg',
    description: 'Targets blemishes, dark marks, and uneven tone with zero fragrance.',
    concerns: ['Pigmentation & Dark Spots', 'Acne & Blemishes'],
    skinTypes: ['Oily', 'Combination'],
    keyActives: [{ name: 'Niacinamide', percentage: '10%', benefit: 'Clarity and barrier strength' }],
    howToUse: 'Apply 2-3 drops after cleansing twice daily.',
    fullIngredients: ['Aloe Barbadensis Leaf Juice', 'Niacinamide', 'Zinc PCA'],
    volume: '30ml',
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-cetaphil-cleanser',
    brandId: 'brand-cetaphil',
    brandName: 'Cetaphil',
    name: 'Gentle Skin Cleanser',
    subtitle: 'Hydrating Formula with Niacinamide & Vitamin B5',
    category: 'Cleansers',
    price: 14,
    originalPrice: 16,
    discount: '12% OFF',
    rating: 4.86,
    reviewsCount: 2450,
    image: '/assets/images/new-arrivals/cetaphil-podium.jpg',
    description: 'Clinically proven continuous hydration defending against 5 signs of sensitivity.',
    concerns: ['Sensitive & Redness', 'Dryness & Dehydration'],
    skinTypes: ['Sensitive', 'Dry', 'Normal'],
    keyActives: [{ name: 'Panthenol & Glycerin', benefit: 'Soothes delicate skin' }],
    howToUse: 'Apply gently and rinse or wipe off with a soft cloth.',
    fullIngredients: ['Water', 'Glycerin', 'Panthenol', 'Niacinamide'],
    volume: '250ml',
    inStock: true,
    isNew: true
  }
];

const MainContent: React.FC = () => {
  const { wishlist, toggleWishlist, cart, addToCart, removeFromCart, updateQuantity, cartSubtotal } = useMarketplace();
  const [currentView, setCurrentView] = useState<string>('storefront');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filterParams, setFilterParams] = useState<Record<string, string>>({});

  const handleNavigate = (view: string, filter?: Record<string, string>) => {
    setCurrentView(view);
    setFilterParams(filter || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('pdp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="glowora-app">
      <Navbar onNavigate={handleNavigate} currentView={currentView} />

      <main>
        {currentView === 'storefront' && (
          <HomePage
            products={MOCK_PRODUCTS}
            brands={MOCK_BRANDS}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {(currentView === 'shop' || currentView === 'collections') && (
          <ShopPage
            products={MOCK_PRODUCTS}
            brands={MOCK_BRANDS}
            initialBrand={filterParams.brand || 'all'}
            initialCategory={filterParams.category || 'all'}
            initialConcern={filterParams.concern || 'all'}
            onSelectProduct={handleSelectProduct}
            onSelectBrand={(brandId) => handleNavigate('brands', { brand: brandId })}
          />
        )}

        {currentView === 'brands' && (
          <BrandShowcase
            brands={MOCK_BRANDS}
            onSelectBrand={(brandId) => handleNavigate('shop', { brand: brandId })}
          />
        )}

        {currentView === 'wishlist' && (
          <div className="container" style={{ padding: '4rem 0' }}>
            <span className="eyebrow">Saved Formulations</span>
            <h1 style={{ fontSize: '2.6rem', marginBottom: '1.8rem' }}>My Wishlist ({wishlist.length})</h1>
            {wishlist.length === 0 ? (
              <div className="card-elevated" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <p>No items saved in your wishlist yet.</p>
                <button type="button" className="btn btn-primary" onClick={() => handleNavigate('shop')}>Explore Marketplace →</button>
              </div>
            ) : (
              <div className="product-marketplace-grid">
                {MOCK_PRODUCTS.filter(p => wishlist.includes(p.id)).map(prod => (
                  <article key={prod.id} className="product-marketplace-card">
                    <div className="product-img-box" onClick={() => handleSelectProduct(prod)}>
                      <img src={prod.image} alt={prod.name} loading="lazy" />
                      <button type="button" className="product-wishlist-icon active" onClick={(e) => { e.stopPropagation(); toggleWishlist(prod.id); }}>❤️</button>
                    </div>
                    <div className="product-info-box">
                      <div className="product-brand-tag">{prod.brandName}</div>
                      <h4 className="product-title-h4" onClick={() => handleSelectProduct(prod)}>{prod.name}</h4>
                      <div className="product-price-row">
                        <span className="current-price">${prod.price}.00</span>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(prod)}>+ Add to Bag</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {currentView === 'cart-view' && (
          <div className="container" style={{ padding: '4rem 0' }}>
            <h1 style={{ fontSize: '2.6rem', marginBottom: '1.8rem' }}>Shopping Bag &amp; Checkout</h1>
            {cart.length === 0 ? (
              <div className="card-elevated" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <p>Your shopping bag is currently empty.</p>
                <button type="button" className="btn btn-primary" onClick={() => handleNavigate('shop')}>Continue Shopping →</button>
              </div>
            ) : (
              <div className="cart-checkout-grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cart.map(({ product, quantity }) => (
                    <div key={product.id} className="cart-item-row" style={{ background: 'var(--color-white)', padding: '1.2rem', borderRadius: 'var(--radius-card)', border: '1px solid var(--color-warm-beige)' }}>
                      <img src={product.image} alt={product.name} className="cart-item-thumb" />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-muted-rose)' }}>{product.brandName}</div>
                        <div style={{ fontWeight: 700 }}>{product.name}</div>
                        <div style={{ fontWeight: 800 }}>${product.price * quantity}.00</div>
                      </div>
                      <div className="cart-qty-pill">
                        <button type="button" className="cart-qty-btn" onClick={() => updateQuantity(product.id, quantity - 1)}>-</button>
                        <span>{quantity}</span>
                        <button type="button" className="cart-qty-btn" onClick={() => updateQuantity(product.id, quantity + 1)}>+</button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(product.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                    </div>
                  ))}
                </div>
                <div className="card-elevated" style={{ padding: '2rem' }}>
                  <h3>Order Summary</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', margin: '1rem 0', fontWeight: 800 }}>
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => alert('Order confirmed!')}>Complete Order →</button>
                </div>
              </div>
            )}
          </div>
        )}

        {currentView === 'pdp' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onBrandClick={(brandId) => handleNavigate('brands', { brand: brandId })}
            onBackToShop={() => handleNavigate('shop')}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardPage onNavigate={handleNavigate} />
        )}

        {currentView === 'quiz' && (
          <div className="container" style={{ padding: '4rem 0' }}>
            <SkinQuiz
              onComplete={(result) => {
                alert(`Diagnostic complete! Diagnosed as ${result.skinType} skin with a Barrier Score of ${result.barrierScore}/100.`);
                handleNavigate('dashboard');
              }}
            />
          </div>
        )}

        {currentView === 'checker' && (
          <div className="container" style={{ padding: '4rem 0' }}>
            <IngredientChecker />
          </div>
        )}

        {currentView === 'routine' && (
          <div className="container" style={{ padding: '4rem 0' }}>
            <RoutineBuilder />
          </div>
        )}
      </main>

      <CartDrawer
        onCheckout={() => handleNavigate('cart-view')}
        onExploreShop={() => handleNavigate('shop')}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MarketplaceProvider>
      <MainContent />
    </MarketplaceProvider>
  );
};

export default App;
