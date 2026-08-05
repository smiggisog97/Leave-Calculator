import { useEffect, useState } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); };
  }, []);

  const navItems = (
    <>
      <a href="#dashboard" onClick={() => setMenuOpen(false)} style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12, fontWeight: 500, padding: '7px 16px',
        borderRadius: 9999, border: '1px solid #1A1A1A',
        background: 'transparent', color: '#1A1A1A',
        textDecoration: 'none',
        boxShadow: '2px 2px 0px 0px #1A1A1A',
        transition: 'box-shadow 0.15s, transform 0.15s',
      }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0px 0px 0px 0px #1A1A1A'; e.currentTarget.style.transform = 'translate(2px,2px)'; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = '2px 2px 0px 0px #1A1A1A'; e.currentTarget.style.transform = 'translate(0,0)'; }}
      >Dashboard ↓</a>
    </>
  );

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: scrolled || menuOpen ? 'rgba(244,241,235,0.96)' : 'transparent',
        borderBottom: scrolled || menuOpen ? '1px solid #1A1A1A' : '1px solid transparent',
        backdropFilter: scrolled || menuOpen ? 'blur(12px)' : 'none',
        transition: 'background 0.3s, border-color 0.3s',
      }}>
        <div style={{ width: '100%', maxWidth: 1100, padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Left */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="/nav-logo.svg" alt="logo" style={{ width: 30, height: 30, display: 'block' }}/>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, color: '#1A1A1A', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
              Muhid Leave Calculator
            </span>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, padding: '4px 10px', borderRadius: 9999,
              border: '1px solid #1A1A1A', background: '#F4F1EB',
              color: '#1A1A1A',
            }}>2026</span>
          </div>

          {/* Desktop right */}
          {!isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {navItems}
            </div>
          )}

          {/* Mobile hamburger */}
          {isMobile && (
            <button onClick={() => setMenuOpen(o => !o)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', gap: 5, padding: 6,
            }}>
              <span style={{
                display: 'block', width: 22, height: 2, background: '#1A1A1A',
                borderRadius: 2, transition: 'transform 0.2s, opacity 0.2s',
                transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
              }}/>
              <span style={{
                display: 'block', width: 22, height: 2, background: '#1A1A1A',
                borderRadius: 2, transition: 'opacity 0.2s',
                opacity: menuOpen ? 0 : 1,
              }}/>
              <span style={{
                display: 'block', width: 22, height: 2, background: '#1A1A1A',
                borderRadius: 2, transition: 'transform 0.2s, opacity 0.2s',
                transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              }}/>
            </button>
          )}
        </div>
      </nav>

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div style={{
          position: 'fixed', top: 60, left: 0, right: 0, zIndex: 99,
          background: 'rgba(244,241,235,0.97)', backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #1A1A1A',
          padding: '20px 24px',
          display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          {navItems}
        </div>
      )}
    </>
  );
}
