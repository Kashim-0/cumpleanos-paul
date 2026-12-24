'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Film, X } from 'lucide-react';
import { TEXTOS } from '@/data/textos';
import { useDialog } from '@/lib/hooks';
import { duckSound } from '@/lib/sound';

export const VIDEO_SRC = '/assets/video/quiza-acabamos-asi.mp4';

export function VideoModal({ onClose }: { onClose: () => void }) {
  const dialogRef = useDialog<HTMLDivElement>(onClose);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    duckSound(true);
    // Si el archivo ya falló antes de que React escuchara el evento
    if (video.error) setMissing(true);
    video.play().catch(() => { /* El navegador puede exigir pulsar "play" */ });
    return () => {
      // Se detiene al cerrar, sea con el botón, Escape, clic fuera o "Atrás"
      video.pause();
      duckSound(false);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={TEXTOS.video} tabIndex={-1}
        className="w-full max-w-3xl rounded-2xl border border-amber-500/30 bg-stone-950 p-3 shadow-2xl shadow-amber-900/30 outline-none">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="font-letter text-lg italic text-amber-200">{TEXTOS.video}</span>
          <button type="button" onClick={onClose} className="btn-pill border-amber-400/40 text-amber-100 hover:bg-amber-900/50">
            <X size={15} aria-hidden /> Cerrar y volver a la carta
          </button>
        </div>
        {missing ? (
          <div className="grid aspect-video place-items-center rounded-lg bg-black p-6 text-center text-slate-300">
            <div>
              <Film className="mx-auto mb-3 text-amber-300" size={34} aria-hidden />
              <p className="font-letter text-xl">El video todavía no está aquí.</p>
              <p className="mt-2 text-sm text-slate-500">Guárdalo como public{VIDEO_SRC}</p>
            </div>
          </div>
        ) : (
          <video ref={videoRef} src={VIDEO_SRC} controls playsInline preload="metadata"
            onError={() => setMissing(true)} className="max-h-[75dvh] w-full rounded-lg bg-black" />
        )}
      </div>
    </motion.div>
  );
}
