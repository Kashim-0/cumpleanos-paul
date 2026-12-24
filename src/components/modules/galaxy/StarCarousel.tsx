'use client';

import type { MemoryItem } from '@/types/app';
import { SafeImage } from '@/components/ui/SafeImage';

/** Vista 2D: sin WebGL o con "reducir movimiento" activado. */
export function StarCarousel({ memories, onSelect }: { memories: MemoryItem[]; onSelect: (id: number) => void }) {
  return (
    <div className="stars-2d flex h-full items-center">
      <ul className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto px-[10vw] py-8">
        {memories.map((m) => (
          <li key={m.id} className="w-[75vw] max-w-xs shrink-0 snap-center">
            <button type="button" onClick={() => onSelect(m.id)} className="w-full rounded-2xl border bg-slate-950/80 p-3 text-left" style={{ borderColor: m.colorHex }}>
              <SafeImage src={m.imageSrc} alt="" className="aspect-[4/3] w-full rounded-xl" />
              <span className="mt-3 block font-letter text-2xl text-white">{m.id}. {m.title}</span>
              <span className="text-xs uppercase tracking-widest" style={{ color: m.colorHex }}>{m.dateLabel}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
