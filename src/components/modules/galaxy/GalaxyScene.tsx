'use client';

import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { MEMORIES } from '@/data/memories';
import { TEXTOS } from '@/data/textos';
import { useReducedMotionPref } from '@/lib/hooks';
import { BackButton } from '@/components/ui/BackButton';
import { CameraRig } from './CameraRig';
import { CentralGalaxy } from './CentralGalaxy';
import { Celebration } from './Celebration';
import { MemoryDetailCard } from './MemoryDetailCard';
import { GalaxyLabels, LabelProjector, type LabelMap } from './GalaxyLabels';
import { MemoryNode } from './MemoryNode';
import { StarCarousel } from './StarCarousel';
import { layoutFor, makeDotTexture } from './galaxyMath';

interface Props {
  focused: number | null;
  onFocus: (id: number) => void;
  onCloseMemory: () => void;
  onBackToLetter: () => void;
}

const STORAGE_KEY = 'paul-recuerdos-vistos';
let bigBangSeen = false; // no repetir la explosión al volver en la misma visita

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2'));
  } catch {
    return false;
  }
}

class GalaxyBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function World({ focused, onFocus, labels, mobile }: { focused: number | null; onFocus: (id: number) => void; labels: LabelMap; mobile: boolean }) {
  const dot = useMemo(makeDotTexture, []);
  const registry = useRef(new Map<number, THREE.Vector3>());
  const progress = useRef(bigBangSeen ? 1 : 0);
  const size = useThree((s) => s.size);
  const portrait = size.width / size.height < 0.85;
  const layout = useMemo(() => layoutFor(portrait ? 0.5 : 1.6), [portrait]);

  useFrame((_, delta) => {
    if (progress.current < 1) {
      progress.current = Math.min(1, progress.current + Math.min(delta, 0.05) / 2.2);
      if (progress.current === 1) bigBangSeen = true;
    }
  });

  return (
    <>
      <Stars radius={150} depth={60} count={mobile ? 1500 : 3000} factor={5} saturation={0} fade speed={0.6} />
      <CentralGalaxy count={mobile ? 5000 : 12000} progress={progress} dot={dot} />
      {MEMORIES.map((m) => (
        <MemoryNode key={m.id} memory={m} layout={layout} dot={dot} progress={progress} registry={registry}
          focused={focused} onSelect={onFocus} />
      ))}
      <CameraRig focused={focused} registry={registry} />
      {/* Después de la cámara, para proyectar con su posición final */}
      <LabelProjector registry={registry} labels={labels} />
    </>
  );
}

export default function GalaxyScene({ focused, onFocus, onCloseMemory, onBackToLetter }: Props) {
  const reduced = useReducedMotionPref();
  const [webgl] = useState(hasWebGL);
  const [mobile] = useState(() => window.innerWidth < 768);
  const [visited, setVisited] = useState<Set<number>>(() => {
    try {
      return new Set<number>(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
    } catch {
      return new Set();
    }
  });
  const [celebrate, setCelebrate] = useState(false);
  const pending = useRef(false);
  const labels = useRef(new Map<number, HTMLButtonElement>());
  const memory = MEMORIES.find((m) => m.id === focused);

  useEffect(() => {
    if (focused === null) {
      if (pending.current) { pending.current = false; setCelebrate(true); }
      return;
    }
    setVisited((prev) => {
      if (prev.has(focused)) return prev;
      const next = new Set(prev).add(focused);
      if (next.size === MEMORIES.length) pending.current = true;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch { /* modo privado */ }
      return next;
    });
  }, [focused]);

  const step = useCallback((dir: 1 | -1) => {
    if (focused === null) return;
    onFocus(((focused - 1 + dir + MEMORIES.length) % MEMORIES.length) + 1);
  }, [focused, onFocus]);

  const flat = <StarCarousel memories={MEMORIES} onSelect={onFocus} />;

  return (
    <main className="relative h-[100dvh] overflow-hidden bg-[#02030a]">
      {!webgl || reduced ? flat : (
        <GalaxyBoundary fallback={flat}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ fov: 50, near: 0.1, far: 500, position: [0, 30, 50] }}
            gl={{ antialias: false, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor('#02030a')}
            className="touch-none"
          >
            <World focused={focused} onFocus={onFocus} labels={labels} mobile={mobile} />
            {!mobile && (
              <EffectComposer>
                <Bloom intensity={0.7} luminanceThreshold={0.35} luminanceSmoothing={0.4} mipmapBlur />
              </EffectComposer>
            )}
          </Canvas>
          {focused === null && <GalaxyLabels labels={labels} visited={visited} onSelect={onFocus} />}
        </GalaxyBoundary>
      )}

      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-3">
        <BackButton label="Volver a la carta" onClick={onBackToLetter} className="pointer-events-auto" />
        <div className="text-right">
          <h1 className="font-script text-3xl text-amber-200 sm:text-4xl">{TEXTOS.recuerdos}</h1>
          <p className="text-xs text-slate-400">{visited.size} de {MEMORIES.length} descubiertos</p>
        </div>
      </header>

      {!memory && webgl && !reduced && (
        <p className="pointer-events-none absolute inset-x-0 bottom-16 z-10 px-6 text-center text-xs text-slate-400">
          Arrastra para girar · pellizca o usa la rueda para acercar · toca una galaxia
        </p>
      )}

      <AnimatePresence>
        {memory && <MemoryDetailCard key="card" memory={memory} total={MEMORIES.length} onClose={onCloseMemory} onStep={step} />}
      </AnimatePresence>
      <AnimatePresence>{celebrate && <Celebration onClose={() => setCelebrate(false)} />}</AnimatePresence>
    </main>
  );
}
