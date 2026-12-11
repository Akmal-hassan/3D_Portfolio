import { Component, Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import CameraController from './CameraController';
import ParticleBackground from './ParticleBackground';

class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

/**
 * Subtle architectural studio rings positioned behind the portrait stage,
 * responding gently to pointer movement without visual clutter.
 */
function ArchitecturalStudioRig({ isMobile, reducedMotion }) {
  const groupRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  useEffect(() => {
    return () => {
      // Geometries inside JSX are disposed automatically by R3F on unmount
    };
  }, []);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.14,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.09,
        0.04
      );
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.07;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.05;
    }
  });

  const baseX = isMobile ? 0 : 2.35;

  return (
    <group ref={groupRef} position={[baseX, 0.15, -2.6]}>
      {/* Fine matte lavender architectural ring */}
      <mesh ref={ringARef} rotation={[0.42, 0.28, 0]}>
        <torusGeometry args={[2.85, 0.012, 16, 96]} />
        <meshStandardMaterial
          color="#B6A9D6"
          roughness={0.45}
          metalness={0.35}
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Secondary sage green hairline orbit */}
      <mesh ref={ringBRef} rotation={[-0.36, 0.55, 0.2]}>
        <torusGeometry args={[3.35, 0.009, 16, 96]} />
        <meshStandardMaterial
          color="#829B72"
          roughness={0.5}
          metalness={0.25}
          transparent
          opacity={0.34}
        />
      </mesh>
    </group>
  );
}

/**
 * Calm, editorial Three.js studio backdrop for the Hero section.
 */
export default function Scene({
  inView = true,
  isMobile = false,
  dpr = [1, 1.5],
  reducedMotion = false,
}) {
  return (
    <ThreeErrorBoundary>
      <Canvas
        dpr={dpr}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 10.5], fov: 42, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.55} color="#F5F3EF" />
        <directionalLight position={[5, 6, 6]} intensity={1.15} color="#F5F3EF" />
        <pointLight position={[-4, 2, 3]} intensity={1.2} color="#6551A5" distance={16} />
        <pointLight position={[4, -2, 3]} intensity={0.9} color="#829B72" distance={14} />

        <Suspense fallback={null}>
          <CameraController reducedMotion={reducedMotion} />
          <ParticleBackground isMobile={isMobile} reducedMotion={reducedMotion} />
          <ArchitecturalStudioRig isMobile={isMobile} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </ThreeErrorBoundary>
  );
}
