---
slug: half-day-build
length: half-day
cadence: monthly
skills: [materials, lighting, composition, motion, scroll-choreography, typography, mobile-3d-perf]
difficulty: advanced
---

# Half-day build

## Goal

Ship one complete *thing* — a hero, a section, a one-page experience — that
you'd be willing to show publicly. The point is the *finishing*, not the
inventing. Most 3D work dies in the last 20% of polish; this drill is that 20%.

## Reference

Optional. If using one, pick from `references/`. If not, pick a brief you've
been sitting on.

## Constraints

- **3.5 hours of focused build, plus 30 minutes for critique and post-mortem.**
- **One scene, one route.** No expanding scope mid-session.
- **Must include**: lighting rig, ≥2 material studies, scroll choreography
  (≥3 beats), type, mobile fallback or mobile-specific art direction.
- **Must pass `/critique` against a chosen reference before declaring done.**
- **Must run at 60fps on a mid-tier device** (test, don't assume).

## Setup

```bash
cd atelier-3d/app
git checkout -b drill/<date>-half-day
mkdir src/scenes/drill-half-day-<date>
# build a fresh route at src/app/drill-half-day-<date>/page.tsx
```

## Steps

1. **0–15 min**: brief in writing. What is this? Who's it for? One sentence
   each.
2. **15–45 min**: storyboard 3–5 beats (see `drills/scroll-beat-storyboard.md`).
3. **45 min – 2 hr**: build. Light, material, geometry, camera path.
4. **2 hr – 3 hr**: type, copy, transitions, mobile.
5. **3 hr – 3.5 hr**: polish pass. Lighting nudges, easing tweaks,
   postprocessing tune. Resist adding features.
6. **3.5 hr – 4 hr**: critique + post-mortem. Log lessons to
   `decisions/<date>.md` and update `skills/*` if a new principle emerged.

## Critique prompts

```
/critique against references/<your-chosen-ref>.yaml
```

Then:

- "What did I learn this build that should become a skills/ line?"
- "What did I get away with that I shouldn't have?"
- "If I had one more hour, what would I change first?"
- "If I had to cut something to ship it, what would go?"

## Why monthly

Half-day builds are the integration test for your taste. Too often, you'll
burn out. Too rarely, you'll lose the integration practice. Monthly is the
balance.
