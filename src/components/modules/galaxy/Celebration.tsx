'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TEXTOS } from '@/data/textos';
import { MEMORIES } from '@/data/memories';
import { useDialog, useReducedMotionPref } from '@/lib/hooks';
import { chime } from '@/lib/sound';

/** Sorpresa final al descubrir los 10 recuerdos: lluvia de confeti. */
export function Celebration({ onClose }: { onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(onClose);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    chime();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || reduced) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const bits = Array.from({ length: 170 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: -Math.random() * canvas.height,
      v: 80 + Math.random() * 140,
      a: Math.random() * 6,
      c: MEMORIES[i % MEMORIES.length].colorHex,
    }));
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const b of bits) {
        b.y += b.v * dt;
        b.a += dt * 4;
        if (b.y > canvas.height + 10) b.y = -10;
        ctx.save();
        ctx.translate(b.x + Math.sin(b.a) * 14, b.y);
        ctx.rotate(b.a);
        ctx.fillStyle = b.c;
        ctx.fillRect(-4, -2, 8, 4 + Math.abs(Math.sin(b.a)) * 4);
        ctx.restore();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" aria-hidden />
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={TEXTOS.sorpresaTitulo}
        className="relative max-w-md rounded-3xl border border-amber-300/50 bg-slate-950/90 px-7 py-9 text-center outline-none">
        <p className="font-script text-5xl text-amber-200">{TEXTOS.sorpresaTitulo}</p>
        <p className="mt-4 font-letter text-xl text-slate-200">{TEXTOS.sorpresaTexto}</p>
        <button type="button" onClick={onClose} className="btn-pill mx-auto mt-7 border-amber-300/50 text-amber-100 hover:bg-amber-900/40">
          Seguir explorando
        </button>
      </div>
    </motion.div>
  );
}
