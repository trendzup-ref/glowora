import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';

interface DashboardPageProps {
  onNavigate: (view: string, filter?: Record<string, string>) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { user, wishlist, cart } = useMarketplace();
  const [activeTab, setActiveTab] = useState<string>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'profile', label: 'My Profile', icon: '👤' },
    { id: 'skin-profile', label: 'My Skin Profile', icon: '✨' },
    { id: 'orders', label: 'My Orders', icon: '📦' },
    { id: 'wishlist', label: 'My Wishlist', icon: '♡' },
    { id: 'routine', label: 'My Skincare Routine', icon: '🧴' },
    { id: 'recommendations', label: 'My Recommendations', icon: '🎯' },
    { id: 'reviews', label: 'My Reviews', icon: '⭐' },
    { id: 'settings', label: 'Account Settings', icon: '⚙️' }
  ];

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2.5rem', alignItems: 'start' }}>
        {/* Sidebar Navigation */}
        <aside style={{ background: 'var(--color-white)', border: '1px solid var(--color-warm-beige)', borderRadius: 'var(--radius-card)', padding: '1.8rem 1.2rem', boxShadow: 'var(--shadow-subtle)', position: 'sticky', top: '100px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1.2rem', borderBottom: '1px solid var(--color-warm-beige)', marginBottom: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-blush-pink), var(--color-soft-peach))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.2rem', color: 'var(--color-deep-brown)' }}>
              EV
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{user ? user.name : 'Elena Vance'}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-muted-rose)', fontWeight: 700 }}>Collective Member</div>
            </div>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {tabs.map(t => (
              <button
                key={t.id}
                type="button"
                className={'dash-tab-btn ' + (activeTab === t.id ? 'active' : '')}
                onClick={() => setActiveTab(t.id)}
              >
                <span className="dash-icon">{t.icon}</span> {t.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Tab Content */}
        <div>
          {/* Top Profile Summary Bar */}
          <div
            style={{
              background: 'linear-gradient(135deg, #F3DDE0 0%, #F6D8C8 100%)',
              borderRadius: 'var(--radius-modal)',
              padding: 'clamp(2rem, 5vw, 3rem)',
              border: '1px solid var(--color-warm-beige)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem',
              marginBottom: '2.5rem'
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: 'var(--color-deep-brown)', opacity: 0.8 }}>
                The Glow Sanctuary
              </span>
              <h1 style={{ fontSize: '2.6rem', margin: '0.3rem 0' }}>
                {user ? user.name : 'Elena Vance'}
              </h1>
              <p style={{ color: 'var(--color-deep-brown)', fontSize: '0.98rem', margin: 0 }}>
                Skin Diagnostic: <strong>{user ? user.skinType : 'Combination Dehydrated'}</strong> • Day 18 Streak 🔥
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
              <div style={{ background: 'var(--color-white)', padding: '1rem 1.6rem', borderRadius: 'var(--radius-card)', textAlign: 'center', boxShadow: 'var(--shadow-subtle)' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted-rose)', fontWeight: 800 }}>
                  Glow Score
                </div>
                <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--color-deep-brown)', lineHeight: 1.1 }}>
                  {user ? user.barrierScore : 82}<span style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--color-muted-brown)' }}>/100</span>
                </div>
              </div>
            </div>
          </div>

          {/* Overview Section */}
          {activeTab === 'overview' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem', marginBottom: '2.5rem' }}>
                <div className="card-elevated" style={{ padding: '1.5rem', cursor: 'pointer' }} onClick={() => setActiveTab('routine')}>
                  <div style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>🧴</div>
                  <h4 style={{ margin: '0 0 0.2rem' }}>Daily Regimen</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-muted-brown)' }}>5 AM • 4 PM steps active</p>
                </div>
                <div className="card-elevated" style={{ padding: '1.5rem', cursor: 'pointer' }} onClick={() => setActiveTab('orders')}>
                  <div style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>📦</div>
                  <h4 style={{ margin: '0 0 0.2rem' }}>Orders</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-muted-brown)' }}>2 verified deliveries</p>
                </div>
                <div className="card-elevated" style={{ padding: '1.5rem', cursor: 'pointer' }} onClick={() => setActiveTab('wishlist')}>
                  <div style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>♡</div>
                  <h4 style={{ margin: '0 0 0.2rem' }}>Wishlist</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-muted-brown)' }}>{wishlist.length} formulations saved</p>
                </div>
              </div>

              {/* Today's Checklist */}
              <div className="card-elevated" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem' }}>☀️ Today's Regimen Checklist</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {[
                    { step: 'Cleanser', name: 'COSRX Low pH Good Morning Gel', done: true },
                    { step: 'Toner', name: 'Klairs Supple Preparation Toner', done: true },
                    { step: 'Serum', name: 'COSRX Advanced Snail 96 Mucin', done: true },
                    { step: 'Moisturizer', name: 'Laneige Water Bank Blue Hyaluronic Cream', done: false },
                    { step: 'Sunscreen', name: 'Beauty of Joseon Relief Sun SPF 50+', done: false }
                  ].map(item => (
                    <label key={item.step} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)', background: item.done ? 'var(--color-cream)' : 'var(--color-white)', border: '1px solid var(--color-warm-beige)', cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked={item.done} style={{ accentColor: 'var(--color-deep-brown)', width: '18px', height: '18px' }} />
                      <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--color-muted-rose)', fontWeight: 800, minWidth: '70px' }}>{item.step}</span>
                      <span style={{ fontSize: '0.92rem', fontWeight: 600, textDecoration: item.done ? 'line-through' : 'none' }}>{item.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Profile Section */}
          {activeTab === 'profile' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">User Profile</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Account Details</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Name</label>
                  <div style={{ fontWeight: 600 }}>{user ? user.name : 'Elena Vance'}</div>
                </div>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-muted-rose)', display: 'block', marginBottom: '0.3rem' }}>Email</label>
                  <div style={{ fontWeight: 600 }}>{user ? user.email : 'elena.vance@example.com'}</div>
                </div>
              </div>
            </div>
          )}

          {/* Skin Profile */}
          {activeTab === 'skin-profile' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">Dermal Biomarkers</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>My Skin Profile</h2>
              <p style={{ color: 'var(--color-muted-brown)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Diagnosed Type: <strong>{user ? user.skinType : 'Combination Dehydrated'}</strong> with an acid mantle score of 82/100.
              </p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('quiz')}>
                Retake Diagnostic 🔄
              </button>
            </div>
          )}

          {/* Orders */}
          {activeTab === 'orders' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">Dispatches</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Recent Marketplace Orders</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ border: '1px solid var(--color-warm-beige)', padding: '1.2rem', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 700 }}>
                    <span>Order #GW-98421</span>
                    <span style={{ color: '#34A853' }}>✓ Delivered</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--color-muted-brown)' }}>
                    COSRX Advanced Snail 96 Mucin + Laneige Water Bank Cream ($64.00)
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Wishlist */}
          {activeTab === 'wishlist' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">Saved Items</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>My Wishlist ({wishlist.length})</h2>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('shop')}>
                Explore Marketplace Formulations →
              </button>
            </div>
          )}

          {/* Routine */}
          {activeTab === 'routine' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">Routine Studio</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Regimen Sequencer</h2>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('routine')}>
                Open Interactive Routine Builder →
              </button>
            </div>
          )}

          {/* Recommendations */}
          {activeTab === 'recommendations' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">Dossier</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Matching Formulations</h2>
              <p style={{ color: 'var(--color-muted-brown)', marginBottom: '1.5rem' }}>
                Curated 4-step routine tailored for {user ? user.skinType : 'Combination'} skin.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('shop', { concern: 'Dryness & Dehydration' })}>
                Explore Curated Formulations →
              </button>
            </div>
          )}

          {/* Reviews */}
          {activeTab === 'reviews' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">Customer Care</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>My Submitted Reviews</h2>
              <p style={{ color: 'var(--color-muted-brown)' }}>2 verified buyer reviews on file.</p>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div className="card-elevated" style={{ padding: '2.5rem' }}>
              <span className="eyebrow">Preferences</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Account Settings</h2>
              <p style={{ color: 'var(--color-muted-brown)', marginBottom: '1.5rem' }}>
                Manage default delivery addresses and notification preferences.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => alert('Settings updated')}>
                Save Preferences
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
