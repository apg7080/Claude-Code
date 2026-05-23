'use client';

// scroll-demo.tsx — minimal scroll-driven scene to demonstrate the
// scroll-choreography pattern from skills/scroll-choreography.md.
// 3 beats: camera dolly + asset rotation tied to scroll progress 0-1.

import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ScrollControls, useScroll } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function MappedScene() {
  const scroll = useScroll();
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const p = scroll.offset; // 0..1

    // skills/scroll-choreography.md: write the map explicitly
    // 0.0 → 0.33: dolly camera from z=6 to z=3
    // 0.33 → 0.66: rotate asset 0 → PI
    // 0.66 → 1.0: dolly camera from z=3 to z=2, asset settles
    state.camera.position.z = THREE.MathUtils.lerp(6, 2, easeInOut(p));
    state.camera.lookAt(0, 0, 0);

    meshRef.current.rotation.y = p * Math.PI * 1.5;
    meshRef.current.rotation.x = Math.sin(p * Math.PI) * 0.3;
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[0.9, 0.28, 220, 32]} />
      <meshPhysicalMaterial
        color="#e8e3da"
        roughness={0.22}
        clearcoat={0.7}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function ScrollDemoScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 38 }}>
      <color attach="background" args={['#0a0a0a']} />
      <Environment preset="studio" environmentIntensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#fff5e6" />
      <directionalLight position={[-5, 3, 2]} intensity={0.4} color="#dbeeff" />
      <ScrollControls pages={3} damping={0.2}>
        <MappedScene />
      </ScrollControls>
    </Canvas>
  );
}
