import { useState, useEffect, useRef } from 'react';

const PIN = '80355';
const SESSION_KEY = 'leave_unlocked';

export default function PinGate({ children }) {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1');
  const [digits, setDigits] = useState(['', '', '', '', '']);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const refs = [useRef(), useRef(), useRef(), useRef(), useRef()];

  useEffect(() => {
    if (!unlocked) setTimeout(() => refs[0].current?.focus(), 80);
  }, [unlocked]);

  if (unlocked) return children;

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    setError(false);
    if (val && i < 4) refs[i + 1].current?.focus();
    if (next.every(d => d !== '') && i === 4) attempt(next);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      refs[i - 1].current?.focus();
    }
    if (e.key === 'Enter') attempt(digits);
  };

  const attempt = (d = digits) => {
    if (d.join('') === PIN) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setUnlocked(true);
    } else {
      setError(true);
      setShake(true);
      setDigits(['', '', '', '', '']);
      setTimeout(() => { setShake(false); refs[0].current?.focus(); }, 520);
    }
  };

  return (
    <div style={{
      border: '1px solid #1A1A1A',
      padding: '56px 32px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24,
      textAlign: 'center', background: 'transparent',
    }}>

      {/* Lock icon */}
      <div style={{
        width: 44, height: 44, border: '1px solid rgba(26,26,26,0.18)',
        borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
          <rect x="3" y="11" width="18" height="11" rx="0"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>

      <div>
        <div style={{ fontSize: 14, fontWeight: 500, color: '#1A1A1A', marginBottom: 6 }}>
          Manage access is protected
        </div>
        <div style={{ fontSize: 13, color: '#9A9690' }}>
          Enter PIN to add, remove, or change entries
        </div>
      </div>

      {/* 5-digit PIN boxes */}
      <div style={{
        display: 'flex', gap: 10,
        animation: shake ? 'pinShake 0.45s cubic-bezier(0.36,0.07,0.19,0.97)' : 'none',
      }}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={refs[i]}
            type="password"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={e => handleChange(i, e.target.value)}
            onKeyDown={e => handleKeyDown(i, e)}
            style={{
              width: 48, height: 54,
              textAlign: 'center', fontSize: 20,
              border: `1px solid ${error ? 'rgba(200,0,0,0.4)' : '#1A1A1A'}`,
              borderRadius: 0, background: 'transparent',
              color: '#1A1A1A', outline: 'none',
              caretColor: 'transparent',
              padding: 0,
              transition: 'border-color 0.2s',
              fontFamily: "'Bitter', Georgia, serif",
            }}
          />
        ))}
      </div>

      {error && (
        <div style={{ fontSize: 12, color: 'rgba(180,0,0,0.7)', letterSpacing: '0.04em' }}>
          Incorrect PIN
        </div>
      )}

      <button onClick={() => attempt()} style={{
        padding: '10px 32px', background: '#1A1A1A', color: '#fff',
        border: 'none', borderRadius: 9999, fontSize: 13, fontWeight: 500,
        cursor: 'pointer', letterSpacing: '0.02em',
        transition: 'opacity 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        Unlock
      </button>

      <style>{`
        @keyframes pinShake {
          10%, 90% { transform: translateX(-3px); }
          20%, 80% { transform: translateX(4px); }
          30%, 50%, 70% { transform: translateX(-5px); }
          40%, 60% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  );
}
