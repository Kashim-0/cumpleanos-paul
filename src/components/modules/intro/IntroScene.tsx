'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { TEXTOS } from '@/data/textos';
import { FireflyGrassCanvas } from './FireflyGrassCanvas';
import { WaveTitle } from './WaveTitle';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: 'easeOut' as const },
});

export function IntroScene({ onStart }: { onStart: () => void }) {
  return (
    <main className="night-bg relative flex h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 text-center">
      <FireflyGrassCanvas />
      <div className="relative -mt-[6vh] flex flex-col items-center">
        <motion.div {...rise(0.2)}>
          <WaveTitle />
        </motion.div>
        <motion.p {...rise(0.9)} className="mt-5 font-letter text-xl tracking-[0.08em] text-slate-200 sm:text-2xl">
          {TEXTOS.dedicatoria}
        </motion.p>
        <motion.div {...rise(1.4)} className="mt-4 flex items-center gap-3 text-slate-300/75">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-amber-200/60" />
          <p className="font-letter text-base italic sm:text-lg">{TEXTOS.lema}</p>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-amber-200/60" />
        </motion.div>
        <motion.div {...rise(2)} className="mt-10">
          <button type="button" onClick={onStart} className="start-button">
            <Sparkles size={17} aria-hidden />
            {TEXTOS.botonInicio}
          </button>
        </motion.div>
      </div>
    </main>
  );
}
