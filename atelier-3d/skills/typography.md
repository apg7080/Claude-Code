# Typography in 3D contexts

3D pages live or die on the type. The 3D is the spectacle; the type is the
message. If the type is generic, the page reads as a tech demo.

## Default type stack

- **Display** (hero, key beats): a *real* display face. Migra, Editorial New,
  Söhne Mono, GT Sectra, Right Grotesk Compressed, Boogy Brut, Times Now,
  PP Editorial New. Variable when possible.
- **Body** (UI, paragraphs): Inter Variable, Söhne, GT America, or a clean
  geometric/grotesk. Never a display face at body sizes.
- **Mono** (numbers, code, captions): JetBrains Mono, GT America Mono, Söhne
  Mono.

Avoid: anything in Google Fonts' top 20 for display work. They're free and they
read as free. Pay for the display face. License from Pangram Pangram, Klim,
Grilli Type, Colophon.

## Sizing

Hero type on a 3D page is usually larger than 2D pages. Don't be timid.

- **Hero display**: `clamp(48px, 9vw, 160px)` for a one-line statement;
  `clamp(36px, 6vw, 96px)` for two-line.
- **Section headlines**: `clamp(32px, 4.5vw, 64px)`.
- **Body**: 16–18px on desktop, 15–16px on mobile. Resist 14px — it's only
  appropriate for dashboard UI.
- **Line-height**: tight on display (1.0–1.05), loose on body (1.5–1.7).
- **Tracking**: negative on display (-0.02em to -0.04em). Zero on body.
  Positive only on small caps or all-caps labels (+0.05em).

## 3D type interactions

Three patterns:

1. **HTML over canvas** — the type is regular DOM, sitting in front of the
   3D scene. Best for: paragraphs, CTAs, semantic content. Use `<Html>` from
   drei to project from a 3D anchor.
2. **Mesh text** (`<Text>` from drei) — the type is actual geometry in the
   scene. Best for: 3D-native moments where type rotates, reflects, interacts
   with light. Heavier; use sparingly.
3. **Texture text** — type baked into a plane texture. Best for: stylized
   effects (warped, dithered, displaced).

Default to pattern 1 (HTML over canvas) for any reading. Use pattern 2 only
when the type is meant to be part of the scene.

## Treatments I rate

- **Reveal-on-scroll** with character-level stagger (40–60ms each). Use
  `SplitText` from GSAP or `<Text>` with a mask.
- **Variable-weight wobble** on hover (Inter Variable: `font-weight` 400→700
  in 180ms). Subtle, modern.
- **Mix-blend-mode: difference** for type that sits over animated 3D — auto-contrast.
- **Anchored to a 3D element with parallax depth** — type drifts slightly slower
  than scroll, sells the depth without committing to full parallax.

## Treatments I do not do

- **All-caps everything.** Editorial caps for *one* statement is power. Caps
  for every label is shouting.
- **Outline/stroke-only display type** as default — distinctive once, gimmick
  twice.
- **Variable-font axes for their own sake.** If the axis doesn't serve the
  meaning, don't move it.
- **Drop shadows on hero type over 3D.** Use mix-blend-mode or a planar gradient
  behind. Drop shadows are 2010.

## Mobile

- Reduce hero clamp upper bound by ~30%.
- Stack two-line hero to three-line on mobile rather than shrinking.
- Body never below 15px.
- Skip character-stagger reveals on mobile — too much paint cost; use line-level
  fade instead.
