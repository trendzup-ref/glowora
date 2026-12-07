import React, { useState, useMemo, useEffect } from 'react';
import { Product, Brand, SkinType, SkinConcern } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  products: Product[];
  brands: Brand[];
  initialBrand?: string;
  initialCategory?: string;
  initialConcern?: string;
  onSelectProduct: (product: Product) => void;
  onSelectBrand: (brandId: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  brands,
  initialBrand = 'all',
  initialCategory = 'all',
  initialConcern = 'all',
  onSelectProduct,
  onSelectBrand
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedConcern, setSelectedConcern] = useState<string>(initialConcern);
  const [selectedSkinType, setSelectedSkinType] = useState<string>('all');
  const [selectedPrice, setSelectedPrice] = useState<string>('all');
  const [selectedRating, setSelectedRating] = useState<string>('all');
  const [selectedIngredient, setSelectedIngredient] = useState<string>('all');
  const [selectedSort, setSelectedSort] = useState<string>('recommended');

  useEffect(() => {
    setSelectedBrand(initialBrand);
  }, [initialBrand]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSelectedConcern(initialConcern);
  }, [initialConcern]);

  const categories = [
    'All Categories',
    'Face Cleansers',
    'Serums & Essences',
    'Moisturizers',
    'Sunscreens (SPF)',
    'Toners & Mists',
    'Eye Care',
    'Lip Care',
    'Face Masks'
  ];

  const concerns: string[] = [
    'All Concerns',
    'Acne & Blemishes',
    'Dryness & Dehydration',
    'Pigmentation & Dark Spots',
    'Uneven Tone',
    'Dullness',
    'Sensitive & Redness',
    'Fine Lines & Wrinkles'
  ];

  const skinTypes: string[] = [
    'All Skin Types',
    'Dry',
    'Oily',
    'Combination',
    'Sensitive',
    'Normal'
  ];

  const ingredientsList = [
    'All Ingredients',
    'Niacinamide',
    'Hyaluronic Acid',
    'Ceramides',
    'Salicylic Acid (BHA)',
    'Snail Mucin',
    'Centella Asiatica',
    'Vitamin C'
  ];

  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.keyActives.some(a => a.name.toLowerCase().includes(q))
      );
    }

    // Brand filter
    if (selectedBrand && selectedBrand !== 'all') {
      list = list.filter(p => p.brandId === selectedBrand);
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'all' && selectedCategory !== 'All Categories') {
      list = list.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));
    }

    // Concern filter
    if (selectedConcern && selectedConcern !== 'all' && selectedConcern !== 'All Concerns') {
      list = list.filter(p => p.concerns.some(c => c.toLowerCase().includes(selectedConcern.toLowerCase())));
    }

    // Skin type filter
    if (selectedSkinType && selectedSkinType !== 'all' && selectedSkinType !== 'All Skin Types') {
      list = list.filter(p => p.skinTypes.some(t => t.toLowerCase().includes(selectedSkinType.toLowerCase())));
    }

    // Price range filter
    if (selectedPrice !== 'all') {
      if (selectedPrice === 'under-15') list = list.filter(p => p.price < 15);
      if (selectedPrice === '15-25') list = list.filter(p => p.price >= 15 && p.price <= 25);
      if (selectedPrice === '25-45') list = list.filter(p => p.price > 25 && p.price <= 45);
      if (selectedPrice === 'over-45') list = list.filter(p => p.price > 45);
    }

    // Rating filter
    if (selectedRating !== 'all') {
      const minR = parseFloat(selectedRating);
      list = list.filter(p => p.rating >= minR);
    }

    // Ingredient filter
    if (selectedIngredient !== 'all' && selectedIngredient !== 'All Ingredients') {
      const ing = selectedIngredient.toLowerCase();
      list = list.filter(p =>
        p.keyActives.some(a => a.name.toLowerCase().includes(ing)) ||
        p.fullIngredients.some(f => f.toLowerCase().includes(ing))
      );
    }

    // Sorting
    if (selectedSort === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (selectedSort === 'bestseller') {
      list.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));
    }

    return list;
  }, [products, searchQuery, selectedBrand, selectedCategory, selectedConcern, selectedSkinType, selectedPrice, selectedRating, selectedIngredient, selectedSort]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setSelectedCategory('all');
    setSelectedConcern('all');
    setSelectedSkinType('all');
    setSelectedPrice('all');
    setSelectedRating('all');
    setSelectedIngredient('all');
    setSelectedSort('recommended');
  };

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      {/* Editorial Header Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--color-cream) 0%, var(--color-soft-peach) 100%)',
          borderRadius: 'var(--radius-modal)',
          padding: 'clamp(2rem, 4vw, 3.2rem)',
          marginBottom: '2.5rem',
          border: '1px solid var(--color-warm-beige)'
        }}
      >
        <span className="eyebrow" style={{ color: 'var(--color-deep-brown)' }}>CURATED DERMAL FORMULARY</span>
        <h1 style={{ fontSize: '3rem', margin: '0.4rem 0 0.8rem' }}>Explore Skincare Formulations.</h1>
        <p style={{ color: 'var(--color-muted-brown)', maxWidth: '640px', fontSize: '1.05rem', margin: 0 }}>
          Discover authentic clinical, K-beauty, and botanical formulations from certified brand partners, rigorously tested for ingredient compatibility.
        </p>
      </div>

      {/* Search & Multi-Faceted Filters Controls */}
      <div
        style={{
          background: 'var(--color-white)',
          border: '1px solid var(--color-warm-beige)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          marginBottom: '2.5rem',
          boxShadow: 'var(--shadow-subtle)'
        }}
      >
        {/* Search Row & Sort */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div style={{ flex: 1, minWidth: '260px' }}>
            <input
              type="text"
              placeholder="Search product name, brand, category, or clinical active..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem 1.2rem',
                borderRadius: 'var(--radius-pill)',
                border: '1.5px solid var(--color-warm-beige)',
                fontFamily: 'inherit',
                fontSize: '0.92rem',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-deep-brown)', whiteSpace: 'nowrap' }}>
              Sort By:
            </label>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              style={{
                padding: '0.75rem 1.2rem',
                borderRadius: 'var(--radius-pill)',
                border: '1.5px solid var(--color-warm-beige)',
                fontFamily: 'inherit',
                fontSize: '0.88rem',
                background: 'var(--color-white)',
                cursor: 'pointer'
              }}
              aria-label="Sort products"
            >
              <option value="recommended">Recommended</option>
              <option value="bestseller">Best Selling</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Faceted Selectors Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '0.8rem' }}>
          {/* Brand */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Brand</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-warm-beige)', background: 'var(--color-cream)', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              <option value="all">All Brands ({brands.length})</option>
              {brands.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-warm-beige)', background: 'var(--color-cream)', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              {categories.map(c => (
                <option key={c} value={c === 'All Categories' ? 'all' : c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Skin Type */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Skin Type</label>
            <select
              value={selectedSkinType}
              onChange={(e) => setSelectedSkinType(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-warm-beige)', background: 'var(--color-cream)', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              {skinTypes.map(st => (
                <option key={st} value={st === 'All Skin Types' ? 'all' : st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Concern */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Concern</label>
            <select
              value={selectedConcern}
              onChange={(e) => setSelectedConcern(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-warm-beige)', background: 'var(--color-cream)', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              {concerns.map(c => (
                <option key={c} value={c === 'All Concerns' ? 'all' : c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Price</label>
            <select
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-warm-beige)', background: 'var(--color-cream)', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              <option value="all">Any Price</option>
              <option value="under-15">Under $15</option>
              <option value="15-25">$15 – $25</option>
              <option value="25-45">$25 – $45</option>
              <option value="over-45">$45+</option>
            </select>
          </div>

          {/* Rating */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Rating</label>
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-warm-beige)', background: 'var(--color-cream)', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              <option value="all">All Ratings</option>
              <option value="4.8">★ 4.8 & Above</option>
              <option value="4.5">★ 4.5 & Above</option>
            </select>
          </div>

          {/* Active Ingredient */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Ingredient</label>
            <select
              value={selectedIngredient}
              onChange={(e) => setSelectedIngredient(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-warm-beige)', background: 'var(--color-cream)', fontFamily: 'inherit', fontSize: '0.85rem' }}
            >
              {ingredientsList.map(ing => (
                <option key={ing} value={ing === 'All Ingredients' ? 'all' : ing}>{ing}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.2rem', paddingTop: '1rem', borderTop: '1px solid var(--color-warm-beige)', flexWrap: 'wrap', gap: '0.8rem' }}>
          <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-muted-brown)' }}>
            Showing {filteredProducts.length} Formulation{filteredProducts.length === 1 ? '' : 's'}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={resetFilters}
          >
            Reset All Filters
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 1rem', background: 'var(--color-white)', borderRadius: 'var(--radius-card)', border: '1px solid var(--color-warm-beige)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>No formulations matched your specific criteria.</h3>
          <p style={{ margin: '0 auto 1.5rem', maxWidth: '480px', color: 'var(--color-muted-brown)' }}>
            Try clearing search keywords or resetting faceted filters to explore other authorized formulations.
          </p>
          <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="product-marketplace-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onBrandClick={onSelectBrand}
            />
          ))}
        </div>
      )}
    </div>
  );
};
