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
    textAlign: 'center', borderRadius: 0, padding: '7px 10px',
    fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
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

      <div style={{ background: 'transparent', border: '1px solid #1A1A1A', overflow: 'hidden', boxShadow: '4px 4px 0px 0px #1A1A1A' }}>

        {/* Header */}
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid #1A1A1A',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, color: '#1A1A1A', textTransform: 'uppercase', letterSpacing: '-0.01em' }}>Entitlements</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#5A574E', marginTop: 4 }}>Adjust entitlement, carry-forward, and used days</div>
          </div>
          {locked && (
            <button onClick={() => setShowPin(true)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '7px 16px', borderRadius: 9999,
              border: '1px solid #1A1A1A', background: 'transparent',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, fontWeight: 500, color: '#1A1A1A', cursor: 'pointer',
              boxShadow: '2px 2px 0px 0px #1A1A1A',
              transition: 'box-shadow 0.15s, transform 0.15s',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0px 0px 0px 0px #1A1A1A'; e.currentTarget.style.transform = 'translate(2px,2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '2px 2px 0px 0px #1A1A1A'; e.currentTarget.style.transform = 'translate(0,0)'; }}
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
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: '#9A9690', gap: 10,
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, flexShrink: 0 }}/>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>{s.label}</div>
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
                textAlign: 'center',
                fontFamily: "'Inter', sans-serif",
                fontSize: 16, fontWeight: 700, letterSpacing: '-0.02em',
                color: '#1A1A1A',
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
