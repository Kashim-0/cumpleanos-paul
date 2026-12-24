'use client';

import { ArrowLeft } from 'lucide-react';

interface Props {
  label: string;
  onClick: () => void;
  tone?: 'night' | 'warm' | 'tech';
  className?: string;
}

const tones = {
  night: 'border-white/20 bg-black/55 text-slate-100 hover:border-amber-200/60',
  warm: 'border-amber-900/30 bg-amber-50/85 text-amber-950 hover:bg-amber-50',
  tech: 'border-cyan-400/45 bg-slate-950/80 text-cyan-100 hover:border-cyan-300',
};

export function BackButton({ label, onClick, tone = 'night', className = '' }: Props) {
  return (
    <button type="button" onClick={onClick} className={`btn-pill ${tones[tone]} ${className}`}>
      <ArrowLeft size={16} aria-hidden />
      {label}
    </button>
  );
}
