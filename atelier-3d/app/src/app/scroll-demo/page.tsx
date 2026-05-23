import { ScrollDemoScene } from '@/scenes/scroll-demo';

export default function ScrollDemoPage() {
  return (
    <main className="h-screen w-screen relative">
      <ScrollDemoScene />
      <div className="absolute top-8 left-8 max-w-md pointer-events-none">
        <h1 className="font-display text-4xl md:text-5xl tracking-tight leading-none">
          Scroll choreography.
        </h1>
        <p className="mt-3 text-neutral-400 text-sm font-mono">
          3 beats · ScrollControls · explicit progress map
        </p>
        <p className="mt-12 text-xs text-neutral-600 font-mono">
          ↓ scroll
        </p>
      </div>
    </main>
  );
}
