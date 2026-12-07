import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';

interface CartDrawerProps {
  onCheckout: () => void;
  onExploreShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onCheckout, onExploreShop }) => {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    freeShippingRemaining
  } = useMarketplace();

  if (!isCartOpen) return null;

  const progressPercent = Math.min(100, Math.round((cartSubtotal / 65) * 100));

  return (
    <>
      <div 
        className="cart-drawer-backdrop open" 
        onClick={closeCart}
        role="presentation"
      />
      <aside className="cart-drawer open" aria-label="Shopping Bag Drawer">
        {/* Header */}
        <div className="cart-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <h3 style={{ fontSize: '1.35rem', margin: 0 }}>Your Shopping Bag</h3>
            <span className="cart-count-badge" style={{ position: 'static' }}>
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button 
            type="button"
            onClick={closeCart}
            style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: 'var(--color-deep-espresso)' }}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Free Gift / Shipping Progress Bar */}
        <div style={{ padding: '1rem 1.6rem', background: 'var(--color-soft-peach)', borderBottom: '1px solid var(--color-warm-beige)' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-deep-espresso)', marginBottom: '0.5rem' }}>
            {freeShippingRemaining === 0 ? (
              '✨ You unlocked Complimentary K-Beauty Minis + Free Express Shipping!'
            ) : (
              `Add $${freeShippingRemaining}.00 more to unlock a Complimentary K-Beauty Mini ($18 Value)`
            )}
          </div>
          <div style={{ width: '100%', height: '6px', background: 'var(--color-white)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
            <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--color-muted-rose)', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* Body */}
        <div className="cart-body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🛍️</div>
              <h4 style={{ marginBottom: '0.5rem' }}>Your shopping bag is empty</h4>
              <p style={{ color: 'var(--color-muted-brown)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Discover certified Korean & clinical skincare from authorized brands.
              </p>
              <button 
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  closeCart();
                  onExploreShop();
                }}
              >
                Explore Marketplace
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="cart-item-row">
                  <img src={product.image} alt={product.name} className="cart-item-thumb" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-muted-rose)', fontWeight: 800 }}>
                      {product.brandName}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {product.name}
                    </div>
                    <div style={{ fontWeight: 800, color: 'var(--color-deep-espresso)', marginTop: '0.2rem' }}>
                      ${product.price}.00
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                      <div className="cart-qty-pill">
                        <button 
                          type="button" 
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span style={{ fontWeight: 700 }}>{quantity}</span>
                        <button 
                          type="button" 
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        style={{ background: 'none', border: 'none', color: 'var(--color-muted-brown)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
              <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--color-muted-brown)' }}>Estimated Subtotal:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-deep-espresso)' }}>${cartSubtotal}.00</span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginBottom: '0.8rem', justifyContent: 'center' }}
              onClick={() => {
                closeCart();
                onCheckout();
              }}
            >
              Proceed to Secure Checkout →
            </button>
            <div style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--color-muted-brown)' }}>
              100% Guaranteed Authentic Brands • Carbon-Neutral Fulfillment
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
