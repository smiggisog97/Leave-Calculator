import { useState } from 'react';
import { useLeave } from '../context/LeaveContext';
import PinModal from './PinModal';

const label = { display: 'block', fontSize: 11, fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9A9690', marginBottom: 8 };

export default function ActivityLog() {
  const { leaves, logs, addLog, removeLog } = useLeave();
  const [type, setType] = useState('annual');
  const [days, setDays] = useState(1);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [pinPending, setPinPending] = useState(null);
  const fmt = n => Math.round(n * 10) / 10;

  const guard = (action) => setPinPending({ action });

  const handleAdd = () => {
    if (!days || days <= 0 || !date) return;
    guard(() => { addLog(type, parseFloat(days), date); setDays(1); });
  };

  const handleRemove = (i) => {
    guard(() => removeLog(i));
  };

  return (
    <>
      {pinPending && (
        <PinModal
          onSuccess={() => { pinPending.action(); setPinPending(null); }}
          onCancel={() => setPinPending(null)}
        />
      )}

      <div style={{ background: 'transparent', border: '1px solid #1A1A1A', overflow: 'hidden' }}>

        {/* Form */}
        <div style={{ padding: '24px 28px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px 180px auto', gap: 16, alignItems: 'flex-end' }}>
            <div>
              <label style={label}>Leave type</label>
              <select value={type} onChange={e => setType(e.target.value)}>
                <option value="annual">Annual leave</option>
                <option value="casual">Casual leave</option>
                <option value="sick">Sick leave</option>
              </select>
            </div>
            <div>
              <label style={label}>Days</label>
              <input type="number" min="0.5" step="0.5" value={days} onChange={e => setDays(e.target.value)}/>
            </div>
            <div>
              <label style={label}>Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)}/>
            </div>
            <button onClick={handleAdd} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '9px 24px', borderRadius: 9999,
              background: '#1A1A1A', color: '#fff', border: 'none',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
              letterSpacing: '0.02em', whiteSpace: 'nowrap',
              transition: 'opacity 0.2s, transform 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.8'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >+ Add entry</button>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(26,26,26,0.1)' }}/>

        {/* Log list */}
        {logs.length === 0 ? (
          <div style={{ padding: '36px 28px', fontSize: 14, color: '#9A9690' }}>
            No entries yet.
          </div>
        ) : (
          [...logs].reverse().map((e, ri) => {
            const i = logs.length - 1 - ri;
            return (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '1fr auto 36px',
                padding: '14px 28px',
                borderBottom: ri < logs.length - 1 ? '1px solid rgba(26,26,26,0.08)' : 'none',
                fontSize: 14, alignItems: 'center', gap: 12,
                transition: 'background 0.15s',
              }}
                onMouseEnter={ev => ev.currentTarget.style.background = 'rgba(26,26,26,0.04)'}
                onMouseLeave={ev => ev.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: leaves[e.type].color, flexShrink: 0 }}/>
                  <div>
                    <div style={{ fontWeight: 500, color: '#1A1A1A' }}>{leaves[e.type].label}</div>
                    <div style={{ fontSize: 12, color: '#9A9690', marginTop: 2 }}>{e.date}</div>
                  </div>
                </div>
                <span style={{ fontFamily: "'Bitter', Georgia, serif", fontSize: 18, fontWeight: 400, color: '#1A1A1A' }}>{fmt(e.days)}<span style={{ fontSize: 12, color: '#9A9690', marginLeft: 3 }}>d</span></span>
                <button onClick={() => handleRemove(i)} style={{
                  background: 'none', border: 'none', color: '#C8C4BC',
                  cursor: 'pointer', fontSize: 18, padding: '4px 8px',
                  transition: 'all 0.15s', lineHeight: 1,
                }}
                  onMouseEnter={ev => { ev.currentTarget.style.color = '#1A1A1A'; }}
                  onMouseLeave={ev => { ev.currentTarget.style.color = '#C8C4BC'; }}
                >×</button>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
