'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Home } from 'lucide-react';
import type { LetterPhase } from '@/types/app';
import { chime } from '@/lib/sound';
import { Envelope3D } from './Envelope3D';
import { ParchmentLetter } from './ParchmentLetter';
import { VideoModal } from './VideoModal';

interface Props {
  phase: LetterPhase;
  videoOpen: boolean;
  setPhase: (p: LetterPhase) => void;
  onOpenGalaxy: () => void;
  onOpenTech: () => void;
  onOpenVideo: () => void;
  onCloseVideo: () => void;
  onHome: () => void;
}

const DUST = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37.7) % 100,
  size: 3 + (i % 4),
  duration: 11 + (i % 7) * 2,
  delay: -((i * 1.9) % 20),
}));

export function LetterScene({ phase, videoOpen, setPhase, onOpenGalaxy, onOpenTech, onOpenVideo, onCloseVideo, onHome }: Props) {
  const reading = phase === 'LETTER_READING';
  const [pulling, setPulling] = useState(false);

  useEffect(() => {
    if (!pulling) return;
    const t = window.setTimeout(() => { setPhase('LETTER_READING'); setPulling(false); }, 450);
    return () => window.clearTimeout(t);
  }, [pulling, setPhase]);

  return (
    <main className="warm-bg relative h-[100dvh] overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {DUST.map((d, i) => (
          <span key={i} className="dust" style={{ left: `${d.left}%`, width: d.size, height: d.size, animationDuration: `${d.duration}s`, animationDelay: `${d.delay}s` }} />
        ))}
      </div>

      {/* Velo superior: el texto se desvanece antes de pasar bajo el botón */}
      {reading && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#f3d9bd] via-[#f3d9bd]/80 to-transparent" />}
      <button type="button" onClick={onHome} className="btn-pill absolute left-3 top-3 z-20 border-amber-900/30 bg-amber-50/85 text-amber-950 hover:bg-amber-50">
        <Home size={15} aria-hidden /> Volver al inicio
      </button>

      <div className="relative h-full overflow-y-auto overflow-x-hidden" data-scroll>
        {reading ? (
          <div className="px-3 pb-20 pt-16 sm:px-6">
            <ParchmentLetter onOpenGalaxy={onOpenGalaxy} onOpenTech={onOpenTech} onOpenVideo={onOpenVideo} />
          </div>
        ) : (
          <div className="flex min-h-full flex-col items-center justify-center px-4 pt-24">
            <motion.div
              initial={phase === 'FLYING_IN' ? { x: '-70vw', y: '-55vh', scale: 0.25, rotate: -18, rotateY: -50 } : false}
              animate={pulling
                ? { x: 0, y: 90, scale: 0.85, rotate: 0, rotateY: 0, opacity: 0.35 }
                : { x: 0, y: 0, scale: 1, rotate: 0, rotateY: 0, opacity: 1 }}
              transition={{
                type: 'spring', stiffness: 42, damping: 12,
                // Rigidez distinta en cada eje = trayectoria curva
                y: { type: 'spring', stiffness: 70, damping: 14 },
              }}
              onAnimationComplete={() => phase === 'FLYING_IN' && setPhase('CLOSED')}
              style={{ transformPerspective: 1100 }}
            >
              <div className={phase === 'CLOSED' ? 'floating' : ''}>
                <Envelope3D
                  open={phase === 'ENVELOPE_OPEN'}
                  onOpen={() => { chime(); setPhase('ENVELOPE_OPEN'); }}
                  onPull={() => { chime(); setPulling(true); }}
                />
              </div>
            </motion.div>
            <p className="mt-10 font-letter text-xl italic text-amber-950/80" role="status">
              {phase === 'ENVELOPE_OPEN' ? 'Ahora toca la hoja para sacarla' : 'Toca el sobre para abrirlo'}
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>{videoOpen && <VideoModal onClose={onCloseVideo} />}</AnimatePresence>
    </main>
  );
}
