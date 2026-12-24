import * as THREE from 'three';
import type { MemoryItem } from '@/types/app';

export interface Layout { xScale: number; zScale: number }

/** En pantallas verticales la órbita se estrecha y se alarga para aprovechar el alto. */
export const layoutFor = (aspect: number): Layout =>
  aspect < 0.85 ? { xScale: 0.5, zScale: 1.05 } : { xScale: 1, zScale: 0.82 };

export function orbitPosition(m: MemoryItem, angle: number, spread: number, layout: Layout, out: THREE.Vector3) {
  const x = Math.cos(angle) * m.orbitRadius * layout.xScale;
  const z = Math.sin(angle) * m.orbitRadius * layout.zScale;
  return out.set(x, z * Math.sin(m.orbitInclination), z * Math.cos(m.orbitInclination)).multiplyScalar(spread);
}

export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Textura de resplandor circular (evita las partículas cuadradas). */
export function makeDotTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.7)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

interface SpiralOptions { count: number; radius: number; branches: number; inner: string; outer: string }

export function makeSpiral({ count, radius, branches, inner, outer }: SpiralOptions) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const a = new THREE.Color(inner);
  const b = new THREE.Color(outer);
  const mixed = new THREE.Color();
  const jitter = () => Math.pow(Math.random(), 2) * (Math.random() < 0.5 ? -1 : 1);
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 1.6) * radius;
    const angle = ((i % branches) / branches) * Math.PI * 2 + (r / radius) * 4.2;
    const spread = 0.12 * radius + 0.14 * r;
    positions.set(
      [Math.cos(angle) * r + jitter() * spread, jitter() * spread * 0.5, Math.sin(angle) * r + jitter() * spread],
      i * 3,
    );
    mixed.copy(a).lerp(b, r / radius).toArray(colors, i * 3);
  }
  return { positions, colors };
}
