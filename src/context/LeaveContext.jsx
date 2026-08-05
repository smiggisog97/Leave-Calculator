import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const LeaveContext = createContext(null);

const INITIAL = {
  annual: { label: 'Annual leave', color: '#1A3B5C', entitlement: 22, carry: 0, used: 4 },
  casual: { label: 'Casual leave', color: '#2B6B6B', entitlement: 15, carry: 0, used: 10 },
  sick:   { label: 'Sick leave',   color: '#EA4313', entitlement: 14, carry: 0, used: 6  },
};

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}

export function LeaveProvider({ children }) {
  const [leaves, setLeaves] = useState(() => load('lv_leaves', INITIAL));
  const [logs,   setLogs]   = useState(() => load('lv_logs',   []));

  useEffect(() => { localStorage.setItem('lv_leaves', JSON.stringify(leaves)); }, [leaves]);
  useEffect(() => { localStorage.setItem('lv_logs',   JSON.stringify(logs));   }, [logs]);

  const remaining = useCallback((t) => {
    const s = leaves[t];
    return Math.max(0, s.entitlement + s.carry - s.used);
  }, [leaves]);

  const totals = useCallback(() => {
    const types = ['annual','casual','sick'];
    let totE = 0, totU = 0, totR = 0;
    types.forEach(t => {
      const s = leaves[t];
      totE += s.entitlement + s.carry;
      totU += s.used;
      totR += remaining(t);
    });
    return { totE, totU, totR, pct: totE > 0 ? Math.round(totU / totE * 100) : 0 };
  }, [leaves, remaining]);

  const addLog = useCallback((type, days, raw) => {
    const ds = new Date(raw + 'T00:00:00').toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
    setLeaves(prev => ({ ...prev, [type]: { ...prev[type], used: prev[type].used + days } }));
    setLogs(prev => [...prev, { type, days, date: ds, raw }].sort((a,b) => a.raw < b.raw ? -1 : 1));
  }, []);

  const removeLog = useCallback((i) => {
    setLogs(prev => {
      const e = prev[i];
      setLeaves(lv => ({ ...lv, [e.type]: { ...lv[e.type], used: Math.max(0, lv[e.type].used - e.days) } }));
      return prev.filter((_, idx) => idx !== i);
    });
  }, []);

  const updateLeave = useCallback((type, field, val) => {
    setLeaves(prev => ({ ...prev, [type]: { ...prev[type], [field]: val } }));
  }, []);

  return (
    <LeaveContext.Provider value={{ leaves, logs, remaining, totals, addLog, removeLog, updateLeave }}>
      {children}
    </LeaveContext.Provider>
  );
}

export const useLeave = () => useContext(LeaveContext);
