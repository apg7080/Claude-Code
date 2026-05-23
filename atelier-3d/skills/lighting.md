# Lighting

How light is set up in a 3D scene. Lighting is 60% of why something looks
expensive vs. AI-generic.

## Default rigs

Three rigs that cover 80% of work. Memorize.

### Rig A: "Premium product"
- Key: `directionalLight`, position `[5, 5, 5]`, intensity 1.2, color `#fff5e6` (warm)
- Fill: `directionalLight`, position `[-5, 3, 2]`, intensity 0.4, color `#dbeeff` (cool)
- Rim: `directionalLight`, position `[0, 2, -5]`, intensity 0.8, color `#fff` (white)
- Ambient: `<Environment preset="studio" />`, intensity 0.6
- Use for: product reveals, hero hardware, tech demos.

### Rig B: "Editorial / fashion"
- Single hard key: `spotLight`, position `[0, 8, 4]`, angle 0.4, penumbra 0.5, intensity 3
- HDRI: a *neutral* environment, intensity 0.2 (just enough to fill blacks)
- Ground bounce: `directionalLight`, position `[0, -3, 0]`, intensity 0.15
- Use for: dramatic single-subject shots, fashion-y editorial, art pieces.

### Rig C: "Cinematic atmospheric"
- Key: `directionalLight` from `[3, 4, 2]`, intensity 0.8, color `#ffd6a5`
- Volumetric: `<Sparkles>` or particles in a cone, low density
- Fog: scene fog, color matched to key color, near 5 / far 25
- HDRI: `sunset` or custom, intensity 0.4
- Use for: scroll-narrative pages, "feels like a film," storytelling.

## Color temperature

Mix warm + cool. A scene lit with one color temperature looks flat.

- Pair warm key (3000–3500K equivalent) with cool fill (6000–7000K)
- Or the reverse: cool key, warm rim
- Never warm + warm or cool + cool — looks AI-generated

Color values that work:
- Warm light: `#fff5e6`, `#ffe0c2`, `#ffd6a5`
- Neutral light: `#ffffff`, `#f5f5f0`
- Cool light: `#dbeeff`, `#c9e3ff`, `#a9d0ff`

## Shadows

- Default to soft shadows: `shadow-mapSize` `[2048, 2048]`, `shadow.radius` 4–8.
- Hard shadows only when the look is committed to it (Rig B).
- Contact shadows (drei `<ContactShadows>`) under hero assets give them weight.
  Tune `opacity` 0.4–0.7 and `blur` 1.5–3.
- Self-shadowing eats perf — disable on mobile via `castShadow={isMobile ? false : true}`.

## Bloom and emissive

Emissive + bloom is the "premium glow" pattern.

- Set material `emissive` color, `emissiveIntensity` 1.5–3
- Add `<EffectComposer>` with `<Bloom luminanceThreshold={1.0} intensity={0.4}
  mipmapBlur />`
- The threshold > 1.0 is the trick — only emissive surfaces bloom, the rest of
  the scene stays clean.

Anti-pattern: bloom on everything (threshold 0). The whole scene glows; nothing
draws the eye. Reads as cheap.

## What I do not do

- **No three-point rig with equal intensities.** Always asymmetric.
- **No ambient light source** as the main fill — use HDRI environment.
- **No pure black shadows.** Floor shadow color should pick up the dominant
  fill color (often a desaturated cool).
- **No flickering lights** as a "feature." They're a 1998 trick.
- **No lighting design without an HDRI.** Even a 64x64 baked env makes
  materials a different category of believable.

## Mobile

- Halve `shadow-mapSize` (1024 instead of 2048).
- Skip contact shadows below tablet.
- Disable shadows entirely on low-end via `<Canvas shadows={!isLowEnd}>`.
- Use a baked lightmap on static scenes instead of dynamic lights.
