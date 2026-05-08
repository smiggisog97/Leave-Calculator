import { useState, useRef, useEffect } from 'react';
import SummaryCards from './SummaryCards';
import LeaveBreakdown from './LeaveBreakdown';
import ActivityLog from './ActivityLog';
import Settings from './Settings';
import GmailPanel from './GmailPanel';
import { Reveal } from './FluidReveal';

const sectionLabel = {
  fontSize: 12, fontWeight: 600, letterSpacing: '0.1em',
  textTransform: 'uppercase', color: '#5A574E', marginBottom: 20,
};

export default function Dashboard() {
  const [tab, setTab] = useState('log');
  const textareaRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  return (
    <section id="dashboard" style={{ padding: isMobile ? '32px 20px 60px' : '70px 40px 80px', maxWidth: 1100, margin: '0 auto' }}>

      <Reveal delay={0.05}><p style={sectionLabel}>Overview</p></Reveal>
      <Reveal delay={0.12}><SummaryCards/></Reveal>

      <Reveal delay={0.05} style={{ marginTop: 56 }}><p style={sectionLabel}>Leave breakdown</p></Reveal>
      <Reveal delay={0.12}><LeaveBreakdown/></Reveal>

      <Reveal delay={0.05} style={{ marginTop: 56 }}><p style={sectionLabel}>Manage</p></Reveal>
      <Reveal delay={0.1}>
        <div style={{ display: 'flex', gap: 0, border: '1px solid #1A1A1A', width: 'fit-content', marginBottom: 24 }}>
          {[['log', 'Activity log'], ['settings', 'Settings']].map(([id, lbl], i) => (
            <button key={id} onClick={() => setTab(id)} style={{
              fontSize: 14, fontWeight: 500, padding: '8px 20px',
              border: 'none',
              borderLeft: i > 0 ? '1px solid #1A1A1A' : 'none',
              background: tab === id ? '#1A1A1A' : 'transparent',
              color: tab === id ? '#fff' : '#5A574E',
              cursor: 'pointer', transition: 'all 0.15s',
            }}>{lbl}</button>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.18}>
        <div style={{ marginBottom: 48 }}>
          {tab === 'log' && <ActivityLog/>}
          {tab === 'settings' && <Settings/>}
        </div>
      </Reveal>

      <Reveal delay={0.05} style={{ marginTop: 56 }}><p style={sectionLabel}>Gmail import</p></Reveal>
      <Reveal delay={0.12}><GmailPanel textareaRef={textareaRef}/></Reveal>

    </section>
  );
}
