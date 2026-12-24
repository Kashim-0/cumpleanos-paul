'use client';

import { motion } from 'framer-motion';
import { CARTA } from '@/data/letterContent';
import { TEXTOS } from '@/data/textos';
import { ActionTriangle } from './ActionTriangle';

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`absolute h-12 w-12 text-[#8b5e34] sm:h-16 sm:w-16 ${className}`} fill="none" stroke="currentColor" aria-hidden>
      <path d="M4 60V18C4 10 10 4 18 4h42" strokeWidth="1.6" />
      <path d="M10 46V22c0-7 5-12 12-12h24" strokeWidth="0.8" />
      <path d="M10 22c10 2 16-4 12-9-3-4-9-1-7 3 2 3 6 1 5-1" strokeWidth="1" />
      <circle cx="28" cy="28" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface Props {
  onOpenGalaxy: () => void;
  onOpenTech: () => void;
  onOpenVideo: () => void;
}

export function ParchmentLetter(props: Props) {
  return (
    <motion.article
      className="parchment"
      initial={{ opacity: 0, y: 120, scaleY: 0.35, scaleX: 0.8 }}
      animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
      transition={{ type: 'spring', stiffness: 80, damping: 16 }}
    >
      <Corner className="left-3 top-3" />
      <Corner className="right-3 top-3 -scale-x-100" />
      <Corner className="bottom-3 left-3 -scale-y-100" />
      <Corner className="bottom-3 right-3 -scale-100" />

      <p className="text-center font-script text-4xl text-[#7a2e22] sm:text-5xl">{TEXTOS.titulo}</p>
      <div className="mx-auto my-4 flex w-40 items-center gap-2 text-[#8b5e34]" aria-hidden>
        <span className="h-px flex-1 bg-current opacity-50" />✦<span className="h-px flex-1 bg-current opacity-50" />
      </div>

      <h2 className="font-letter text-2xl font-semibold">{CARTA.saludo}</h2>
      {CARTA.parrafos.map((p, i) => (
        <motion.p
          key={i}
          className="mt-4 font-letter text-[1.2rem] leading-relaxed sm:text-[1.3rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 + i * 0.25, duration: 0.8 }}
        >
          {p}
        </motion.p>
      ))}
      <p className="mt-6 text-right font-letter text-lg italic">{CARTA.despedida}</p>
      <p className="text-right font-script text-4xl text-[#7a2e22]">{CARTA.firma}</p>

      <ActionTriangle {...props} />
    </motion.article>
  );
}
