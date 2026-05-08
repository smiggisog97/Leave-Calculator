import { useState, useEffect } from 'react';
import { useLeave } from '../context/LeaveContext';

const cards = [
  { id: 'totE', label: 'Total entitlement', sub: 'days / year 2026',  accent: '#1A1A1A', textAccent: '#fff' },
  { id: 'totU', label: 'Days used',         sub: 'Jan 1 – today',     accent: '#C89510', textAccent: '#fff' },
  { id: 'totR', label: 'Days remaining',    sub: 'across all types',  accent: '#3A7D44', textAccent: '#fff' },
  { id: 'pct',  label: 'Usage rate',        sub: 'of total',          accent: '#FAF8F4', textAccent: '#1A1A1A' },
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
    }}>
      {cards.map((c, i) => (
        <div key={c.id} style={{
          background: 'transparent',
          padding: '24px 24px 20px',
          borderLeft: isMobile ? (i % 2 === 1 ? '1px solid #1A1A1A' : 'none') : (i > 0 ? '1px solid #1A1A1A' : 'none'),
          borderTop: isMobile && i >= 2 ? '1px solid #1A1A1A' : 'none',
          transition: 'background 0.2s',
          cursor: 'default',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#F0EBE0'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <div style={{ fontSize: 11, color: '#9A9690', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 10 }}>
            {c.label}
          </div>
          <div style={{
            fontFamily: "'Bitter', Georgia, serif",
            fontSize: 36, fontWeight: 400, letterSpacing: '-0.02em',
            color: '#1A1A1A', lineHeight: 1,
          }}>{vals[c.id]}</div>
        </div>
      ))}
    </div>
    </div>
  );
}
