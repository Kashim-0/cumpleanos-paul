'use client';

import { motion } from 'framer-motion';
import { TEXTOS } from '@/data/textos';

interface Props {
  open: boolean;
  onOpen: () => void;
  onPull: () => void;
}

/**
 * Sobre construido solo con CSS. Capas (de atrás hacia delante):
 * fondo, hoja, bolsillo frontal, solapa, lacre.
 */
export function Envelope3D({ open, onOpen, onPull }: Props) {
  return (
    <div className="envelope">
      <div className="envelope-back" />

      <motion.button
        type="button"
        className={`envelope-card ${open ? 'envelope-card-open' : ''}`}
        onClick={onPull}
        disabled={!open}
        aria-label="Sacar la carta"
        initial={false}
        animate={{ y: open ? '-48%' : '0%' }}
        transition={{ delay: open ? 0.55 : 0, type: 'spring', stiffness: 90, damping: 15 }}
      >
        <span className="font-script text-4xl text-amber-900/80">Para ti</span>
        <span className="mt-1 text-[0.65rem] uppercase tracking-[0.3em] text-amber-900/50">toca la hoja</span>
      </motion.button>

      <div className="envelope-front" aria-hidden>
        <span className="font-script text-4xl text-amber-950/70 sm:text-5xl">Paul</span>
      </div>

      <motion.div
        className="envelope-flap"
        aria-hidden
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 1 : 4 }}
        transition={{ rotateX: { duration: 0.75, ease: 'easeInOut' }, zIndex: { delay: open ? 0.4 : 0 } }}
      >
        <div className="envelope-flap-face" />
      </motion.div>

      {!open && (
        <button type="button" className="envelope-hit" onClick={onOpen} aria-label="Abrir el sobre">
          <span className="wax-seal">{TEXTOS.iniciales}</span>
        </button>
      )}
    </div>
  );
}
