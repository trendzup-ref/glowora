import React from 'react';
import { Brand } from '../types';

interface BrandShowcaseProps {
  brands: Brand[];
  onSelectBrand: (brandId: string) => void;
}

export const BrandShowcase: React.FC<BrandShowcaseProps> = ({ brands, onSelectBrand }) => {
  return (
    <section className="section-trending-brands">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Authorized Brand Partners</span>
            <h2 className="section-title">Trending Global Brands</h2>
            <p className="section-subtext">Direct from certified global beauty houses and clinical dermatologists.</p>
          </div>
        </div>

        <div className="brands-showcase-grid">
          {brands.map(brand => (
            <div
              key={brand.id}
              className="brand-partner-card"
              onClick={() => onSelectBrand(brand.id)}
              role="button"
              tabIndex={0}
            >
              <img
                src={brand.heroImage}
                alt={brand.name}
                className="brand-card-cover"
                loading="lazy"
              />
              <div className="brand-card-overlay">
                <span className="brand-origin-badge">{brand.country}</span>
                <h3 className="brand-card-name">{brand.name}</h3>
                <p className="brand-card-tagline">{brand.tagline}</p>
                <div className="brand-card-action">
                  <span>Explore Storefront ({brand.productCount} Formulations) →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
