import { HeroBlankScene } from '@/scenes/hero-blank';

export default function HeroBlankRoute() {
  return (
    <main className="h-screen w-screen relative">
      <HeroBlankScene />
      <div className="absolute top-8 left-8 max-w-md pointer-events-none">
        <h1 className="font-display text-5xl md:text-7xl tracking-tight leading-none">
          Hero blank.
        </h1>
        <p className="mt-3 text-neutral-400 text-sm font-mono">
          Rig A lighting · clearcoat physical material · studio HDRI
        </p>
      </div>
      <div className="absolute bottom-8 left-8 text-xs text-neutral-600 font-mono">
        src/scenes/hero-blank.tsx
      </div>
    </main>
  );
}
