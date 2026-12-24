'use client';

import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { setSound } from '@/lib/sound';

export function SoundToggle() {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        setSound(!on);
        setOn(!on);
      }}
      aria-pressed={on}
      aria-label={on ? 'Silenciar ambiente' : 'Activar sonido ambiente'}
      title={on ? 'Silenciar ambiente' : 'Activar sonido ambiente'}
      className="fixed bottom-3 right-3 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/55 text-amber-100 backdrop-blur transition hover:scale-105"
    >
      {on ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
    </button>
  );
}
