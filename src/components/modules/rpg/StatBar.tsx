'use client';

import { motion } from 'framer-motion';
import type { PlayerStat } from '@/types/app';

export function StatBar({ label, value, flavorText, color, index }: PlayerStat & { index: number }) {
  return (
    <li className="mb-4 last:mb-0">
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <span className="font-tech text-xs uppercase tracking-wider text-slate-100 sm:text-sm">{label}</span>
        <span className="font-tech text-sm font-bold" style={{ color }}>
          {value}<span className="text-slate-500"> / 100</span>
        </span>
      </div>
      <div className="stat-track" role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <motion.div
          className="stat-fill"
          style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}` }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay: 0.3 + index * 0.15, duration: 1.1, ease: 'easeOut' }}
        />
      </div>
      <p className="mt-1 text-xs italic text-slate-400">{flavorText}</p>
    </li>
  );
}
