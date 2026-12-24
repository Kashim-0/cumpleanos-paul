'use client';

import { useMemo, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MEMORIES } from '@/data/memories';

export type LabelMap = RefObject<Map<number, HTMLButtonElement>>;

/** Coloca cada etiqueta HTML bajo su galaxia en cada cuadro. */
export function LabelProjector({ registry, labels }: { registry: RefObject<Map<number, THREE.Vector3>>; labels: LabelMap }) {
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, size }) => {
    camera.updateMatrixWorld();
    registry.current.forEach((position, id) => {
      const el = labels.current.get(id);
      if (!el) return;
      v.copy(position);
      v.y -= 1.35;
      v.project(camera);
      el.style.transform = `translate(-50%, -50%) translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px)`;
      el.style.visibility = v.z < 1 ? 'visible' : 'hidden';
    });
  });
  return null;
}

export function GalaxyLabels({ labels, visited, onSelect }: { labels: LabelMap; visited: Set<number>; onSelect: (id: number) => void }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {MEMORIES.map((m) => (
        <button
          key={m.id}
          type="button"
          ref={(el) => { if (el) labels.current.set(m.id, el); else labels.current.delete(m.id); }}
          onClick={() => onSelect(m.id)}
          className="galaxy-label pointer-events-auto"
          style={{ borderColor: m.colorHex, visibility: 'hidden' }}
          aria-label={`Recuerdo ${m.id}: ${m.title}${visited.has(m.id) ? ' (visto)' : ''}`}
        >
          <b style={{ color: m.colorHex }}>{m.id}</b>
          <span className="hidden md:inline">{m.title}</span>
          {visited.has(m.id) && <span aria-hidden>✓</span>}
        </button>
      ))}
    </div>
  );
}
