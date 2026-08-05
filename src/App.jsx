import { LeaveProvider } from './context/LeaveContext';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <LeaveProvider>
      <Nav/>
      <Hero/>
      <Dashboard/>
      <footer style={{ textAlign:'center',padding:'32px 0 24px',fontFamily:"'JetBrains Mono', monospace",fontSize:11,color:'#9A9690',borderTop:'1px solid #1A1A1A',letterSpacing:'0.06em' }}>
        Built by <span style={{ color:'#1A3B5C',fontWeight:600 }}>Muhidul Hasan</span> · 2026
      </footer>
    </LeaveProvider>
  );
}

export default App;
