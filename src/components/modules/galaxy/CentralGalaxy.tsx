'use client';

import { useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { easeOutExpo, makeSpiral } from './galaxyMath';

interface Props { count: number; progress: RefObject<number>; dot: THREE.Texture }

export function CentralGalaxy({ count, progress, dot }: Props) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Sprite>(null);
  const { positions, colors } = useMemo(
    () => makeSpiral({ count, radius: 6.2, branches: 3, inner: '#fff3c4', outer: '#3b82f6' }),
    [count],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.08;
    // Big Bang: escalar el grupo evita recalcular 9 000 partículas en cada cuadro
    const e = easeOutExpo(progress.current);
    group.current.scale.setScalar(Math.max(0.001, e));
    if (core.current) {
      const flash = 1 + (1 - e) * 5;
      core.current.scale.setScalar((3 + Math.sin(state.clock.elapsedTime * 1.4) * 0.18) * flash / Math.max(e, 0.15));
    }
  });

  return (
    <group ref={group}>
      {/* frustumCulled=false: la galaxia no debe desaparecer al acercar la cámara a otra */}
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial map={dot} size={0.16} sizeAttenuation vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <sprite ref={core}>
        <spriteMaterial map={dot} color="#ffd98a" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}
