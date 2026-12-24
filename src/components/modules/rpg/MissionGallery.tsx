'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Maximize2, X } from 'lucide-react';
import type { MissionItem } from '@/types/app';
import { useDialog } from '@/lib/hooks';
import { SafeImage } from '@/components/ui/SafeImage';

function Lightbox({ mission, onClose }: { mission: MissionItem; onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(onClose);
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={mission.title} className="w-full max-w-3xl outline-none" onClick={(e) => e.stopPropagation()}>
        <SafeImage src={mission.imageSrc} alt={mission.title} className="aspect-[4/3] max-h-[75dvh] w-full rounded-lg" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-slate-200">{mission.title}</p>
          <button type="button" onClick={onClose} className="btn-pill shrink-0 border-cyan-400/50 text-cyan-100"><X size={15} aria-hidden /> Cerrar</button>
        </div>
      </div>
    </motion.div>
  );
}

export function MissionGallery({ items }: { items: MissionItem[] }) {
  const [open, setOpen] = useState<MissionItem | null>(null);
  return (
    <>
      <ol className="grid gap-4 md:grid-cols-3">
        {items.map((m) => (
          <li key={m.id} className="overflow-hidden rounded-lg border border-slate-700 bg-[#0a0f1c]">
            <button type="button" onClick={() => setOpen(m)} className="group relative block w-full" aria-label={`Ampliar foto: ${m.title}`}>
              <SafeImage src={m.imageSrc} alt="" className="aspect-video w-full" />
              <Maximize2 size={16} aria-hidden className="absolute right-2 top-2 text-white/70 group-hover:text-cyan-300" />
            </button>
            <div className="p-4">
              <p className="font-tech text-[0.65rem] tracking-[0.2em] text-cyan-300">{m.codename}</p>
              <h3 className="mt-1 font-semibold text-white">{m.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{m.summary}</p>
              <p className="mt-3 flex items-center gap-1.5 font-tech text-[0.65rem] tracking-widest text-emerald-400">
                <CheckCircle2 size={14} aria-hidden /> COMPLETADA
              </p>
            </div>
          </li>
        ))}
      </ol>
      <AnimatePresence>{open && <Lightbox mission={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}
