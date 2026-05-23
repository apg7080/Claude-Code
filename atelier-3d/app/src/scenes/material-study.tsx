'use client';

// material-study.tsx — scaffold for the daily 30-min material drill.
// drills/material-study.md walks through the protocol.
// All material properties are leva-controlled so you can dial in fast.

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { useControls, folder } from 'leva';

function StudyMesh() {
  const material = useControls('Material', {
    color: '#e8e3da',
    roughness: { value: 0.2, min: 0, max: 1, step: 0.01 },
    metalness: { value: 0, min: 0, max: 1, step: 0.01 },
    clearcoat: { value: 0.7, min: 0, max: 1, step: 0.01 },
    clearcoatRoughness: { value: 0.1, min: 0, max: 1, step: 0.01 },
    envMapIntensity: { value: 0.9, min: 0, max: 3, step: 0.05 },
    Transmission: folder({
      transmission: { value: 0, min: 0, max: 1, step: 0.01 },
      thickness: { value: 0.5, min: 0, max: 5, step: 0.1 },
      ior: { value: 1.5, min: 1, max: 2.33, step: 0.01 },
    }),
    Iridescence: folder({
      iridescence: { value: 0, min: 0, max: 1, step: 0.01 },
      iridescenceIOR: { value: 1.3, min: 1, max: 2, step: 0.01 },
    }),
  });

  return (
    <mesh>
      <torusKnotGeometry args={[1, 0.3, 220, 32]} />
      <meshPhysicalMaterial {...material} />
    </mesh>
  );
}

export function MaterialStudyScene() {
  const env = useControls('Environment', {
    preset: {
      value: 'studio',
      options: ['studio', 'city', 'sunset', 'night', 'warehouse', 'dawn', 'forest', 'apartment'],
    },
    intensity: { value: 0.6, min: 0, max: 3, step: 0.05 },
  });

  return (
    <Canvas camera={{ position: [3, 1.5, 4.5], fov: 38 }}>
      <color attach="background" args={['#0a0a0a']} />
      <Environment preset={env.preset as 'studio'} environmentIntensity={env.intensity} />
      <StudyMesh />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
