# Reference library

Annotated registry of award-level 3D web work. Each entry is a YAML file
capturing not just "this site is cool" but *what specifically* makes it work
and which technique it embodies.

This is the ground truth for `/critique` and the vocabulary for `/build3d`.

## Adding a reference

```yaml
# references/<slug>.yaml
title: "Lusion — 2024 Portfolio"
url: https://lusion.co
captured: 2025-10-12
tags: [portfolio, scroll-narrative, particles, depth-stacking]

what_it_does_well:
  - Parallax depth without ever feeling gimmicky — three planes, each on
    a different scroll multiplier, sells the diorama.
  - Type integrates with the 3D rather than floating over it; statements
    appear *inside* the scene, occluded by foreground geometry.
  - Loading state is itself a design moment, not a fallback.

what_it_avoids:
  - Bloom on everything (threshold ~1.2, only emissives glow).
  - Auto-playing tours; user controls the entire scroll.

techniques:
  - depth_stacking: 3 parallax layers with scroll multipliers [0.7, 1.0, 1.3]
  - integrated_type: drei <Html> anchored to 3D, with occlusion
  - scroll_mode: pinned scenes with hard snap

anti_pattern_alternative: |
  The cliched version would put all type in HTML overlay with z-index, and
  parallax via translate3d on scroll listeners. The result feels like 2017
  Apple — smooth but flat. The depth-stacking technique used here is what
  separates 2024-era 3D from 2017-era parallax.

mobile_handling: |
  Mobile is a different page — single-plane, taller layout, scroll-driven
  reveals instead of pinned scenes. Not a "responsive" version of desktop.
```

## What goes in

Only **award-level** or **technique-defining** work. Sites that win Awwwards,
get cited at FWA, or pioneer a specific technique. Quality > quantity. A
library of 30 well-annotated references is more useful than 300 thin ones.

## What stays out

- Bandwagon riders (sites that copy a technique without earning it)
- Tech demos (Three.js examples site) — useful for code, not for taste
- Single-page agency portfolios that are mostly empty (they look great because
  there's nothing on them)
