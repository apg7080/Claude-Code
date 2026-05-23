# Motion

Codified motion principles for 3D web work. Read before proposing any
animation, transition, or scroll-driven choreography.

## Tempo

- **Hero motion**: 800–1400ms, eased. Slow enough to feel intentional, fast
  enough to not block intent.
- **UI motion** (hovers, micro-states): 120–250ms, ease-out. Anything slower
  feels broken.
- **Scroll-driven motion**: tied to scroll position, no time-based easing.
  Use Lenis-smoothed scroll, never raw scrollY.
- **Entrance**: 600–900ms total, stagger children by 60–120ms. Never animate
  more than 5 things at once.

## Curves

Default curves I trust. Reach for these before inventing:

- `power2.inOut` — general purpose, "natural"
- `power3.out` — entrances, deceleration
- `expo.inOut` — premium feel, slow start AND end (use sparingly)
- `back.out(1.4)` — playful, slight overshoot
- Custom cubic-bezier `(0.16, 1, 0.3, 1)` — "ease-out-expo" feel, my default for hero text

Avoid:
- Linear (except for continuous rotation, scroll-tied motion, looping bg)
- Bouncy springs on hero typography — reads as gimmicky
- Symmetric ease (`power2.inOut`) on exits — feels sluggish; prefer `power2.in`

## Anticipation and follow-through

A motion that goes A→B and stops feels mechanical. Add:

- **Anticipation** (1–2 frame counter-motion before the main move) on
  click-feedback or "hero entrance"
- **Follow-through** (overshoot + settle, ~80ms) on positioning moves
- Avoid both on scroll-driven motion — they fight the scroll.

## Scroll-driven motion specifically

- **Always smooth scroll first** (Lenis). Raw scroll is jittery on trackpads
  and unusable for material-quality work.
- **Map ranges explicitly**: `scrollProgress 0→1` ↔ `cameraZ 5→0`. Use
  `gsap.utils.mapRange` or manual lerp.
- **Pin sections** with ScrollTrigger when you want a "scene" — multiple
  beats inside one viewport.
- **Snap to beats** only when the user is *exploring* (portfolios). For
  *reading* (product pages), free scroll always.
- **Never animate scroll programmatically** mid-page — kills user trust.

## Choreography

If multiple things move at once, decide the *order of attention*:

1. Camera/parallax establishes the stage
2. Hero asset enters
3. Type resolves
4. Supporting UI fades in
5. Background ambient motion starts

Stagger between groups is 100–200ms. Stagger within a group is 40–80ms.

## What I do not do

- **No autoplay carousels** — the user controls tempo, always.
- **No looping wiggle** on idle 3D assets — it reads as "not finished."
  If the asset needs life, give it a slow breath cycle (4–7s) or
  scroll-driven sway, not a 1s wobble.
- **No parallax in the small** (one element moves 8px on scroll) — either
  commit to depth or skip it. Half-depth reads as broken.
- **No motion on first paint blocking content visibility.** If type needs to
  fade in, fade in *after* it has rendered, never `opacity: 0` on the server.

## Mobile

- Halve all durations on mobile.
- Replace pin-scroll sections with native-scroll + intersection-observer
  reveals when below tablet.
- Suspend non-essential ambient motion when `prefers-reduced-motion: reduce`.
- No scroll-driven 3D below 60fps — fall back to the static "best frame."
