---
name: demo-verify
description: Browser smoke-check for NovaMed demos. Use before claiming any novamed-demos or novamed-prototype change works, before committing demo changes, and when executing a PR test plan. Replaces unchecked test-plan checklists with actual headless verification.
---

# Demo verification

This repo has no test suite; the product IS the rendered animation. The only
valid verification is loading the page in a browser and observing it.

## Fast path

```bash
npm ls playwright 2>/dev/null || npm i playwright   # once per machine
node .claude/scripts/verify-demos.mjs               # all demos
node .claude/scripts/verify-demos.mjs billing-codes # one demo
```

The script serves the repo root, loads each demo headlessly, and checks:

1. Page loads with zero console errors.
2. The main content section renders taller than 100px (catches the PR #2
   collapsed-sliver class of bug).
3. The play control exists; after clicking it, DOM mutations occur within 3s
   (the animation actually runs).
4. Saves a screenshot per demo to `.claude/scratch/screens/`.

## Interpreting results

- **Collapsed section (< 100px)** — almost always a component class applied as
  a state flag; check recent `classList.add` calls against `components.css`.
- **Console errors** — usually a missing `novamed-core` script include or a
  renamed builder; check the `index.html` script tags first.
- **No mutations after play** — scene script threw inside a `setTimeout`;
  re-run with the script's `--headed` flag to watch it.

## Rules

- Run this BEFORE writing "works" or checking any test-plan box.
- Paste the script's summary table (and attach a screenshot when the change is
  visual) into the commit/PR body.
- If Playwright can't run in the environment, say so explicitly in the PR —
  an unrunnable check is reported, never silently skipped.
