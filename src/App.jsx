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
      <footer style={{ textAlign:'center',padding:'32px 0 24px',fontSize:12,color:'#5A574E',borderTop:'1px solid rgba(26,26,26,0.12)' }}>
        Built by <span style={{ color:'#C89510',fontWeight:500 }}>Muhidul Hasan</span> · 2026
      </footer>
    </LeaveProvider>
  );
}

export default App;
