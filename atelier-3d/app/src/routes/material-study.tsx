import { MaterialStudyScene } from '@/scenes/material-study';

export default function MaterialStudyRoute() {
  return (
    <main className="h-screen w-screen relative">
      <MaterialStudyScene />
      <div className="absolute top-8 left-8 max-w-md pointer-events-none">
        <h1 className="font-display text-4xl md:text-5xl tracking-tight leading-none">
          Material study.
        </h1>
        <p className="mt-3 text-neutral-400 text-sm font-mono">
          30 min · leva-controlled physical material · drills/material-study.md
        </p>
      </div>
    </main>
  );
}
