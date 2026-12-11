import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Smooth pointer-parallax camera controller with subtle breathing drift.
 */
export default function CameraController({ reducedMotion = false }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 10.5));

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    const desiredX = pointer.x * 0.85 + Math.sin(t * 0.25) * 0.22;
    const desiredY = pointer.y * 0.5 + Math.cos(t * 0.2) * 0.16;
    const desiredZ = 10.5 + Math.sin(t * 0.15) * 0.25;

    target.current.set(desiredX, desiredY, desiredZ);
    camera.position.lerp(target.current, 0.045);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
