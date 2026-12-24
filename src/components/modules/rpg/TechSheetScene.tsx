'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { LOGROS, MISIONES, PERFIL, STATS } from '@/data/paulProfile';
import { TEXTOS } from '@/data/textos';
import { BackButton } from '@/components/ui/BackButton';
import { SafeImage } from '@/components/ui/SafeImage';
import { AchievementGrid } from './AchievementGrid';
import { MissionGallery } from './MissionGallery';
import { StatBar } from './StatBar';

const SectionTitle = ({ children }: { children: string }) => (
  <h2 className="mb-4 mt-10 flex items-center gap-3 font-tech text-sm uppercase tracking-[0.25em] text-amber-300">
    <span className="h-4 w-1 bg-cyan-400" aria-hidden />{children}
    <span className="h-px flex-1 bg-gradient-to-r from-cyan-500/40 to-transparent" aria-hidden />
  </h2>
);

export function TechSheetScene({ onBackToLetter, onOpenGalaxy }: { onBackToLetter: () => void; onOpenGalaxy: () => void }) {
  return (
    <main className="tech-bg h-[100dvh] overflow-y-auto overflow-x-hidden text-slate-200" data-scroll>
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 bg-[#050811]/90 p-3 backdrop-blur">
        <BackButton label="Volver a la carta" tone="tech" onClick={onBackToLetter} />
        <button type="button" onClick={onOpenGalaxy} className="btn-pill border-amber-400/50 text-amber-200 hover:bg-amber-900/30">
          <Sparkles size={15} aria-hidden /> Ir a {TEXTOS.recuerdos}
        </button>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6">
        <p className="text-center font-tech text-xs tracking-[0.45em] text-cyan-300">SELECCIÓN DE PERSONAJE</p>
        <motion.h1 className="player-name" initial={{ opacity: 0, scale: 1.4, letterSpacing: '0.6em' }} animate={{ opacity: 1, scale: 1, letterSpacing: '0.15em' }} transition={{ duration: 0.8 }}>
          {PERFIL.nombre}
        </motion.h1>
        <p className="text-center font-tech text-xs uppercase tracking-[0.2em] text-slate-400">{PERFIL.clase}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <motion.section initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="bevel avatar-frame mx-auto max-w-sm p-[3px]">
              <div className="bevel bg-[#0a0f1c] p-2">
                <SafeImage src={PERFIL.avatar} alt={`Retrato de ${PERFIL.nombre}`} className="bevel aspect-[4/5] w-full" />
                <div className="flex items-center justify-between px-2 py-2 font-tech text-xs">
                  <span className="text-cyan-300">JUGADOR 1</span>
                  <span className="text-amber-300">NIVEL {PERFIL.nivel}</span>
                </div>
              </div>
            </div>
          </motion.section>

          <section aria-label="Atributos" className="rounded-lg border border-slate-700/70 bg-[#0a0f1c]/85 p-5">
            <ul>{STATS.map(({ key, ...s }, i) => <StatBar key={key} {...s} index={i} />)}</ul>
            <dl className="mt-5 grid gap-3 border-t border-slate-700/70 pt-4 text-sm sm:grid-cols-2">
              <div><dt className="font-tech text-[0.65rem] tracking-widest text-emerald-400">HABILIDAD ESPECIAL</dt><dd className="mt-1">{PERFIL.habilidad}</dd></div>
              <div><dt className="font-tech text-[0.65rem] tracking-widest text-rose-400">PUNTO DÉBIL</dt><dd className="mt-1">{PERFIL.debilidad}</dd></div>
            </dl>
          </section>
        </div>

        <SectionTitle>Logros desbloqueados</SectionTitle>
        <AchievementGrid items={LOGROS} />
        <SectionTitle>Misiones cumplidas</SectionTitle>
        <MissionGallery items={MISIONES} />
      </div>
    </main>
  );
}
