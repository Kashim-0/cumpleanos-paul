'use client';

import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import type { MemoryItem } from '@/types/app';
import { easeOutExpo, makeSpiral, orbitPosition, type Layout } from './galaxyMath';

interface Props {
  memory: MemoryItem;
  layout: Layout;
  dot: THREE.Texture;
  progress: RefObject<number>;
  /** posiciones vivas, para que la cámara sepa a dónde volar */
  registry: RefObject<Map<number, THREE.Vector3>>;
  focused: number | null;
  onSelect: (id: number) => void;
}

export function MemoryNode({ memory, layout, dot, progress, registry, focused, onSelect }: Props) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const angle = useRef(memory.initialAngle);
  const [hover, setHover] = useState(false);
  const color = memory.colorHex;
  const { positions, colors } = useMemo(
    () => makeSpiral({ count: 650, radius: 1.05, branches: 3, inner: '#ffffff', outer: color }),
    [color],
  );
  const orbit = useMemo(() => {
    const v = new THREE.Vector3();
    return Array.from({ length: 129 }, (_, i) => orbitPosition(memory, (i / 128) * Math.PI * 2, 1, layout, v).clone());
  }, [memory, layout]);

  useEffect(() => () => { document.body.style.cursor = 'auto'; }, []);

  useFrame((_, delta) => {
    if (!group.current || !spin.current) return;
    // La traslación se pausa al enfocar un recuerdo
    if (focused === null && !hover) angle.current += delta * memory.orbitSpeed;
    const e = easeOutExpo(progress.current);
    orbitPosition(memory, angle.current, e, layout, group.current.position);
    registry.current.set(memory.id, group.current.position);
    spin.current.rotation.y -= delta * 0.35;
    const target = (hover || focused === memory.id ? 1.3 : 1) * Math.max(0.001, e);
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, target, 8, delta));
  });

  const select = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > 8) return; // era un arrastre para girar, no un toque
    onSelect(memory.id);
  };

  return (
    <>
      <Line points={orbit} color={color} transparent opacity={focused === null ? 0.13 : 0.04} lineWidth={1} />
      <group ref={group}>
        {/* Inclinación fija por fuera y giro por dentro: el disco nunca queda de canto */}
        <group rotation={[0.3, 0, 0.18]}>
        <group ref={spin}>
          <points frustumCulled={false}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[positions, 3]} />
              <bufferAttribute attach="attributes-color" args={[colors, 3]} />
            </bufferGeometry>
            <pointsMaterial map={dot} size={0.13} sizeAttenuation vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
          </points>
        </group>
        </group>
        <sprite scale={1.1}>
          <spriteMaterial map={dot} color={color} transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
        {/* Área de toque generosa e invisible */}
        <mesh
          onClick={select}
          onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { setHover(false); document.body.style.cursor = 'auto'; }}
        >
          <sphereGeometry args={[1.5, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
    </>
  );
}
