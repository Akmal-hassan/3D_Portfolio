import { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

class ContactSceneBoundary extends Component {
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

function EditorialSculpture({ reducedMotion }) {
  const groupRef = useRef(null);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.3 + t * 0.08,
      0.04
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.16 + 0.18,
      0.04
    );
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={groupRef} position={[0.4, 0, 0]}>
        <mesh rotation={[0.4, 0.2, 0]}>
          <torusGeometry args={[2.1, 0.28, 28, 96]} />
          <meshStandardMaterial color="#B6A9D6" roughness={0.38} metalness={0.22} />
        </mesh>
        <mesh rotation={[-0.5, 0.7, 0.3]}>
          <torusGeometry args={[1.45, 0.18, 24, 80]} />
          <meshStandardMaterial color="#829B72" roughness={0.44} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshStandardMaterial color="#6551A5" roughness={0.32} metalness={0.28} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Subtle sculptural 3D accent for the Contact section.
 */
export default function ContactBgScene({ inView = true, dpr = [1, 1.5], reducedMotion = false }) {
  return (
    <ContactSceneBoundary>
      <Canvas
        dpr={dpr}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 7.2], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.85} color="#F5F3EF" />
        <directionalLight position={[5, 6, 5]} intensity={1.35} color="#FFFFFF" />
        <pointLight position={[-4, -3, 4]} intensity={0.9} color="#6551A5" />
        <Suspense fallback={null}>
          <EditorialSculpture reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </ContactSceneBoundary>
  );
}
