'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MemoryItem } from '@/types/app';
import { useDialog, useMediaQuery } from '@/lib/hooks';
import { SafeImage } from '@/components/ui/SafeImage';

interface Props {
  memory: MemoryItem;
  total: number;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}

export function MemoryDetailCard({ memory, total, onClose, onStep }: Props) {
  const ref = useDialog<HTMLElement>(onClose);
  const wide = useMediaQuery('(min-width: 768px)');
  const off = wide ? { x: 60, y: 0 } : { x: 0, y: 80 };

  return (
    <motion.aside
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-label={`Recuerdo ${memory.id}: ${memory.title}`}
      className="memory-card"
      style={{ borderColor: memory.colorHex, boxShadow: `0 0 40px ${memory.colorHex}33` }}
      initial={{ opacity: 0, ...off }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, ...off }}
      transition={{ type: 'spring', stiffness: 130, damping: 20 }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onStep(1);
        if (e.key === 'ArrowLeft') onStep(-1);
      }}
    >
      <div key={memory.id} className="fade-in min-h-0 flex-1 overflow-y-auto">
        <SafeImage src={memory.imageSrc} alt={memory.title} className="aspect-[4/3] max-h-[24dvh] w-full rounded-xl md:max-h-none" />
        <p className="mt-4 text-xs uppercase tracking-[0.25em]" style={{ color: memory.colorHex }}>
          {memory.dateLabel} · {memory.id}/{total}
        </p>
        <h2 className="mt-1 font-letter text-3xl font-semibold text-white">{memory.title}</h2>
        <p className="mt-2 font-letter text-lg leading-relaxed text-slate-300">{memory.description}</p>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => onStep(-1)} className="icon-btn" aria-label="Recuerdo anterior"><ChevronLeft size={18} /></button>
        <button type="button" onClick={onClose} className="btn-pill flex-1 justify-center border-white/25 text-white hover:bg-white/10">
          <ArrowLeft size={15} aria-hidden /> Volver a la galaxia
        </button>
        <button type="button" onClick={() => onStep(1)} className="icon-btn" aria-label="Recuerdo siguiente"><ChevronRight size={18} /></button>
      </div>
    </motion.aside>
  );
}
