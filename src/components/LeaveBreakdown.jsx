import { useState, useEffect } from 'react';
import { useLeave } from '../context/LeaveContext';

const TYPES = ['annual', 'casual', 'sick'];

function pill(pct) {
  if (pct <= 50) return { cls: 'Good',     bg: 'rgba(43,107,107,0.12)',  color: '#2B6B6B', border: 'rgba(43,107,107,0.3)' };
  if (pct <= 80) return { cls: 'Low',      bg: 'rgba(26,59,92,0.1)',     color: '#1A3B5C', border: 'rgba(26,59,92,0.25)' };
  return            { cls: 'Critical', bg: 'rgba(234,67,19,0.1)',    color: '#EA4313', border: 'rgba(234,67,19,0.3)'  };
}

const COL = '150px 80px 1fr 120px 70px 90px';

export default function LeaveBreakdown() {
  const { leaves, remaining } = useLeave();
  const fmt = n => Math.round(n * 10) / 10;
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  if (isMobile) {
    return (
      <div style={{ marginBottom: 40, display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid #1A1A1A', boxShadow: '4px 4px 0px 0px #1A1A1A' }}>
        {TYPES.map((t, idx) => {
          const s = leaves[t];
          const ent = s.entitlement + s.carry;
          const rem = remaining(t);
          const pct = ent > 0 ? Math.round(s.used / ent * 100) : 0;
          const p = pill(pct);
          return (
            <div key={t} style={{
              background: 'transparent',
              padding: '20px 20px',
              borderTop: idx > 0 ? '1px solid #1A1A1A' : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, flexShrink: 0 }}/>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>{s.label}</div>
                </div>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, fontWeight: 600, padding: '4px 12px',
                  borderRadius: 9999, letterSpacing: '0.06em', textTransform: 'uppercase',
                  background: p.bg, color: p.color, border: `1px solid ${p.border}`,
                }}>{p.cls}</span>
              </div>
              <div style={{ height: 3, background: 'rgba(26,26,26,0.1)', overflow: 'hidden', marginBottom: 12 }}>
                <div style={{ height: 3, background: s.color, width: `${pct}%`, transition: 'width 1s cubic-bezier(0.4,0,0.2,1)' }}/>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em', color: '#1A1A1A' }}>{fmt(rem)}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#5A574E', marginTop: 2 }}>days remaining</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#5A574E' }}>{fmt(s.used)}d used</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#5A574E', marginTop: 2 }}>{ent} days{s.carry > 0 ? ` + ${s.carry} carried` : ''}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto', marginBottom: 40, WebkitOverflowScrolling: 'touch' }}>
    <div style={{
      background: 'transparent', border: '1px solid #1A1A1A',
      overflow: 'hidden', minWidth: 780,
      boxShadow: '4px 4px 0px 0px #1A1A1A',
    }}>
      {/* Head */}
      <div style={{
        display: 'grid', gridTemplateColumns: COL,
        padding: '12px 24px', background: 'transparent',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, fontWeight: 500, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: '#9A9690',
        borderBottom: '1px solid #1A1A1A', gap: 36, alignItems: 'center',
      }}>
        {['Leave type', 'Days', 'Usage', 'Remaining', 'Used', 'Status'].map(h => <span key={h}>{h}</span>)}
      </div>

      {TYPES.map((t, idx) => {
        const s = leaves[t];
        const ent = s.entitlement + s.carry;
        const rem = remaining(t);
        const pct = ent > 0 ? Math.round(s.used / ent * 100) : 0;
        const p = pill(pct);
        return (
          <div key={t} style={{
            display: 'grid', gridTemplateColumns: COL,
            padding: '18px 24px',
            borderBottom: idx < TYPES.length - 1 ? '1px solid rgba(26,26,26,0.12)' : 'none',
            gap: 36, alignItems: 'center',
            transition: 'background 0.15s', cursor: 'default',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(26,26,26,0.03)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            {/* Name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, background: s.color }}/>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>{s.label}</div>
            </div>
            {/* Days */}
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em', color: '#1A1A1A' }}>
              {ent}{s.carry > 0 ? <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#5A574E', marginLeft: 4 }}>+{s.carry}</span> : ''}
            </div>
            {/* Bar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#5A574E' }}>
                <span>{fmt(s.used)} used</span><span>{pct}%</span>
              </div>
              <div style={{ height: 3, background: 'rgba(26,26,26,0.1)', overflow: 'hidden' }}>
                <div style={{ height: 3, background: s.color, width: `${pct}%`, transition: 'width 1s cubic-bezier(0.4,0,0.2,1)' }}/>
              </div>
            </div>
            {/* Remaining */}
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em', color: '#1A1A1A' }}>{fmt(rem)}</div>
            {/* Used */}
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em', color: '#1A1A1A' }}>{fmt(s.used)}</div>
            {/* Pill */}
            <div>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10, fontWeight: 600, padding: '4px 12px',
                borderRadius: 9999, letterSpacing: '0.06em', textTransform: 'uppercase',
                background: p.bg, color: p.color, border: `1px solid ${p.border}`,
              }}>{p.cls}</span>
            </div>
          </div>
        );
      })}
    </div>
    </div>
  );
}
