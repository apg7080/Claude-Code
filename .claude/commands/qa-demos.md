---
description: Run the NovaMed design-QA pass across core + all demos
---

Run a full design-QA pass over `novamed-core/` and every directory in
`novamed-demos/`, checking for the specific defect classes this repo has
shipped before. Report findings as a table (file:line, rule, severity), then
ask before fixing.

## Checks

1. **Hardcoded fonts** — any `font-family` that doesn't resolve through
   `var(--font)`. Grep for `Segoe UI`, `Arial`, `Helvetica`, `sans-serif`
   outside `tokens.css`.
2. **Component-class collisions** — any class defined in
   `novamed-core/components.css` that is added or removed from JS
   (`classList.add/remove/toggle` in any `scenes.js`). JS-toggled state must
   use `is-*` flags. This is the PR #2 bug class.
3. **Timing drift** — for each `scenes.js`, compare the header comment's
   documented timing values against the actual `FAST/NORMAL/SLOW/STAGGER`
   constants. Flag mismatches. Flag any animation duration under 200ms and any
   stagger that isn't 120ms.
4. **Chip/content overflow** — transcript and field containers that hold
   animated chips must have `overflow: hidden`.
5. **Shared-component drift** — demos that hand-roll UI that exists in
   `novamed-core` (e.g. a bespoke `.voice-panel` instead of the shared
   `.editor` card). Flag, don't auto-rewrite.
6. **Caption completeness** — every scene step in each `scenes.js` should have
   a `caption` property so step navigation shows meaningful text.
7. **CDN runtime dependencies** — every demo loads `anime.js` from cdnjs and
   fonts from Google. On networks that block CDNs, all four demos throw
   `ReferenceError: anime is not defined` and freeze (verified 2026-07-12).
   Flag any new external `<script src>`; recommend vendoring
   `anime.min.js` into `novamed-core/vendor/`.

## After the report

If I approve fixes, apply them in a single focused branch, then run
`node .claude/scripts/verify-demos.mjs` and include the before/after
screenshots in the summary. Do not bundle unrelated cleanups.
