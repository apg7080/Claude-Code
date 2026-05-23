'use client';

// hero-blank.tsx — starting scaffold for /build3d and drills.
// Demonstrates: Rig A lighting (skills/lighting.md), MeshPhysicalMaterial
// defaults (skills/materials.md), centered subject + studio HDRI
// (skills/composition.md).

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense } from 'react';
import { detectTier, tierBudget } from '@/lib/tier';

function Subject() {
  return (
    <mesh position={[0, 0.5, 0]} castShadow>
      <torusKnotGeometry args={[0.7, 0.22, 220, 32]} />
      <meshPhysicalMaterial
        color="#e8e3da"
        roughness={0.22}
        metalness={0}
        clearcoat={0.7}
        clearcoatRoughness={0.1}
        envMapIntensity={0.9}
      />
    </mesh>
  );
}

export function HeroBlankScene() {
  const tier = typeof window !== 'undefined' ? detectTier() : 'high';
  const budget = tierBudget[tier];

  return (
    <Canvas
      shadows={budget.shadows}
      dpr={budget.dpr}
      camera={{ position: [3, 1.6, 4.5], fov: 38 }}
    >
      <color attach="background" args={['#0a0a0a']} />
      <Suspense fallback={null}>
        {/* Rig A: studio HDRI + warm key + cool fill + white rim */}
        <Environment preset="studio" environmentIntensity={0.6} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.2}
          color="#fff5e6"
          castShadow={budget.shadows}
          shadow-mapSize={budget.shadows ? [2048, 2048] : undefined}
        />
        <directionalLight position={[-5, 3, 2]} intensity={0.4} color="#dbeeff" />
        <directionalLight position={[0, 2, -5]} intensity={0.8} color="#ffffff" />

        <Subject />

        {budget.shadows ? (
          <ContactShadows position={[0, -0.5, 0]} opacity={0.55} blur={2.4} far={4} />
        ) : null}

        {budget.postprocessing ? (
          <EffectComposer multisampling={0}>
            {/* skills/lighting.md: threshold > 1.0 so only emissives bloom */}
            <Bloom luminanceThreshold={1.2} intensity={0.35} mipmapBlur />
          </EffectComposer>
        ) : null}

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2.1}
        />
      </Suspense>
    </Canvas>
  );
}
