---
name: novamed-design-standards
description: NovaMed design-system rules. Use whenever creating or editing any file under novamed-core/, novamed-demos/, or novamed-prototype/ — CSS, scenes.js, or demo HTML. Encodes the token, naming, timing, and component-reuse rules whose violations shipped as real bugs (PRs #1 and #2).
---

# NovaMed design standards

Source of truth: `novamed-core/tokens.css` (Figma node 2916:56077, ODS/Sense).

## Tokens & color

- All colors through `var(--*)` tokens. No raw hex in demos except inside
  `tokens.css` itself.
- Purple `#4A4459` means exactly one thing: physician-verified /
  human-in-the-loop. Never use it decoratively.
- Blue = AI-generated content, amber = attention/pending. Keep that semantic
  mapping when inventing new states.

## Fonts

- `font-family: var(--font)` (Noto Sans) everywhere. `'Segoe UI'` hardcodes
  have shipped twice (`components.css`, `billing.js`) — grep before commit:
  `grep -rn "Segoe UI\|font-family:" novamed-core novamed-demos | grep -v "var(--font)"`

## Class naming — the PR #2 rule

- Classes in `components.css` define **components** (e.g. `verified-ban` is a
  collapsible banner with `max-height: 0`).
- Any class toggled from `scenes.js` is a **state flag** and must be `is-*`
  prefixed (`is-verified`, `is-playing`). This makes collision with a component
  class impossible. `verified-ban` on a section root once collapsed an entire
  demo to a 37px sliver in production Pages.
- Before adding a class from JS, check it isn't defined in `components.css`.

## Animation timing

- Micro-interactions ≥ 200ms · element reveals ≥ 300ms · section transitions
  ≥ 500ms · row stagger = 120ms.
- Every `scenes.js` declares `FAST / NORMAL / SLOW / STAGGER` constants at the
  top and uses ONLY those (no magic-number `setTimeout`s for choreography).
- The header comment documenting the timings must match the constants — they
  drift (billing-codes currently documents 200/300/500/100 but declares
  300/500/800/150).
- Easing: use the shared `EASE_IN`/`EASE_OUT` cubic-bezier constants.

## Component reuse

- Build UI through `NovaMed.*` builders (`Chips.buildAIChipsFromText`, fields,
  billing, editor, voice). A demo hand-rolling its own panel (the old
  `.voice-panel`) is a defect — rebuild on the shared `.editor` card pattern.
- Containers that receive animated chips need `overflow: hidden`.

## Definition of done for any demo change

Load the demo in a browser (headless ok: `node .claude/scripts/verify-demos.mjs`),
confirm the root section is > 100px tall, the animation plays without console
errors, and captions appear on every step. A change that was not seen running
is not done.
