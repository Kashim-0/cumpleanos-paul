'use client';

import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import type { Achievement, Rarity } from '@/types/app';

const COLORS: Record<Rarity, string> = { 'ÉPICO': '#c084fc', LEGENDARIO: '#fbbf24', 'MÍTICO': '#fb7185' };

export function AchievementGrid({ items }: { items: Achievement[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((a, i) => (
        <motion.li
          key={a.id}
          className="bevel-sm p-px"
          style={{ background: COLORS[a.rarity] }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="bevel-sm h-full bg-[#0a0f1c] p-4">
            <Trophy size={22} style={{ color: COLORS[a.rarity] }} aria-hidden />
            <p className="mt-3 font-tech text-[0.6rem] tracking-[0.25em]" style={{ color: COLORS[a.rarity] }}>{a.rarity}</p>
            <h3 className="mt-1 font-semibold text-white">{a.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{a.description}</p>
            <p className="mt-3 text-xs text-slate-500">Desbloqueado: {a.unlockedAt}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
