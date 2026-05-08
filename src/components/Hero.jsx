import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import GridCanvas from './GridCanvas';
import { useLeave } from '../context/LeaveContext';
import { FadeUp } from './FluidReveal';

function useIsMobile() {
  const [m, setM] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return m;
}

function useCountUp(target, duration = 600, delay = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let raf;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        setCount(Math.round(ease * target));
        if (t < 1) raf = requestAnimationFrame(step);
        else setCount(target);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => { clearTimeout(timeout); cancelAnimationFrame(raf); };
  }, [target, duration, delay]);
  return count;
}

export default function Hero() {
  const sectionRef = useRef(null);
  const isMobile = useIsMobile();
  const { totals } = useLeave();
  const { totE, totU, totR } = totals();
  const fmt = n => Math.round(n * 10) / 10;
  const animR = useCountUp(fmt(totR), 1200, 400);
  const animU = useCountUp(fmt(totU), 1200, 500);
  const animE = useCountUp(totE,      1200, 600);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Paperclip — left side → drift left + up
  const pcX  = useTransform(scrollYProgress, [0, 1], [0, -380]);
  const pcSY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const pcO  = useTransform(scrollYProgress, [0, 0.42], [1, 0]);
  const pcR  = useTransform(scrollYProgress, [0, 1], [-8, -26]);

  // Keyboard — bottom left → drift left + down (diagonal exit)
  const kbX  = useTransform(scrollYProgress, [0, 1], [0, -460]);
  const kbSY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const kbO  = useTransform(scrollYProgress, [0, 0.52], [1, 0]);
  const kbR  = useTransform(scrollYProgress, [0, 1], [-10, -20]);

  // MacBook — right side → drift right + up
  const mbX  = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const mbSY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const mbO  = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const mbR  = useTransform(scrollYProgress, [0, 1], [12, 30]);

  // Binder clip — bottom right → drift right + down (diagonal exit)
  const bcX  = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const bcSY = useTransform(scrollYProgress, [0, 1], [0, 155]);
  const bcO  = useTransform(scrollYProgress, [0, 0.44], [1, 0]);
  const bcR  = useTransform(scrollYProgress, [0, 1], [14, 38]);

  // Main content — subtle upward parallax, stays legible
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -55]);

  return (
    <section ref={sectionRef} id="hero" style={{
      position: 'relative', minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', padding: '80px 20px 60px',
      background: '#FAF8F4',
      borderBottom: '1px solid #1A1A1A',
    }}>

      <GridCanvas containerRef={sectionRef} />

      {/* Floating props — desktop only */}
      {!isMobile && (<>

        {/* Paperclip — left */}
        <motion.div style={{
          position: 'absolute', zIndex: 1,
          left: '6%', top: '20%',
          x: pcX, y: pcSY, rotate: pcR, opacity: pcO,
          pointerEvents: 'none', userSelect: 'none',
          willChange: 'transform, opacity',
        }}>
          <img src="/hero-paperclip.svg" alt="" aria-hidden="true" style={{
            width: 50, display: 'block',
            opacity: 0,
            animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.7s forwards',
          }}/>
        </motion.div>

        {/* Keyboard — bottom left */}
        <motion.div style={{
          position: 'absolute', zIndex: 1,
          left: '-7%', bottom: '12%',
          x: kbX, y: kbSY, rotate: kbR, opacity: kbO,
          pointerEvents: 'none', userSelect: 'none',
          willChange: 'transform, opacity',
        }}>
          <img src="/hero-keyboard.png" alt="" aria-hidden="true" style={{
            width: 420, display: 'block',
            opacity: 0,
            animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.85s forwards',
          }}/>
        </motion.div>

        {/* MacBook — right */}
        <motion.div style={{
          position: 'absolute', zIndex: 1,
          right: '-22%', top: '-2%',
          transformOrigin: 'top right',
          x: mbX, y: mbSY, rotate: mbR, opacity: mbO,
          pointerEvents: 'none', userSelect: 'none',
          willChange: 'transform, opacity',
        }}>
          <img src="/hero-macbook.png" alt="" aria-hidden="true" style={{
            width: 580, display: 'block',
            opacity: 0,
            animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.75s forwards',
          }}/>
        </motion.div>

        {/* Binder clip — bottom right */}
        <motion.div style={{
          position: 'absolute', zIndex: 1,
          right: '7%', bottom: '16%',
          x: bcX, y: bcSY, rotate: bcR, opacity: bcO,
          pointerEvents: 'none', userSelect: 'none',
          willChange: 'transform, opacity',
        }}>
          <img src="/hero-clip.png" alt="" aria-hidden="true" style={{
            width: 120, display: 'block',
            opacity: 0,
            animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.8s forwards',
          }}/>
        </motion.div>

      </>)}

      {/* Main content — subtle upward parallax */}
      <motion.div style={{
        position: 'relative', zIndex: 2,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center', maxWidth: 860, gap: 28,
        y: contentY,
        willChange: 'transform',
      }}>

        {/* Title */}
        <h1 style={{
          fontFamily: "'Bitter', Georgia, serif",
          fontSize: 'clamp(42px,7vw,88px)',
          fontWeight: 400, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#1A1A1A',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.05em',
          overflow: 'hidden',
        }}>
          {[
            { words: ['Track', 'every'], delay: 0.1 },
            { words: ['leave', 'day,'],  delay: 0.22, accent: true },
            { words: ['effortlessly.'], delay: 0.34 },
          ].map((line, li) => (
            <span key={li} style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{
                display: 'inline-block', opacity: 0,
                animation: `fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) ${line.delay}s forwards`,
              }}>
                {line.words.map((word, wi) => (
                  <span key={wi} style={{
                    display: 'inline-block',
                    color: line.accent ? '#C89510' : '#1A1A1A',
                    opacity: 0,
                    animation: `fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) ${line.delay + wi * 0.08}s forwards`,
                    marginRight: wi < line.words.length - 1 ? '0.25em' : 0,
                  }}>{word}</span>
                ))}
              </span>
            </span>
          ))}
        </h1>

        {/* Sub */}
        <FadeUp delay={0.7} style={{ fontSize: 15, lineHeight: 1.65, color: '#5A574E', maxWidth: 480 }}>
          <p style={{ margin: 0 }}>
            A personal leave dashboard for Muhidul Hasan. Monitor annual, casual, and sick leave in real time. Import directly from Gmail. Never lose track of your leave balance again.
          </p>
        </FadeUp>

        {/* CTA */}
        <FadeUp delay={0.9}>
          <a href="#dashboard" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 28px', borderRadius: 9999,
            background: '#1A1A1A', color: '#fff',
            fontSize: 14, fontWeight: 500, textDecoration: 'none',
            letterSpacing: '0.02em',
            transition: 'opacity 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.8'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            View Dashboard
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17l9.2-9.2M17 17V7H7"/>
            </svg>
          </a>
        </FadeUp>

        {/* Stats */}
        <FadeUp delay={1.1} style={{ width: isMobile ? '100%' : 'auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(3,1fr)',
            gap: 0, border: '1px solid #1A1A1A',
          }}>
            {[
              { val: animR, lbl: 'Days remaining' },
              { val: animU, lbl: 'Days used' },
              { val: animE, lbl: 'Total entitlement' },
            ].map((item, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: isMobile ? '16px 12px' : '20px 36px',
                background: 'transparent',
                borderLeft: i > 0 ? '1px solid #1A1A1A' : 'none',
                borderTop: isMobile && i === 2 ? '1px solid #1A1A1A' : 'none',
                gridColumn: isMobile && i === 2 ? '1 / -1' : 'auto',
              }}>
                <div style={{ fontFamily: "'Bitter', Georgia, serif", fontSize: 32, fontWeight: 400, letterSpacing: '-0.02em', color: '#1A1A1A' }}>{item.val}</div>
                <div style={{ fontSize: 12, color: '#5A574E', marginTop: 4, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{item.lbl}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </motion.div>

      {/* Scroll hint */}
      <FadeUp delay={1.4} style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
        <a href="#dashboard" style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          color: '#5A574E', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase',
          textDecoration: 'none',
        }}>
          scroll
          <div style={{
            width: 14, height: 14,
            borderRight: '1px solid #5A574E', borderBottom: '1px solid #5A574E',
            transform: 'rotate(45deg)',
            animation: 'bounce 2s ease infinite',
          }}/>
        </a>
      </FadeUp>
    </section>
  );
}
