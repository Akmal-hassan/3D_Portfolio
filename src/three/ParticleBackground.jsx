import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Restrained atmospheric dust motes for the editorial Hero studio space.
 * Uses a single InstancedMesh draw call and warm/lavender subtle hues.
 */
export default function ParticleBackground({ isMobile = false, reducedMotion = false }) {
  const meshRef = useRef(null);
  const count = isMobile ? 48 : 110;

  const { particles, dummy, colors } = useMemo(() => {
    const temp = [];
    const palette = [
      new THREE.Color('#F5F3EF'),
      new THREE.Color('#B6A9D6'),
      new THREE.Color('#DCE4D7'),
      new THREE.Color('#829B72'),
    ];
    const colorArray = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      temp.push({
        x: (Math.random() - 0.5) * 18,
        y: (Math.random() - 0.5) * 10,
        z: -1.5 - Math.random() * 8,
        scale: 0.014 + Math.random() * 0.028,
        speed: 0.12 + Math.random() * 0.28,
        offset: Math.random() * Math.PI * 2,
      });

      const chosen = palette[i % palette.length];
      colorArray[i * 3] = chosen.r;
      colorArray[i * 3 + 1] = chosen.g;
      colorArray[i * 3 + 2] = chosen.b;
    }

    return { particles: temp, dummy: new THREE.Object3D(), colors: colorArray };
  }, [count]);

  const geometry = useMemo(() => new THREE.SphereGeometry(1, 8, 8), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0.38,
      }),
    []
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < count; i += 1) {
      mesh.setColorAt(
        i,
        new THREE.Color(colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2])
      );
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [colors, count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock, pointer }) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = clock.getElapsedTime();
    const px = reducedMotion ? 0 : pointer.x * 0.35;
    const py = reducedMotion ? 0 : pointer.y * 0.25;

    for (let i = 0; i < count; i += 1) {
      const p = particles[i];
      const bob = reducedMotion ? 0 : Math.sin(t * p.speed + p.offset) * 0.25;
      dummy.position.set(p.x + px * 0.3, p.y + bob + py * 0.2, p.z);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} frustumCulled={false} />;
}
