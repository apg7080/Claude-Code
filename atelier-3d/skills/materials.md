# Materials

How surfaces should look and behave. Three.js / R3F vocabulary.

## Defaults I reach for

1. **`MeshPhysicalMaterial`** for hero assets — supports clearcoat, transmission,
   sheen, iridescence. Worth the cost when the asset is the page.
2. **`MeshStandardMaterial`** for supporting geometry — cheaper, still PBR.
3. **`MeshBasicMaterial` + custom shader** for stylized / non-photoreal looks.
4. **`shaderMaterial`** (from drei) for any signature look. Custom GLSL is the
   difference between "looks AI-generated" and "looks like *yours*."

Never use `MeshLambertMaterial` or `MeshPhongMaterial` for foreground work.
They're cheap and they look it.

## The four-property test

Before accepting a material, look at:

1. **Roughness** — almost never 0 or 1. Sweet spot 0.15–0.45 for "premium tech,"
   0.6–0.8 for matte/editorial.
2. **Metalness** — binary in real life. Either 0 (dielectric) or 1 (metal). The
   in-between values (0.3–0.7) are AI-tool tells.
3. **Clearcoat** — adds a thin glossy layer. Use 0.4–0.8 with clearcoatRoughness
   0.05–0.2 for "glass-on-top-of-paint" effects. The hero ingredient.
4. **Env map intensity** — controls reflection strength. 0.6–1.0 typical;
   1.5–2.5 for "neon studio" looks.

## Transmission (glass)

`transmission: 1` + `roughness: 0.05–0.15` + `thickness: 0.5–2` + `ior: 1.45–1.5`
= believable glass. Add `clearcoat: 1` for premium plastic-encased look.

Pitfalls:
- No environment → glass looks like grey blob. Always set an HDRI.
- Heavy mobile cost. Fall back to a faked normal-map shine + lower opacity
  below mid-tier devices.

## Iridescence

The 2023–2025 signature look (Tesla cybertruck reveal, Apple Vision Pro pages).
`iridescence: 1` + `iridescenceIOR: 1.3` + `iridescenceThicknessRange: [100, 400]`.

Overused at this point. Use when:
- The product is *actually* iridescent (oil-on-water, soap film, holographic foil)
- The brand reads "future / tech / synthetic"

Don't use for:
- Anything organic
- Anything wood, fabric, ceramic
- "Just to look cool" — it screams 2024

## Custom shaders — when

Reach for raw GLSL when:
- The look has to be *signature* (the page is a portfolio, an art piece, a launch)
- You're doing displacement, parametric noise, ray-marched primitives
- You need a stylized look (toon, dither, halftone, ASCII)

Don't write a custom shader for:
- "A better blue" — that's a color, not a shader.
- One-off effects you could fake with postprocessing.

## Environment / IBL

The single most underrated lever. A `<Environment preset="studio" />` vs.
`preset="city"` will change a material more than any property tweak.

drei presets I rate:
- `studio` — clean, premium, default for product
- `city` — warm, cinematic, default for hero
- `sunset` — orange/teal, very 2010s, use sparingly
- `night` — neon, only if the brand justifies it
- Custom HDRI from polyhaven.com — always better than presets for signature work

## What I do not do

- **No flat shading** on hero geometry unless the design is committed to a
  faceted/low-poly look across the entire page.
- **No `MeshNormalMaterial`** in shipped work. It's a debugging material.
- **No combining transmission + heavy postprocessing** without profiling. The
  bloom/glass interaction tanks mobile.
- **No "physically accurate" without an actual reference photograph.** Real PBR
  needs real input.
