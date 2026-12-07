import React, { useState } from 'react';
import { Product } from '../types';

interface RoutineStep {
  step: string;
  category: string;
  brandName: string;
  productName: string;
  duration: string;
  purpose: string;
}

const DEFAULT_AM: RoutineStep[] = [
  { step: 'Step 1: Cleanse', category: 'Cleanser', brandName: 'COSRX', productName: 'Low pH Good Morning Gel Cleanser', duration: '60s', purpose: 'Gently dislodge overnight sebum without stripping moisture mantle' },
  { step: 'Step 2: Hydrate & Prep', category: 'Toner', brandName: 'Klairs', productName: 'Supple Preparation Unscented Toner', duration: '30s', purpose: 'Prime intercellular lipid matrix with lipid phyto-extracts' },
  { step: 'Step 3: Nourish', category: 'Serum', brandName: 'Vilvah Store', productName: 'Milk Drops Bio-Retinol Barrier Serum', duration: '45s', purpose: 'Infuse goat milk lipids and plant bakuchiol for antioxidant shield' },
  { step: 'Step 4: Seal', category: 'Moisturizer', brandName: 'Dr. Jart+', productName: 'Ceramidin™ Skin Barrier Moisturizing Cream', duration: '30s', purpose: 'Fortify trans-epidermal moisture seal against pollution' },
  { step: 'Step 5: Protect', category: 'Sunscreen', brandName: 'Beauty of Joseon', productName: 'Relief Sun : Rice + Probiotics SPF50+', duration: '60s', purpose: 'Broad-spectrum UV protection with fermented grain nourishment' }
];

const DEFAULT_PM: RoutineStep[] = [
  { step: 'Step 1: Double Cleanse', category: 'Cleanser', brandName: 'Beauty of Joseon', productName: 'Ginseng Cleansing Oil + COSRX Gel', duration: '120s', purpose: 'Melt waterproof SPF, particulate matter, and sebum' },
  { step: 'Step 2: Chemical Exfoliation', category: 'Treatment Serum', brandName: 'Paula’s Choice', productName: 'Skin Perfecting 2% BHA Liquid Exfoliant', duration: '60s', purpose: 'Deep pore unclogging and cellular turnover stimulation' },
  { step: 'Step 3: Replenish', category: 'Essence', brandName: 'COSRX', productName: 'Advanced Snail 96 Mucin Power Essence', duration: '45s', purpose: 'Intense dermal hydration with 96.3% snail secretion filtrate' },
  { step: 'Step 4: Overnight Barrier', category: 'Night Care', brandName: 'Laneige', productName: 'Lip Sleeping Mask Intense Berry + Ceramide Coat', duration: '60s', purpose: 'Continuous 8-hour antioxidant and hydration replenishment' }
];

export const RoutineBuilder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'am' | 'pm'>('am');
  const [steps, setSteps] = useState<RoutineStep[]>(DEFAULT_AM);

  const switchTab = (tab: 'am' | 'pm') => {
    setActiveTab(tab);
    setSteps(tab === 'am' ? DEFAULT_AM : DEFAULT_PM);
  };

  return (
    <div className="card-elevated" style={{ padding: 'clamp(2rem, 5vw, 4rem)', maxWidth: '960px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span className="eyebrow">Smart Molecular Sequencing</span>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>Multi-Brand Routine Sequencer</h2>
        <p style={{ color: 'var(--color-muted-brown)', maxWidth: '640px', margin: '0 auto' }}>
          Organize your routine across authentic global brands in order of molecular weight. Prevents active ingredient clashes automatically.
        </p>

        {/* Tab Switcher */}
        <div style={{ display: 'inline-flex', background: 'var(--color-cream)', border: '1px solid var(--color-warm-beige)', borderRadius: 'var(--radius-pill)', padding: '0.3rem', marginTop: '2rem' }}>
          <button
            type="button"
            className="btn"
            style={{
              padding: '0.65rem 1.6rem',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'am' ? 'var(--color-white)' : 'transparent',
              color: activeTab === 'am' ? 'var(--color-deep-espresso)' : 'var(--color-muted-brown)',
              fontWeight: activeTab === 'am' ? 700 : 500,
              boxShadow: activeTab === 'am' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none'
            }}
            onClick={() => switchTab('am')}
          >
            ☀️ Morning Shield (5 Steps)
          </button>
          <button
            type="button"
            className="btn"
            style={{
              padding: '0.65rem 1.6rem',
              borderRadius: 'var(--radius-pill)',
              background: activeTab === 'pm' ? 'var(--color-white)' : 'transparent',
              color: activeTab === 'pm' ? 'var(--color-deep-espresso)' : 'var(--color-muted-brown)',
              fontWeight: activeTab === 'pm' ? 700 : 500,
              boxShadow: activeTab === 'pm' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none'
            }}
            onClick={() => switchTab('pm')}
          >
            🌙 Evening Repair (4 Steps)
          </button>
        </div>
      </div>

      {/* Routine Steps Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {steps.map((item, index) => (
          <div
            key={item.step}
            style={{
              background: 'var(--color-white)',
              border: '1px solid var(--color-warm-beige)',
              borderRadius: 'var(--radius-sm)',
              padding: '1.4rem 1.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              position: 'relative'
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'var(--color-soft-peach)',
                color: 'var(--color-deep-espresso)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.95rem',
                flexShrink: 0
              }}
            >
              0{index + 1}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 800, color: 'var(--color-muted-rose)' }}>
                  {item.brandName} • {item.category}
                </span>
                <span style={{ fontSize: '0.75rem', background: 'var(--color-cream)', padding: '0.1rem 0.5rem', borderRadius: 'var(--radius-pill)', color: 'var(--color-muted-brown)' }}>
                  {item.duration}
                </span>
              </div>
              <h4 style={{ margin: 0, fontSize: '1.15rem' }}>{item.productName}</h4>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.86rem', color: 'var(--color-muted-brown)' }}>
                {item.purpose}
              </p>
            </div>

            <div style={{ flexShrink: 0 }}>
              <span className="badge badge-peach" style={{ fontSize: '0.75rem' }}>Optimal pH 5.5</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
