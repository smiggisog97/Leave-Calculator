import { useState, useEffect, useRef } from 'react';

const PIN = '80355';

export default function PinModal({ onSuccess, onCancel }) {
  const [digits, setDigits] = useState(['', '', '', '', '']);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const refs = [useRef(), useRef(), useRef(), useRef(), useRef()];

  useEffect(() => {
    setTimeout(() => refs[0].current?.focus(), 60);
  }, []);

  const attempt = (d = digits) => {
    if (d.join('') === PIN) {
      onSuccess();
    } else {
      setError(true);
      setShake(true);
      setDigits(['', '', '', '', '']);
      setTimeout(() => { setShake(false); refs[0].current?.focus(); }, 520);
    }
  };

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
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs[i - 1].current?.focus();
    if (e.key === 'Enter') attempt();
    if (e.key === 'Escape') onCancel();
  };

  return (
    <>
      <div onClick={onCancel} style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(250,248,244,0.7)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}/>

      <div style={{
        position: 'fixed', zIndex: 201,
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        background: '#FAF8F4',
        border: '1px solid #1A1A1A',
        padding: '48px 40px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22,
        textAlign: 'center',
        minWidth: 320,
      }}>

        <div style={{
          width: 40, height: 40,
          border: '1px solid rgba(26,26,26,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
            <rect x="3" y="11" width="18" height="11" rx="0"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>

        <div>
          <div style={{ fontSize: 14, fontWeight: 500, color: '#1A1A1A', marginBottom: 5 }}>
            Enter PIN to continue
          </div>
          <div style={{ fontSize: 12, color: '#9A9690' }}>
            This action is protected
          </div>
        </div>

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
                border: `1px solid ${error ? 'rgba(180,0,0,0.4)' : '#1A1A1A'}`,
                background: 'transparent',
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
          <div style={{ fontSize: 12, color: 'rgba(180,0,0,0.7)', marginTop: -10 }}>
            Incorrect PIN
          </div>
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onCancel} style={{
            padding: '9px 24px', background: 'transparent',
            border: '1px solid rgba(26,26,26,0.2)', borderRadius: 9999,
            fontSize: 13, color: '#5A574E', cursor: 'pointer',
          }}>Cancel</button>
          <button onClick={() => attempt()} style={{
            padding: '9px 24px', background: '#1A1A1A', color: '#fff',
            border: 'none', borderRadius: 9999, fontSize: 13, fontWeight: 500,
            cursor: 'pointer', transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >Unlock</button>
        </div>

        <style>{`
          @keyframes pinShake {
            10%,90%{transform:translateX(-3px)}
            20%,80%{transform:translateX(4px)}
            30%,50%,70%{transform:translateX(-5px)}
            40%,60%{transform:translateX(5px)}
          }
        `}</style>
      </div>
    </>
  );
}
