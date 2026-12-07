import React, { useState } from 'react';
import { SkinType, SkinConcern } from '../types';

interface SkinQuizProps {
  onComplete: (result: { skinType: SkinType; concerns: SkinConcern[]; barrierScore: number }) => void;
}

export const SkinQuiz: React.FC<SkinQuizProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [feelAfterCleansing, setFeelAfterCleansing] = useState<string>('');
  const [middayShine, setMiddayShine] = useState<string>('');
  const [selectedConcerns, setSelectedConcerns] = useState<SkinConcern[]>([]);

  const concernsList: SkinConcern[] = [
    'Acne & Blemishes',
    'Dryness & Dehydration',
    'Pigmentation & Dark Spots',
    'Uneven Tone',
    'Dullness',
    'Sensitive & Redness',
    'Fine Lines & Wrinkles'
  ];

  const handleToggleConcern = (concern: SkinConcern) => {
    setSelectedConcerns(prev =>
      prev.includes(concern) ? prev.filter(c => c !== concern) : [...prev, concern]
    );
  };

  const handleCalculate = () => {
    let diagnosedType: SkinType = 'Combination';
    if (feelAfterCleansing === 'tight' && middayShine === 'never') {
      diagnosedType = 'Dry';
    } else if (feelAfterCleansing === 'comfortable' && middayShine === 'allover') {
      diagnosedType = 'Oily';
    } else if (feelAfterCleansing === 'irritated') {
      diagnosedType = 'Sensitive';
    }

    onComplete({
      skinType: diagnosedType,
      concerns: selectedConcerns.length > 0 ? selectedConcerns : ['Dryness & Dehydration'],
      barrierScore: diagnosedType === 'Sensitive' ? 62 : 82
    });
  };

  return (
    <div className="card-elevated" style={{ padding: 'clamp(2rem, 5vw, 4rem)', maxWidth: '780px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <span className="eyebrow" style={{ margin: 0 }}>Glowora Skin Diagnostic Lab</span>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-muted-rose)' }}>Step {step} of 3</span>
      </div>

      {step === 1 && (
        <div>
          <h3 style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>How does your skin feel 30 minutes after washing?</h3>
          <p style={{ color: 'var(--color-muted-brown)', marginBottom: '2rem' }}>
            Without applying any toners, serums, or moisturizers.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { id: 'tight', label: 'Tight, flaky, or uncomfortable', type: 'Dry indicator' },
              { id: 'comfortable', label: 'Smooth and balanced with slight natural oil', type: 'Balanced indicator' },
              { id: 'tzone', label: 'Oily on the nose and forehead, but normal/dry on cheeks', type: 'Combination indicator' },
              { id: 'irritated', label: 'Stinging, red, or easily sensitized', type: 'Sensitive indicator' }
            ].map(opt => (
              <button
                key={opt.id}
                type="button"
                className={`btn btn-secondary ${feelAfterCleansing === opt.id ? 'active' : ''}`}
                style={{
                  padding: '1.2rem 1.6rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  textAlign: 'left',
                  borderColor: feelAfterCleansing === opt.id ? 'var(--color-deep-espresso)' : 'var(--color-warm-beige)'
                }}
                onClick={() => setFeelAfterCleansing(opt.id)}
              >
                <span style={{ fontWeight: 600 }}>{opt.label}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-brown)' }}>{opt.type}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem', textAlign: 'right' }}>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!feelAfterCleansing}
              onClick={() => setStep(2)}
            >
              Continue to Step 2 →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3 style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>How does your skin behave by midday?</h3>
          <p style={{ color: 'var(--color-muted-brown)', marginBottom: '2rem' }}>
            Midday sebum production is a critical clinical indicator of moisture balance.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { id: 'allover', label: 'Visible shine across entire face; requires blotting' },
              { id: 'tzone', label: 'Noticeable shine across T-Zone only' },
              { id: 'never', label: 'Feels dry or tight; absorbs cream instantly' },
              { id: 'reactive', label: 'Prone to flushing, patchy redness, or warm spots' }
            ].map(opt => (
              <button
                key={opt.id}
                type="button"
                className={`btn btn-secondary ${middayShine === opt.id ? 'active' : ''}`}
                style={{
                  padding: '1.2rem 1.6rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderColor: middayShine === opt.id ? 'var(--color-deep-espresso)' : 'var(--color-warm-beige)'
                }}
                onClick={() => setMiddayShine(opt.id)}
              >
                <span style={{ fontWeight: 600 }}>{opt.label}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
              ← Back
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!middayShine}
              onClick={() => setStep(3)}
            >
              Continue to Step 3 →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3 style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>Select your primary skin targets</h3>
          <p style={{ color: 'var(--color-muted-brown)', marginBottom: '2rem' }}>
            Select 1 to 3 targets to tailor cross-brand active formulations.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
            {concernsList.map(concern => (
              <button
                key={concern}
                type="button"
                className={`btn btn-secondary ${selectedConcerns.includes(concern) ? 'active' : ''}`}
                style={{
                  padding: '1rem',
                  borderColor: selectedConcerns.includes(concern) ? 'var(--color-muted-rose)' : 'var(--color-warm-beige)',
                  background: selectedConcerns.includes(concern) ? 'var(--color-soft-peach)' : 'var(--color-white)'
                }}
                onClick={() => handleToggleConcern(concern)}
              >
                {selectedConcerns.includes(concern) ? '✓ ' : '+ '} {concern}
              </button>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setStep(2)}>
              ← Back
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={selectedConcerns.length === 0}
              onClick={handleCalculate}
            >
              Generate Personalized Dossier →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
