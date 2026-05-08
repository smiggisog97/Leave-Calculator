import { useState } from 'react';
import { useLeave } from '../context/LeaveContext';
import PinModal from './PinModal';

const TYPES = ['annual', 'casual', 'sick'];

export default function Settings() {
  const { leaves, remaining, updateLeave } = useLeave();
  const [locked, setLocked] = useState(true);
  const [showPin, setShowPin] = useState(false);
  const fmt = n => Math.round(n * 10) / 10;

  const inputStyle = (extra = {}) => ({
    textAlign: 'center', borderRadius: 9999, padding: '7px 10px', fontSize: 14,
    opacity: locked ? 0.4 : 1,
    cursor: locked ? 'not-allowed' : 'text',
    pointerEvents: locked ? 'none' : 'auto',
    ...extra,
  });

  return (
    <>
      {showPin && (
        <PinModal
          onSuccess={() => { setShowPin(false); setLocked(false); }}
          onCancel={() => setShowPin(false)}
        />
      )}

      <div style={{ background: 'transparent', border: '1px solid #1A1A1A', overflow: 'hidden' }}>

        {/* Header */}
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid #1A1A1A',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>Entitlements</div>
            <div style={{ fontSize: 14, color: '#5A574E', marginTop: 2 }}>Adjust entitlement, carry-forward, and used days</div>
          </div>
          {locked && (
            <button onClick={() => setShowPin(true)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '7px 16px', borderRadius: 9999,
              border: '1px solid rgba(26,26,26,0.2)', background: 'transparent',
              fontSize: 12, fontWeight: 500, color: '#5A574E', cursor: 'pointer',
              transition: 'border-color 0.2s, color 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#1A1A1A'; e.currentTarget.style.color = '#1A1A1A'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(26,26,26,0.2)'; e.currentTarget.style.color = '#5A574E'; }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="0"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              Unlock to edit
            </button>
          )}
        </div>

        {/* Column headers */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 100px 100px 100px 100px',
          padding: '10px 24px',
          background: 'transparent', borderBottom: '1px solid rgba(26,26,26,0.12)',
          fontSize: 12, fontWeight: 600, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: '#5A574E', gap: 10,
        }}>
          <span>Type</span>
          <span style={{ textAlign: 'center' }}>Entitlement</span>
          <span style={{ textAlign: 'center' }}>Carry-fwd</span>
          <span style={{ textAlign: 'center' }}>Used</span>
          <span style={{ textAlign: 'center' }}>Remaining</span>
        </div>

        {TYPES.map((t, idx) => {
          const s = leaves[t];
          return (
            <div key={t} style={{
              display: 'grid', gridTemplateColumns: '1fr 100px 100px 100px 100px',
              padding: '14px 24px', gap: 10, alignItems: 'center',
              borderBottom: idx < TYPES.length - 1 ? '1px solid rgba(26,26,26,0.1)' : 'none',
            }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: '#1A1A1A' }}>{s.label}</div>
              </div>
              <input
                type="number" min="0" step="1"
                value={s.entitlement}
                onChange={e => updateLeave(t, 'entitlement', +e.target.value)}
                disabled={locked}
                style={inputStyle()}
              />
              <input
                type="number" min="0" step="0.5"
                value={s.carry}
                onChange={e => updateLeave(t, 'carry', +e.target.value)}
                disabled={locked}
                style={inputStyle()}
              />
              <input
                type="number" min="0" step="0.5"
                value={s.used}
                onChange={e => updateLeave(t, 'used', +e.target.value)}
                disabled={locked}
                style={inputStyle()}
              />
              <div style={{
                textAlign: 'center', fontSize: 14, fontWeight: 500,
                color: '#1A1A1A', fontFamily: "'Bitter', Georgia, serif",
              }}>
                {fmt(remaining(t))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
