# Mobile 3D performance

3D on mobile is the make-or-break test of whether a site ships. Most "amazing"
3D portfolios are unusable on a 3-year-old Android. This skill exists so we
never ship one of those.

## Budget

Target for a mid-tier Android (Pixel 5a class, ~2GB GPU memory equivalent):

- **First contentful paint**: < 2.0s on 4G
- **Time to interactive 3D**: < 3.5s on 4G
- **Frame rate**: stable 60fps on hero scene; 30fps acceptable on heavy beats
  if visually justified
- **GPU memory**: keep total texture+geometry under 150MB
- **JS bundle**: 3D-related code under 250KB gzipped (excluding Three.js core)

If you can't hit these, *the design must change*, not the budget.

## What costs the most

Order of magnitude perf cost, worst first:

1. **Transmission / refraction** (glass) — refracts the entire scene per pixel
2. **Heavy postprocessing chains** (bloom + DOF + chromatic aberration + noise)
3. **Real-time shadows** on dynamic geometry
4. **High-poly geometry** (>50k tris per asset)
5. **4K textures** (any one of them, anywhere)
6. **Particle systems** with > 5000 particles
7. **Complex custom shaders** with many uniform updates per frame
8. **Many small draw calls** (vs. instanced or batched geometry)

## Mitigations

### Tier the experience

```ts
const tier = detectTier(); // 'low' | 'mid' | 'high'

<Canvas
  shadows={tier !== 'low'}
  dpr={tier === 'low' ? 1 : tier === 'mid' ? 1.5 : 2}
>
  <Scene quality={tier} />
</Canvas>
```

Use `@react-three/uikit-default` or the `detect-gpu` package, or roll your own:
ratio of `navigator.hardwareConcurrency`, `deviceMemory`, and a quick
GPU-fingerprint test on first paint.

### Asset budget

- Hero asset: 30k tris max, 2K textures max (1K on mobile)
- Background assets: 5k tris, 512px textures
- Use Draco or Meshopt compression on all GLTF/GLB
- Use KTX2 / Basis textures (10× smaller than PNG, faster GPU upload)

### Render budget

- Suspend background ambient motion when scene off-screen (`IntersectionObserver`)
- `useFrame` only what changes — gate everything else behind a `needsUpdate` flag
- Use `<PerformanceMonitor>` from drei to auto-degrade quality when FPS drops

### Fallback

Every scroll-driven 3D experience needs a non-3D fallback:

```tsx
{tier === 'low' ? <StaticHeroImage /> : <Hero3D />}
```

The static fallback is the best frame of the 3D scene, rendered offline as a
2K JPEG. It should be designed as good 2D art, not "the 3D scene minus motion."

## Profiling routine

Before shipping:

1. Open page on a real mid-tier Android (not Chrome DevTools throttling — real
   device). DevTools throttle lies about GPU.
2. Run for 60 seconds, scrolling normally.
3. Check `chrome://inspect` Performance recording: any frame > 16.6ms is a bug.
4. Check Memory tab: leak after 2 minutes of scroll = leak in `useFrame`
   subscription or geometry/material disposal.
5. Battery temp test: phone hot after 3 min = redesign.

## Anti-patterns I won't ship

- Loading the full GLTF before showing any content (use suspense + low-poly placeholder)
- Postprocessing chain on mobile that's identical to desktop
- Animated noise textures (regenerated per frame on CPU)
- `<Cloud>` or `<Sparkles>` with default density on mobile
- 4K HDRIs on mobile — use a 512px baked env instead
- More than 2 simultaneous transmissive materials
- Real-time shadows on > 4 dynamic objects

## When the design demands what mobile can't deliver

Two acceptable resolutions:

1. **Redesign the mobile experience.** Different art direction, different
   beats, simpler scenes. Most award-level mobile 3D is *a different page*,
   not the desktop page scaled down.
2. **Ship desktop-only as a "Best on desktop" badge.** Acceptable for art
   pieces and portfolios. Not acceptable for product sites or anything with
   conversion intent.

**Never:** ship a janky mobile fallback that "kind of works." That's the
Maverick failure: shipping something that looks impressive in the demo and
breaks in the user's hand.
