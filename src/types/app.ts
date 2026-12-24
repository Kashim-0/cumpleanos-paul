export type AppView = 'INTRO' | 'LETTER' | 'GALAXY' | 'RPG_SHEET';

export type LetterPhase = 'FLYING_IN' | 'CLOSED' | 'ENVELOPE_OPEN' | 'LETTER_READING';

/** Un único objeto describe la pantalla: así no pueden quedar dos escenas superpuestas. */
export interface AppState {
  view: AppView;
  letterPhase: LetterPhase;
  videoOpen: boolean;
  /** id del recuerdo enfocado (1..10) o null si se ve la galaxia completa */
  focusedMemory: number | null;
}

export interface MemoryItem {
  id: number;
  title: string;
  dateLabel: string;
  imageSrc: string;
  description: string;
  colorHex: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitInclination: number;
  initialAngle: number;
}

export interface PlayerStat {
  key: string;
  label: string;
  value: number;
  flavorText: string;
  color: string;
}

export type Rarity = 'ÉPICO' | 'LEGENDARIO' | 'MÍTICO';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  rarity: Rarity;
  unlockedAt: string;
}

export interface MissionItem {
  id: string;
  codename: string;
  title: string;
  imageSrc: string;
  summary: string;
}
