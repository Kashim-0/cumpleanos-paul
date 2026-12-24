'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

export function overviewPosition(aspect: number) {
  const portrait = aspect < 0.85;
  const elevation = portrait ? 1.08 : 0.55; // radianes: en vertical se mira más desde arriba
  const halfTan = Math.tan(THREE.MathUtils.degToRad(25));
  const distance = portrait
    ? Math.max(12 / (halfTan * aspect), 40)
    : Math.max(21 / (halfTan * aspect), 34);
  return new THREE.Vector3(0, Math.sin(elevation) * distance, Math.cos(elevation) * distance);
}

interface Props { focused: number | null; registry: RefObject<Map<number, THREE.Vector3>> }

export function CameraRig({ focused, registry }: Props) {
  const controls = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();
  const flying = useRef(false);
  const shift = useRef(new THREE.Vector2());
  const desired = useRef(new THREE.Vector3());
  const origin = useRef(new THREE.Vector3());
  const aspect = size.width / size.height;

  // Posición inicial y al girar el teléfono
  useEffect(() => {
    camera.position.copy(overviewPosition(aspect));
    controls.current?.target.set(0, 0, 0);
    controls.current?.update();
    if (focused !== null) flying.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aspect, camera]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current && focused === null) { first.current = false; return; }
    first.current = false;
    flying.current = true;
  }, [focused]);

  useFrame((_, delta) => {
    const c = controls.current;
    if (!c) return;
    const k = 1 - Math.exp(-3.6 * delta);
    const node = focused !== null ? registry.current.get(focused) : undefined;

    if (node) {
      // Vista cercana, un poco por encima y desde el lado exterior de la órbita
      desired.current.copy(node).setY(0).normalize().multiplyScalar(4.6);
      desired.current.add(node).y += 3;
      camera.position.lerp(desired.current, k);
      c.target.lerp(node, k);
      camera.lookAt(c.target);
    } else if (flying.current) {
      desired.current.copy(overviewPosition(aspect));
      camera.position.lerp(desired.current, k);
      c.target.lerp(origin.current, k);
      camera.lookAt(c.target);
      if (camera.position.distanceTo(desired.current) < 0.4) flying.current = false;
    }
    c.enabled = focused === null && !flying.current;
    if (c.enabled) c.update();

    // Desplaza el encuadre para que la galaxia no quede tapada por la tarjeta
    const wide = size.width >= 768;
    const tx = node && wide ? Math.min(230, size.width * 0.2) : 0;
    const ty = node && !wide ? size.height * 0.24 : 0;
    shift.current.x = THREE.MathUtils.lerp(shift.current.x, tx, k);
    shift.current.y = THREE.MathUtils.lerp(shift.current.y, ty, k);
    (camera as THREE.PerspectiveCamera).setViewOffset(size.width, size.height, shift.current.x, shift.current.y, size.width, size.height);
  });

  return <OrbitControls ref={controls} enableDamping dampingFactor={0.08} enablePan={false} minDistance={10} maxDistance={130} rotateSpeed={0.6} />;
}
