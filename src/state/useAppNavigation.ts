'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppState, LetterPhase } from '@/types/app';

const START: AppState = { view: 'INTRO', letterPhase: 'FLYING_IN', videoOpen: false, focusedMemory: null };

interface HistoryEntry { app: AppState; depth: number }

function toHash(s: AppState): string {
  if (s.view === 'LETTER') return s.videoOpen ? '#video' : '#carta';
  if (s.view === 'GALAXY') return s.focusedMemory ? `#galaxia-${s.focusedMemory}` : '#galaxia';
  if (s.view === 'RPG_SHEET') return '#tech';
  return '';
}

function fromHash(hash: string): AppState {
  const reading: AppState = { ...START, view: 'LETTER', letterPhase: 'LETTER_READING' };
  if (hash === '#carta') return reading;
  if (hash === '#video') return { ...reading, videoOpen: true };
  if (hash === '#tech') return { ...reading, view: 'RPG_SHEET' };
  const m = /^#galaxia(?:-(10|[1-9]))?$/.exec(hash);
  if (m) return { ...reading, view: 'GALAXY', focusedMemory: m[1] ? Number(m[1]) : null };
  return START;
}

/**
 * Máquina de estados sincronizada con el historial del navegador,
 * para que el botón "Atrás" (o el gesto del celular) no saque al usuario de la web.
 */
export function useAppNavigation() {
  const [state, setState] = useState<AppState>(START);
  const [ready, setReady] = useState(false);
  const current = useRef<HistoryEntry>({ app: START, depth: 0 });

  const commit = useCallback((app: AppState, mode: 'push' | 'replace') => {
    const depth = current.current.depth + (mode === 'push' ? 1 : 0);
    current.current = { app, depth };
    const url = `${window.location.pathname}${window.location.search}${toHash(app)}`;
    // Next.js guarda datos propios en history.state: hay que conservarlos.
    const data = { ...window.history.state, paul: current.current };
    window.history[mode === 'push' ? 'pushState' : 'replaceState'](data, '', url);
    setState(app);
  }, []);

  useEffect(() => {
    const saved = window.history.state?.paul as HistoryEntry | undefined;
    const initial = saved?.app ?? fromHash(window.location.hash);
    current.current = { app: initial, depth: saved?.depth ?? 0 };
    commit(initial, 'replace');
    setReady(true);

    const onPop = (e: PopStateEvent) => {
      const entry = (e.state?.paul as HistoryEntry | undefined) ?? { app: fromHash(window.location.hash), depth: 0 };
      current.current = entry;
      setState(entry.app);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [commit]);

  const go = useCallback(
    (patch: Partial<AppState>, mode: 'push' | 'replace' = 'push') =>
      commit({ ...current.current.app, videoOpen: false, focusedMemory: null, ...patch }, mode),
    [commit],
  );

  /** Cierra una capa superpuesta (video o recuerdo) sin dejar entradas fantasma. */
  const closeLayer = useCallback(() => {
    if (current.current.depth > 0) window.history.back();
    else go({}, 'replace');
  }, [go]);

  return {
    state,
    ready,
    openLetter: useCallback(() => go({ view: 'LETTER', letterPhase: 'FLYING_IN' }), [go]),
    setPhase: useCallback((letterPhase: LetterPhase) => go({ view: 'LETTER', letterPhase }, 'replace'), [go]),
    backToLetter: useCallback(() => go({ view: 'LETTER', letterPhase: 'LETTER_READING' }), [go]),
    goHome: useCallback(() => go({ view: 'INTRO', letterPhase: 'FLYING_IN' }), [go]),
    openGalaxy: useCallback(() => go({ view: 'GALAXY' }), [go]),
    openTech: useCallback(() => go({ view: 'RPG_SHEET' }), [go]),
    openVideo: useCallback(() => go({ videoOpen: true }), [go]),
    focusMemory: useCallback(
      (id: number) => go({ view: 'GALAXY', focusedMemory: id }, current.current.app.focusedMemory ? 'replace' : 'push'),
      [go],
    ),
    closeLayer,
  };
}
