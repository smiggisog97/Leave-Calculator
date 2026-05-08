import { useState } from 'react';
import { useLeave } from '../context/LeaveContext';
import PinModal from './PinModal';

export default function GmailPanel({ textareaRef }) {
  const { addLog } = useLeave();
  const [result, setResult] = useState('');
  const [showPin, setShowPin] = useState(false);

  const doImport = () => {
    const body = textareaRef.current?.value?.toLowerCase() || '';
    if (!body.trim()) return;

    let type = 'annual';
    if (body.includes('sick leave') || body.includes('medical leave') || body.includes('sick day')) type = 'sick';
    else if (body.includes('casual leave') || body.includes('casual day')) type = 'casual';

    let days = 1;
    const numMatch = body.match(/(\d+(?:\.\d+)?)\s*(?:working\s+)?day/);
    const wordMap = { one: 1, two: 2, three: 3, four: 4, five: 5, half: 0.5 };
    if (numMatch) { const n = parseFloat(numMatch[1]); if (n > 0 && n <= 30) days = n; }
    else { for (const [w, v] of Object.entries(wordMap)) { if (body.includes(w + ' day')) { days = v; break; } } }

    const today = new Date().toISOString().split('T')[0];
    addLog(type, days, today);

    const labels = { annual: 'Annual leave', casual: 'Casual leave', sick: 'Sick leave' };
    setResult(`Detected: ${days} day${days !== 1 ? 's' : ''} of ${labels[type]} — added successfully.`);
    if (textareaRef.current) textareaRef.current.value = '';
    setTimeout(() => setResult(''), 4000);
  };

  const handleImport = () => setShowPin(true);

  return (
    <>
      {showPin && (
        <PinModal
          onSuccess={() => { setShowPin(false); doImport(); }}
          onCancel={() => setShowPin(false)}
        />
      )}

      <div style={{ background: 'transparent', border: '1px solid #1A1A1A', overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px' }}>
          {/* Email chip */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 12px', borderRadius: 9999,
            border: '1px solid rgba(26,26,26,0.2)',
            background: 'transparent',
            fontSize: 14, color: '#5A574E', fontFamily: 'monospace',
            marginBottom: 14,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#C89510', display: 'inline-block' }}/>
            Muhidul.hasan@pathao.com
          </div>

          <textarea
            ref={textareaRef}
            style={{ minHeight: 110, marginBottom: 10 }}
            placeholder="Paste your leave email body here..."
          />

          <p style={{ fontSize: 14, color: '#5A574E', marginBottom: 12, lineHeight: 1.55 }}>
            Detects leave type (annual / casual / sick) and number of days automatically.
          </p>

          <button onClick={handleImport} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 28px', borderRadius: 9999,
            background: '#1A1A1A', color: '#fff', border: 'none',
            fontSize: 13, fontWeight: 500, cursor: 'pointer',
            letterSpacing: '0.02em',
            transition: 'opacity 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.8'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >Detect &amp; import leave →</button>

          {result && (
            <div style={{
              marginTop: 10, padding: '10px 14px',
              background: 'rgba(58,125,68,0.08)',
              border: '1px solid rgba(58,125,68,0.25)',
              fontSize: 14, color: '#3A7D44',
            }}>{result}</div>
          )}
        </div>
      </div>
    </>
  );
}
