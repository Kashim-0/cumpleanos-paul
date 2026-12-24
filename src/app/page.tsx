'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { IntroScene } from '@/components/modules/intro/IntroScene';
import { LetterScene } from '@/components/modules/letter/LetterScene';
import { TechSheetScene } from '@/components/modules/rpg/TechSheetScene';
import { SoundToggle } from '@/components/ui/SoundToggle';
import { useAppNavigation } from '@/state/useAppNavigation';

// Three.js solo existe en el navegador y se descarga únicamente cuando hace falta
const GalaxyScene = dynamic(() => import('@/components/modules/galaxy/GalaxyScene'), {
  ssr: false,
  loading: () => (
    <div className="grid h-[100dvh] place-items-center bg-[#02030a] font-letter text-xl italic text-amber-200">
      <p className="animate-pulse">encendiendo estrellas…</p>
    </div>
  ),
});

export default function Home() {
  const nav = useAppNavigation();
  const { view, letterPhase, videoOpen, focusedMemory } = nav.state;

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-[100dvh] bg-[#03050a]">
        {nav.ready && (
          <AnimatePresence mode="wait">
            <motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
              {view === 'INTRO' && <IntroScene onStart={nav.openLetter} />}
              {view === 'LETTER' && (
                <LetterScene phase={letterPhase} videoOpen={videoOpen} setPhase={nav.setPhase}
                  onOpenGalaxy={nav.openGalaxy} onOpenTech={nav.openTech} onOpenVideo={nav.openVideo}
                  onCloseVideo={nav.closeLayer} onHome={nav.goHome} />
              )}
              {view === 'GALAXY' && (
                <GalaxyScene focused={focusedMemory} onFocus={nav.focusMemory} onCloseMemory={nav.closeLayer} onBackToLetter={nav.backToLetter} />
              )}
              {view === 'RPG_SHEET' && <TechSheetScene onBackToLetter={nav.backToLetter} onOpenGalaxy={nav.openGalaxy} />}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
      {/* En la galaxia con tarjeta abierta se oculta para no tapar los controles */}
      <div hidden={focusedMemory !== null}><SoundToggle /></div>
      <noscript><p style={{ position: 'fixed', inset: 0, color: '#fff', padding: 24 }}>Activa JavaScript para ver tu regalo.</p></noscript>
    </MotionConfig>
  );
}
