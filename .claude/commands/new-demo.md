---
description: Scaffold a new NovaMed demo from the shared core
argument-hint: <demo-name> "<one-line story>"
---

Scaffold a new demo at `novamed-demos/$1/` following the established pattern.
The story for the demo: $ARGUMENTS

## Steps

1. Read `novamed-demos/billing-codes/index.html` and
   `novamed-demos/active-dictation/index.html` as structural references —
   match their head block exactly (Noto Sans + Material Symbols preconnects,
   the three core stylesheets via `../../novamed-core/` relative links).
2. Create `index.html` with: the shared `.proto-ui` shell, demo-specific styles
   inline in a `<style>` block, play/pause/step controls, and an
   `#actionIndicator` element.
3. Create `scenes.js` as a self-invoking module with, in this order:
   - Header comment: demo number, title, ~duration, story summary, and timing
     constants table **that matches the code below it**.
   - `const FAST = 300; const NORMAL = 500; const SLOW = 800; const STAGGER = 120;`
   - Easing constants (copy `EASE_IN`/`EASE_OUT` from an existing demo).
   - Scene data, then scene steps — every step gets a `caption` property.
4. Build UI through `novamed-core` component builders (`NovaMed.Chips`,
   `NovaMed.Fields`, etc.) — never hand-roll a component that exists in core.
   Any state class you toggle from JS must be `is-*` prefixed.
5. Wire step navigation through `novamed-core/tour.js` if present on this
   branch; otherwise match the play/step controller in the reference demo.
6. Verify before reporting done: serve with `python3 -m http.server 8080`,
   load the demo headlessly, confirm the root section renders taller than
   100px, the full animation runs without console errors, and take a
   screenshot for me.
