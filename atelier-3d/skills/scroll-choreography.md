# Scroll choreography

Scroll-driven 3D is the dominant idiom of 2024–2026 award-level web. Done well,
it reads as cinema. Done badly, it reads as a tech demo or — worse — a Maverick
AI scroll-video hero.

## The three modes

### Mode 1: Free-scroll with reactive scene
The user scrolls naturally; the 3D scene reacts (camera moves, materials shift,
particles flow). Best for product pages, narrative landing pages. Default mode.

### Mode 2: Pinned-scroll scenes
A section pins; scroll progress drives a self-contained "scene" with multiple
beats. Best for portfolios, art pieces, brand stories. Use 2–4 per page max.

### Mode 3: Scrollytelling (multi-section pinned)
Several pinned scenes chained, each its own choreography, with un-pinned
breather sections between. Best for editorial, case studies, long-form launches.

Pick *one* dominant mode per page. Mixing without intent reads as noise.

## The map

Every scroll-driven motion needs an explicit progress map. Write it down before
implementing:

```
scrollProgress 0.0 → 0.2:   camera dolly in, hero asset enters
scrollProgress 0.2 → 0.4:   asset rotates 90deg, type 1 fades in/out
scrollProgress 0.4 → 0.7:   asset disassembles, type 2 fades in
scrollProgress 0.7 → 1.0:   reassemble, CTA reveal
```

If you can't write the map in five lines, the choreography isn't decided yet.

## Tooling

- **Lenis** for smooth scroll — required. Raw scroll is unusable for material
  quality.
- **GSAP ScrollTrigger** for pinning, snapping, progress mapping. Pair with
  Lenis via the standard integration.
- **drei `<ScrollControls>`** when the entire scene is scroll-driven and you
  don't want pinning logic — simpler but less flexible.
- **Framer Motion `useScroll`** only for 2D / DOM motion. Don't use for canvas.

## Pinning rules

- Pinned sections **never exceed 3× viewport height**. Beyond that, users feel
  lost.
- Always show **progress indication** (subtle bar, dot navigation, or beat
  numbers) on pinned sections > 2× vh.
- **Anchor the un-pin point** so the user lands cleanly into the next section.
- **No nested pins**. One pin per scope.

## Snap behavior

- **Snap** when the user is exploring (portfolio): they land cleanly on each
  piece.
- **Don't snap** when the user is reading (article, product page): they want
  free control.
- When snapping, use `scrollSnap` natively or ScrollTrigger's `snap` — never
  hijack with `window.scrollTo()`.

## Camera motion

The camera is the *director*. Treat its motion as the most important motion on
the page.

- Slow it down. Camera moves want longer easing curves (`expo.inOut`,
  `power3.inOut`) than UI moves.
- Use a target (the camera always *looks at* something), not raw rotation.
  `useFrame` + `camera.lookAt(target)` every tick.
- Dolly + rotate together for cinematic feel. Pure dolly is for product zooms.
- Settle: after a camera move, hold for 200–400ms before the next motion. The
  audience needs to read the new frame.

## What I do not do

- **No scroll-jacking** (overriding the scroll wheel's natural velocity beyond
  Lenis smoothing). Smooth is fine; warping is not.
- **No infinite scroll loops** on portfolios — give the user an end.
- **No scroll-driven motion that doesn't reverse cleanly.** Scroll back up
  must undo scroll down.
- **No scroll-driven 3D on mobile without falling back** to a static or
  video-poster version below 30fps.
- **No "magic scroll position" hard-coded in px.** Use viewport units or
  scroll progress 0–1.

## Mobile

- Halve all scroll durations and ranges.
- Pinned sections cap at 2× vh on mobile (vs 3× desktop).
- Free-scroll mode preferred over pinned on mobile.
- Always include a non-scroll-driven fallback for the hero scene's "key frame."
