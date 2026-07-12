# Claude-Code repo — project context

This repo is a working space for Claude Code sessions. The primary project is the
**NovaMed prototype suite** (animated healthcare-UI demos). Other experiments
(meal planner, Atelier 3D, recipes) live on unmerged branches — see LESSONS.md.

## Layout

- `novamed-core/` — shared design system: `tokens.css` (Figma-sourced tokens),
  `base.css`, `components.css`, and JS component builders (`chips.js`, `fields.js`,
  `billing.js`, `editor.js`, `voice.js`, `timeline.js`, `ai-icon.js`, `images.js`).
- `novamed-demos/<name>/` — one scripted demo per directory: `index.html`
  (demo-specific styles inline, loads core CSS via relative links) + `scenes.js`
  (self-invoking scene script with timing constants at the top).
- `novamed-prototype/` — the original interactive editor walkthrough.
- `.github/workflows/pages.yml` — deploys the ENTIRE repo root to public GitHub
  Pages on every push to main. Anything merged to main becomes public.

## Run / verify

- Serve locally: `python3 -m http.server 8080` from repo root, then open
  `http://localhost:8080/novamed-demos/<name>/`.
- Browser smoke-check all demos: `node .claude/scripts/verify-demos.mjs`
  (requires `npm i playwright` once; see `.claude/skills/demo-verify/SKILL.md`).
- There is no build step and no test suite — verification is visual. Never claim
  a demo fix works without loading it in a browser (headless is fine).

## Design-system conventions (violations here caused real shipped bugs)

- **Fonts**: always `font-family: var(--font)` (Noto Sans). Never hardcode
  `'Segoe UI'` or any other family.
- **Component classes vs state flags**: classes defined in `components.css`
  (e.g. `verified-ban`, a collapsible banner) style *elements*. State toggled
  from `scenes.js` must use `is-*` prefixed flags (e.g. `is-verified`) so it can
  never collide with a component class. PR #2 exists because `verified-ban` was
  applied to a section root and collapsed the whole demo to 37px.
- **Timing**: minimum animation duration 200ms for micro-interactions, 300ms for
  element reveals, 500ms for section transitions; standard row stagger is 120ms.
  Each `scenes.js` declares `FAST/NORMAL/SLOW/STAGGER` constants at the top —
  keep the header comment in sync with the actual values (they have drifted).
- Purple `#4A4459` is reserved exclusively for physician-verified /
  human-in-the-loop states.

## Workflow rules for Claude

- Small, focused branches; one concern per PR (PR #2 is the model: diagnosed,
  fixed, browser-verified, merged same day).
- Before starting new work, check for open PRs touching the same files —
  several fixes have been lost in unmerged branches.
- After pushing a PR, actually execute the test plan (headless browser) and
  check the boxes, or state explicitly what was not verified.
