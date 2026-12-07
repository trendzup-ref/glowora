import React, { useState } from 'react';

interface ActiveIngredient {
  id: string;
  name: string;
  category: string;
  brandRepresentative: string;
}

const ACTIVES_LIST: ActiveIngredient[] = [
  { id: 'retinol', name: 'Retinol (Vitamin A)', category: 'Cellular Turnover', brandRepresentative: 'Paula’s Choice' },
  { id: 'vitc', name: 'L-Ascorbic Acid (Vitamin C)', category: 'Antioxidant & Brightening', brandRepresentative: 'Klairs' },
  { id: 'niacinamide', name: 'Niacinamide 10% (Vitamin B3)', category: 'Sebum & Barrier', brandRepresentative: 'The Ordinary' },
  { id: 'bha', name: 'Salicylic Acid 2% (BHA)', category: 'Pore Clarifying Exfoliant', brandRepresentative: 'Paula’s Choice' },
  { id: 'aha', name: 'Glycolic / Lactic Acid (AHA)', category: 'Surface Texture Exfoliant', brandRepresentative: 'COSRX' },
  { id: 'hyaluronic', name: 'Multi-Molecular Hyaluronic Acid', category: 'Deep Hydration', brandRepresentative: 'Vilvah Store' },
  { id: 'ceramides', name: 'Ceramides Complex (NP, AP, EOP)', category: 'Barrier Lipid Restorer', brandRepresentative: 'Dr. Jart+' },
  { id: 'centella', name: 'Centella Asiatica (Cica / Madecassoside)', category: 'Soothing Anti-Inflammatory', brandRepresentative: 'Beauty of Joseon' }
];

export const IngredientChecker: React.FC = () => {
  const [selectedActives, setSelectedActives] = useState<string[]>(['retinol', 'bha']);

  const toggleActive = (id: string) => {
    setSelectedActives(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const getAnalysis = () => {
    const hasRetinol = selectedActives.includes('retinol');
    const hasBHA = selectedActives.includes('bha');
    const hasAHA = selectedActives.includes('aha');
    const hasVitC = selectedActives.includes('vitc');
    const hasNiacinamide = selectedActives.includes('niacinamide');
    const hasCeramides = selectedActives.includes('ceramides');
    const hasCentella = selectedActives.includes('centella');

    // Retinol + Exfoliating Acids conflict
    if (hasRetinol && (hasBHA || hasAHA)) {
      return {
        status: 'conflict' as const,
        title: '⚠️ High Risk: Active Barrier Overload (Conflict)',
        message:
          'Combining Retinol with direct exfoliating acids (BHA or AHA) in the same routine over-stresses cell turnover, strips lipids, and frequently triggers stinging and micro-tears.',
        recommendation:
          'Separate by day: Use Paula’s Choice 2% BHA on Monday/Thursday evenings, and Retinol on Tuesday/Friday evenings. Layer Dr. Jart+ Ceramides to repair the moisture mantle.'
      };
    }

    // Pure Vitamin C + Exfoliating Acids caution
    if (hasVitC && (hasBHA || hasAHA)) {
      return {
        status: 'caution' as const,
        title: '⚡ Moderate Caution: Potential Acidity Sensitivity',
        message:
          'Both low-pH pure Vitamin C and direct chemical acids exfoliate the epidermis. Stacking them simultaneously can cause redness for sensitive barriers.',
        recommendation:
          'Apply L-Ascorbic Acid in the AM underneath sunscreen, and reserve your BHA or AHA for your evening routine.'
      };
    }

    // High compatibility
    if ((hasCeramides || hasCentella) && (hasRetinol || hasBHA || hasVitC)) {
      return {
        status: 'safe' as const,
        title: '✨ Exceptional Synergy: Barrier Support Protocol',
        message:
          'Your active potent compound is balanced by clinical barrier replenishers (Ceramides or Centella), preventing trans-epidermal water loss and soothing inflammation.',
        recommendation:
          'Ideal combination. Apply active first on dry skin, wait 2 minutes, then seal with Ceramide or Centella cream.'
      };
    }

    return {
      status: 'safe' as const,
      title: '✓ Safe & Well-Tolerated Combination',
      message: 'No hazardous biochemical interactions detected between the selected active ingredients.',
      recommendation: 'Apply from thinnest to thickest consistency for maximum dermal penetration.'
    };
  };

  const analysis = getAnalysis();

  return (
    <div className="card-elevated" style={{ padding: 'clamp(2rem, 5vw, 4rem)', maxWidth: '960px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span className="eyebrow">Biochemical Compatibility Engine</span>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>Clinical Ingredient Lab</h2>
        <p style={{ color: 'var(--color-muted-brown)', maxWidth: '640px', margin: '0 auto' }}>
          Select 2 or more active compounds from your routine to analyze molecular collisions, pH conflicts, and barrier safety.
        </p>
      </div>

      {/* Actives Picker */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
        {ACTIVES_LIST.map(active => {
          const isSelected = selectedActives.includes(active.id);
          return (
            <button
              key={active.id}
              type="button"
              className={`btn btn-secondary ${isSelected ? 'active' : ''}`}
              style={{
                padding: '1rem 1.2rem',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.3rem',
                background: isSelected ? 'var(--color-white)' : 'var(--color-cream)',
                borderColor: isSelected ? 'var(--color-deep-espresso)' : 'var(--color-warm-beige)',
                boxShadow: isSelected ? '0 4px 12px rgba(56, 40, 36, 0.08)' : 'none'
              }}
              onClick={() => toggleActive(active.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{active.name}</span>
                <span>{isSelected ? '✓' : '+'}</span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-rose)' }}>{active.brandRepresentative}</span>
            </button>
          );
        })}
      </div>

      {/* Analysis Output Box */}
      <div
        style={{
          padding: '2rem 2.4rem',
          borderRadius: 'var(--radius-modal)',
          border: '1px solid',
          borderColor:
            analysis.status === 'conflict'
              ? '#D9534F'
              : analysis.status === 'caution'
              ? '#F0AD4E'
              : 'var(--color-muted-rose)',
          background:
            analysis.status === 'conflict'
              ? '#FDF2F2'
              : analysis.status === 'caution'
              ? '#FEF9F0'
              : 'var(--color-cream)'
        }}
      >
        <h4 style={{ fontSize: '1.35rem', marginBottom: '0.6rem', color: 'var(--color-deep-espresso)' }}>
          {analysis.title}
        </h4>
        <p style={{ lineHeight: 1.6, marginBottom: '1.2rem', color: 'var(--color-deep-espresso)' }}>
          {analysis.message}
        </p>
        <div style={{ background: 'var(--color-white)', padding: '1rem 1.4rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-warm-beige)' }}>
          <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted-rose)' }}>
            Dermatologist Recommendation:
          </strong>
          <p style={{ margin: '0.3rem 0 0', fontSize: '0.92rem', lineHeight: 1.5 }}>
            {analysis.recommendation}
          </p>
        </div>
      </div>
    </div>
  );
};
