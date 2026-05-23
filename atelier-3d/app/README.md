# atelier-3d-app

Vite + React + React Router + React Three Fiber starter for Atelier.

> **Stack note:** This was originally scaffolded on Next.js 15. Swapped to Vite
> after a Socket Security supply-chain audit. See `../SECURITY-AUDIT.md`
> for the full reasoning.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173.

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
├─ main.tsx              # Vite entry, mounts <RouterProvider />
├─ router.tsx            # createBrowserRouter + RootLayout (Lenis)
├─ globals.css           # Tailwind layers + Lenis CSS
├─ routes/               # One file per route
├─ components/           # Reusable React (SmoothScrollProvider)
├─ scenes/               # 3D scenes (one per route or per drill)
├─ shaders/              # Custom GLSL when going custom
└─ lib/                  # Tier detection, scroll helpers, math utils
```

## Conventions

- Every scene file starts with a comment naming the skills/ principles it
  applies. This is how the design intelligence stays connected to the code.
- New drills create new scene files: `src/scenes/drill-<date>-<slug>.tsx`,
  with a matching `src/routes/drill-<date>-<slug>.tsx` and a route entry in
  `src/router.tsx`.
- Tier-aware: `detectTier()` from `lib/tier.ts` gates shadows,
  postprocessing, DPR, particle counts. See `../skills/mobile-3d-perf.md`.
- Custom shaders live in `src/shaders/` and are imported by scene files.
