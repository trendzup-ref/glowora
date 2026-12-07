import React from 'react';
import { Product } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';

interface ProductCardProps {
  product: Product;
  onSelectProduct?: (product: Product) => void;
  onBrandClick?: (brandId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onBrandClick
}) => {
  const { wishlist, toggleWishlist, addToCart } = useMarketplace();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <article className="product-marketplace-card">
      <div 
        className="product-img-box" 
        onClick={() => onSelectProduct?.(product)}
        role="button"
        tabIndex={0}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        
        {product.discount && (
          <span className="product-tag-discount">{product.discount}</span>
        )}

        <button
          type="button"
          className="product-wishlist-icon"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          {isWishlisted ? '❤️' : '♡'}
        </button>
      </div>

      <div className="product-info-box">
        <button
          type="button"
          className="product-brand-tag"
          onClick={(e) => {
            e.stopPropagation();
            onBrandClick?.(product.brandId);
          }}
        >
          {product.brandName}
        </button>

        <h4 
          className="product-title-h4"
          onClick={() => onSelectProduct?.(product)}
        >
          {product.name}
        </h4>

        <div className="product-rating-row">
          <span className="rating-stars">★ {product.rating.toFixed(1)}</span>
          <span className="reviews-count">({product.reviewsCount})</span>
        </div>

        <div className="product-price-row">
          <div className="price-stack">
            <span className="current-price">${product.price}.00</span>
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice}.00</span>
            )}
          </div>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product)}
          >
            + Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
};
