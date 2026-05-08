import { useEffect, useRef } from 'react';

const GRID = 80;
const RADIUS = 160;
const STRENGTH = 48;
const STEPS = 24;
const LERP_POS = 0.1;
const LERP_FADE = 0.07;

export default function GridCanvas({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const mouse = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    let targetFade = 0;
    let currentFade = 0;
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const lerp = (a, b, t) => a + (b - a) * t;

    const distort = (x, y) => {
      const dx = x - smooth.x;
      const dy = y - smooth.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 0.01) return { x, y };
      const influence = Math.exp(-(dist * dist) / (2 * RADIUS * RADIUS));
      const force = STRENGTH * currentFade * influence;
      return { x: x + (dx / dist) * force, y: y + (dy / dist) * force };
    };

    const draw = () => {
      smooth.x = lerp(smooth.x, mouse.x, LERP_POS);
      smooth.y = lerp(smooth.y, mouse.y, LERP_POS);
      currentFade = lerp(currentFade, targetFade, LERP_FADE);

      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(26,26,26,0.07)';
      ctx.lineWidth = 1;

      // vertical lines
      for (let gx = 0; gx <= w + GRID; gx += GRID) {
        ctx.beginPath();
        for (let s = 0; s <= STEPS; s++) {
          const gy = (s / STEPS) * h;
          const p = distort(gx, gy);
          s === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // horizontal lines
      for (let gy = 0; gy <= h + GRID; gy += GRID) {
        ctx.beginPath();
        for (let s = 0; s <= STEPS; s++) {
          const gx = (s / STEPS) * w;
          const p = distort(gx, gy);
          s === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      targetFade = 1;
    };

    const onLeave = () => { targetFade = 0; };

    const el = containerRef?.current;
    if (el) {
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (el) {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      }
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      position: 'absolute', inset: 0,
      width: '100%', height: '100%',
      pointerEvents: 'none', zIndex: 0,
    }}/>
  );
}
