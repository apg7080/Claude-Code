# atelier-3d-app

Next.js 15 + React Three Fiber starter for Atelier.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes

- `/` — index, links to scenes
- `/hero-blank` — starting scaffold for `/build3d` and drills; Rig A lighting
  + physical material + studio HDRI
- `/material-study` — leva-controlled material drill scaffold (see
  `../drills/material-study.md`)
- `/scroll-demo` — minimal scroll-choreography example, 3 beats, drei
  `<ScrollControls>` + explicit progress map

## Layout

```
src/
├─ app/                  # Next.js app router
├─ components/           # Reusable React (e.g., SmoothScrollProvider)
├─ scenes/               # 3D scenes (one per route or per drill)
├─ shaders/              # Custom GLSL when going custom
└─ lib/                  # Tier detection, scroll helpers, math utils
```

## Conventions

- Every scene file starts with a comment naming the skills/ principles it
  applies. This is how the design intelligence stays connected to the code.
- New drills create new scene files: `src/scenes/drill-<date>-<slug>.tsx`.
- Tier-aware: `detectTier()` from `lib/tier.ts` gates shadows,
  postprocessing, DPR, particle counts. See `skills/mobile-3d-perf.md`.
- Custom shaders live in `src/shaders/` and are imported by scene files.
