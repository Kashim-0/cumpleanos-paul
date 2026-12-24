'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotionPref } from '@/lib/hooks';

interface Blade { x: number; height: number; lean: number; phase: number; color: string; width: number; tip: boolean }
interface Firefly { x: number; y: number; vx: number; vy: number; r: number; phase: number; speed: number; sprite: number }

const LAYERS = [
  { colors: ['#05120b', '#081a10', '#0a1f14'], share: 0.4, scale: 1.15 },
  { colors: ['#0b2e1d', '#14452b'], share: 0.35, scale: 0.9 },
  { colors: ['#1e5e39', '#2b7a4b'], share: 0.25, scale: 0.62 },
];

/** El halo se dibuja una sola vez y se reutiliza: mucho más fluido que crear un degradado por cuadro. */
function glowSprite(rgb: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(255,255,240,1)`);
  grad.addColorStop(0.12, `rgba(${rgb},0.95)`);
  grad.addColorStop(0.4, `rgba(${rgb},0.22)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

export function FireflyGrassCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const sprites = [glowSprite('253,230,138'), glowSprite('190,242,100')];
    const pointer = { x: -999, y: -999 };
    let w = 0, h = 0, raf = 0, time = 0, last = performance.now();
    let layers: Blade[][] = [];
    let flies: Firefly[] = [];

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const total = Math.max(140, Math.min(220, Math.floor(w / 6)));
      const grassHeight = Math.min(150, h * 0.17);
      layers = LAYERS.map(({ colors, share, scale }, layer) =>
        Array.from({ length: Math.round(total * share) }, (_, i) => ({
          x: ((i + Math.random()) / Math.round(total * share)) * w,
          height: grassHeight * scale * (0.45 + Math.random() * 0.55),
          lean: (Math.random() - 0.5) * 26,
          phase: Math.random() * Math.PI * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          width: 3 + Math.random() * 4,
          tip: layer === 2 && Math.random() < 0.35,
        })),
      );
      flies = Array.from({ length: w < 640 ? 45 : 62 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.88,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.4 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.6,
        sprite: Math.random() < 0.6 ? 0 : 1,
      }));
    };

    const drawBlade = (b: Blade) => {
      // Brisa: onda lenta que recorre el jardín + temblor propio de cada brizna
      const sway = Math.sin(time * 0.9 + b.x * 0.012) * 9 + Math.sin(time * 1.7 + b.phase) * 3;
      const tipX = b.x + b.lean + sway;
      const tipY = h - b.height;
      const half = b.width / 2;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.moveTo(b.x - half, h);
      ctx.quadraticCurveTo(b.x - half * 0.6, h - b.height * 0.6, tipX, tipY);
      ctx.quadraticCurveTo(b.x + half * 1.4, h - b.height * 0.55, b.x + half, h);
      ctx.fill();
      if (b.tip) {
        ctx.fillStyle = 'rgba(253,230,138,0.35)';
        ctx.fillRect(tipX - 0.8, tipY, 1.6, 3);
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      const k = dt * 60; // misma velocidad a 60, 90 o 120 Hz
      ctx.clearRect(0, 0, w, h);
      layers.forEach((l) => l.forEach(drawBlade));

      ctx.globalCompositeOperation = 'lighter';
      for (const f of flies) {
        const dx = f.x - pointer.x, dy = f.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 90) {
          f.x += (dx / dist) * (1 - dist / 90) * 2.2 * k;
          f.y += (dy / dist) * (1 - dist / 90) * 2.2 * k;
        }
        f.x += (f.vx + Math.sin(time + f.phase) * 0.18) * k;
        f.y += (f.vy + Math.cos(time * 0.8 + f.phase) * 0.14) * k;
        if (f.x < -20) f.x = w + 20;
        if (f.x > w + 20) f.x = -20;
        if (f.y < -20) f.y = h * 0.9;
        if (f.y > h * 0.94) f.y = -10;
        const pulse = 0.5 + 0.5 * Math.sin(time * f.speed * 2 + f.phase);
        const size = f.r * (7 + pulse * 5);
        ctx.globalAlpha = 0.2 + 0.8 * pulse;
        ctx.drawImage(sprites[f.sprite], f.x - size / 2, f.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      if (!reduced) raf = requestAnimationFrame(frame);
    };

    const onResize = () => {
      build();
      if (reduced) raf = requestAnimationFrame(frame);
    };
    const onPointer = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; };

    build();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
