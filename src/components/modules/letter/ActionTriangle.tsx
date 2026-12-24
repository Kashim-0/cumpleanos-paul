'use client';

import { Gamepad2, Play, Sparkles } from 'lucide-react';
import { TEXTOS } from '@/data/textos';

interface Props {
  onOpenGalaxy: () => void;
  onOpenTech: () => void;
  onOpenVideo: () => void;
}

/** Dos botones arriba y uno abajo al centro: el triángulo se mantiene también en celular. */
export function ActionTriangle({ onOpenGalaxy, onOpenTech, onOpenVideo }: Props) {
  return (
    <nav aria-label="Qué quieres ver" className="mt-9 border-t border-amber-900/20 pt-7">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3 sm:gap-10">
        <button type="button" onClick={onOpenGalaxy} className="action-memories">
          <Sparkles size={17} aria-hidden className="shrink-0" />
          {TEXTOS.recuerdos}
        </button>
        <button type="button" onClick={onOpenTech} className="action-tech">
          <Gamepad2 size={17} aria-hidden className="shrink-0" />
          {TEXTOS.tech}
        </button>
      </div>
      <div className="mt-4 flex justify-center">
        <button type="button" onClick={onOpenVideo} className="action-video">
          <Play size={11} aria-hidden />
          {TEXTOS.video}
        </button>
      </div>
    </nav>
  );
}
