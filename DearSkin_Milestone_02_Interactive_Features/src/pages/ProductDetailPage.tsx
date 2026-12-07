import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';

interface ProductDetailPageProps {
  product: Product;
  onBrandClick: (brandId: string) => void;
  onBackToShop: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBrandClick,
  onBackToShop
}) => {
  const { addToCart, wishlist, toggleWishlist } = useMarketplace();
  const isWishlisted = wishlist.includes(product.id);
  const [selectedSize, setSelectedSize] = useState<string>(product.volume || '50ml');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImage, setActiveImage] = useState<string>(product.image);

  useEffect(() => {
    setActiveImage(product.image);
    setSelectedSize(product.volume || '50ml');
    setQuantity(1);
  }, [product]);

  const galleryImages = [
    product.image,
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
  ];

  const sizes = ['30ml', '50ml', '100ml'];

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', fontSize: '0.85rem', color: 'var(--color-muted-brown)', marginBottom: '2.5rem' }}>
        <button type="button" onClick={onBackToShop} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>
          Marketplace Formulary
        </button>
        <span>/</span>
        <button type="button" onClick={() => onBrandClick(product.brandId)} style={{ background: 'none', border: 'none', color: 'var(--color-muted-rose)', fontWeight: 700, cursor: 'pointer', padding: 0 }}>
          {product.brandName}
        </button>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '4rem', alignItems: 'start' }}>
        {/* Product Image Gallery */}
        <div>
          <div style={{ position: 'relative', borderRadius: 'var(--radius-modal)', overflow: 'hidden', background: '#FAF4EE', border: '1px solid var(--color-warm-beige)', marginBottom: '1rem', height: '480px' }}>
            <img src={activeImage} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {product.discount && (
              <span className="product-tag-discount" style={{ top: '1.5rem', left: '1.5rem' }}>
                {product.discount}
              </span>
            )}
            <button
              type="button"
              className="product-wishlist-icon"
              style={{ top: '1.5rem', right: '1.5rem' }}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Wishlist"
            >
              {isWishlisted ? '❤️' : '♡'}
            </button>
          </div>
          {/* Thumbnails */}
          <div style={{ display: 'flex', gap: '0.8rem' }}>
            {galleryImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={product.name + ' view ' + (idx + 1)}
                onClick={() => setActiveImage(img)}
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: 'var(--radius-sm)',
                  border: activeImage === img ? '2px solid var(--color-deep-brown)' : '1px solid var(--color-warm-beige)',
                  cursor: 'pointer',
                  objectFit: 'cover'
                }}
              />
            ))}
          </div>
        </div>

        {/* Product Details & Actions */}
        <div>
          {/* Brand Tag & Rating */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
            <button
              type="button"
              onClick={() => onBrandClick(product.brandId)}
              style={{ background: 'none', border: 'none', padding: 0, fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--color-muted-rose)', letterSpacing: '0.12em', cursor: 'pointer' }}
            >
              {product.brandName} Official Storefront →
            </button>
            <span className="badge badge-peach">★ {product.rating} ({product.reviewsCount} Reviews)</span>
          </div>

          <h1 style={{ fontSize: '2.4rem', lineHeight: 1.2, marginBottom: '0.6rem' }}>{product.name}</h1>
          <p style={{ color: 'var(--color-muted-brown)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>{product.subtitle}</p>

          {/* Pricing */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.8rem' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-deep-brown)' }}>${product.price}.00 USD</span>
            {product.originalPrice && (
              <span style={{ fontSize: '1.3rem', textDecoration: 'line-through', color: 'var(--color-muted-brown)' }}>
                ${product.originalPrice}.00
              </span>
            )}
          </div>

          {/* Volume / Size Selector */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="eyebrow" style={{ marginBottom: '0.4rem' }}>Select Size</span>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {sizes.map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  style={{
                    padding: '0.5rem 1.2rem',
                    borderRadius: 'var(--radius-pill)',
                    border: '1.5px solid var(--color-warm-beige)',
                    background: selectedSize === s ? 'var(--color-soft-peach)' : 'var(--color-white)',
                    fontWeight: selectedSize === s ? 700 : 500,
                    cursor: 'pointer'
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector & Primary Actions */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--color-warm-beige)', borderRadius: 'var(--radius-pill)', background: 'var(--color-white)' }}>
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ padding: '0.4rem 0.8rem', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}
              >
                -
              </button>
              <span style={{ minWidth: '32px', textAlign: 'center', fontWeight: 700 }}>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                style={{ padding: '0.4rem 0.8rem', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1, padding: '1rem', minWidth: '180px' }}
              onClick={() => addToCart(product, quantity)}
            >
              Add to Shopping Bag →
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => toggleWishlist(product.id)}
            >
              {isWishlisted ? 'Saved ❤️' : 'Save ♡'}
            </button>
          </div>

          {/* Suitable Skin Types Badges */}
          <div style={{ background: 'var(--color-white)', border: '1px solid var(--color-warm-beige)', borderRadius: 'var(--radius-md)', padding: '1.2rem', marginBottom: '1.8rem' }}>
            <span className="eyebrow" style={{ marginBottom: '0.4rem' }}>Suitable Skin Types</span>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {product.skinTypes.map(st => (
                <span key={st} className="badge badge-peach">{st}</span>
              ))}
            </div>
          </div>

          {/* Clinical Actives */}
          <div style={{ borderTop: '1px solid var(--color-warm-beige)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}>Clinical Key Actives</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {product.keyActives.map(active => (
                <div
                  key={active.name}
                  style={{ background: 'var(--color-cream)', border: '1px solid var(--color-warm-beige)', padding: '0.5rem 0.9rem', borderRadius: 'var(--radius-pill)', fontSize: '0.85rem' }}
                >
                  <strong>{active.name}</strong> {active.percentage && '(' + active.percentage + ')'}: {active.benefit}
                </div>
              ))}
            </div>
          </div>

          {/* Application Ritual */}
          <div style={{ borderTop: '1px solid var(--color-warm-beige)', paddingTop: '1.5rem' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.6rem' }}>How to Use</h4>
            <p style={{ lineHeight: 1.6, fontSize: '0.92rem', color: 'var(--color-deep-brown)' }}>
              {product.howToUse}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
