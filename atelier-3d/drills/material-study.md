---
slug: material-study
length: 30min
cadence: daily
skills: [materials, lighting]
difficulty: beginner
---

# Daily material study

## Goal

Build instinct for the four material properties that separate "looks AI-made"
from "looks crafted": roughness, metalness, clearcoat, env-map intensity.

## Reference

Pick a real-world object near you. Look at it. Notice how light falls on it.

Or: pull a still from a film, a product photograph, a piece of industrial
design.

## Constraints

- **30 minutes.**
- **One geometry primitive only** (sphere, torus, rounded cube).
- **No textures.** Material properties only.
- **Match the feeling** of the reference, not the form.

## Setup

```tsx
// src/scenes/drill-material-<date>.tsx
<Canvas>
  <Environment preset="studio" />  {/* try sunset, city, night */}
  <mesh>
    <torusKnotGeometry args={[1, 0.3, 200, 32]} />
    <meshPhysicalMaterial
      roughness={0.2}
      metalness={0}
      clearcoat={0.8}
      clearcoatRoughness={0.1}
      // tune in leva
    />
  </mesh>
  <OrbitControls />
</Canvas>
```

Add a leva control panel for every material property. Tweak live.

## Steps

1. **0–10 min**: stare at reference. Identify roughness band (rough/satin/glossy/wet),
   metal vs dielectric, presence of clearcoat, ambient brightness.
2. **10–25 min**: dial it in with leva. Don't add geometry. Don't add lights
   beyond the environment.
3. **25–30 min**: screenshot both side-by-side. Log the final values via
   `/decide` so they become reusable presets.

## Critique prompts

- "What property am I still wrong on? Be specific (over/under a band)."
- "What ambient environment would *also* work for this material?"
- "If I had to ship this on mobile, which property would I sacrifice first?"

## Why daily

Material judgment is a perceptual skill — like color matching for painters.
It only sharpens with reps. 30 minutes a day for a month and you'll dial in
"premium glass" or "matte ceramic" in 90 seconds.
