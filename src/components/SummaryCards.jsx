import { useState, useEffect } from 'react';
import { useLeave } from '../context/LeaveContext';

const cards = [
  { id: 'totE', label: 'Total entitlement', sub: 'days / year 2026' },
  { id: 'totU', label: 'Days used',         sub: 'Jan 1 – today'    },
  { id: 'totR', label: 'Days remaining',    sub: 'across all types' },
  { id: 'pct',  label: 'Usage rate',        sub: 'of total'         },
];

export default function SummaryCards() {
  const { totals } = useLeave();
  const { totE, totU, totR, pct } = totals();
  const fmt = n => Math.round(n * 10) / 10;
  const vals = { totE, totU: fmt(totU), totR: fmt(totR), pct: pct + '%' };
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  return (
    <div style={{ marginBottom: 40 }}>
    <div style={{
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4,1fr)',
      gap: 0,
      border: '1px solid #1A1A1A',
      boxShadow: '4px 4px 0px 0px #1A1A1A',
    }}>
      {cards.map((c, i) => (
        <div key={c.id} style={{
          background: 'transparent',
          padding: '24px 24px 20px',
          borderLeft: isMobile ? (i % 2 === 1 ? '1px solid #1A1A1A' : 'none') : (i > 0 ? '1px solid #1A1A1A' : 'none'),
          borderTop: isMobile && i >= 2 ? '1px solid #1A1A1A' : 'none',
          transition: 'background 0.15s',
          cursor: 'default',
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(26,26,26,0.03)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#9A9690', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 10 }}>
            {c.label}
          </div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 36, fontWeight: 700, letterSpacing: '-0.03em',
            color: '#1A1A1A', lineHeight: 1,
          }}>{vals[c.id]}</div>
        </div>
      ))}
    </div>
    </div>
  );
}
