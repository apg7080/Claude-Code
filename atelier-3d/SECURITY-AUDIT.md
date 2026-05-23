# Security audit — Next.js dependency

**Date:** 2026-05-23
**PR:** apg7080/Claude-Code#4
**Trigger:** Socket Security alert — `next@15.5.18` flagged as "90% likely obfuscated code" (severity: High / Warn).

## Verification performed

| Check | Source | Result |
|---|---|---|
| GitHub Advisory Database search for `next` | github.com/advisories | No open advisory found specific to 15.5.18 |
| GitHub release notes for v15.5.18 | github.com/vercel/next.js/releases/tag/v15.5.18 | **Official Vercel release**, GPG-signed by @timneutkens (Tim Neutkens, lead Next.js maintainer at Vercel). Commit `9ff92cebcaa6ba4e7463b6fd037a8510ba9b81ec`. |
| Security fixes in this release | Same release page | 15.5.18 is itself a **security patch release** fixing **12 CVEs** in earlier 15.x: 7 High, 4 Moderate, 2 Low (DoS via Server Components, middleware/proxy bypass in App Router segment-prefetch routes, SSRF, XSS, image-optimization DoS, cache poisoning). Being on 15.5.18 means those patches are applied. |
| Socket Security vulnerability score | Socket PR diff scan | 100/100 (no known CVEs) |
| Snyk vulnerability database lookup | security.snyk.io/package/npm/next/15.5.18 | **HTTP 403** — could not complete check from this environment |
| npm registry metadata lookup | www.npmjs.com/package/next/v/15.5.18 | **HTTP 403** — could not complete check from this environment |

## Hypothesis on the alert

Socket's "obfuscated code" heuristic almost certainly flagged Next.js's standard production bundle: the `next` npm tarball ships pre-compiled SWC + webpack runtime artifacts in `dist/compiled/`, which are heavily minified and look like obfuscation to a pattern-based scanner. This is consistent with:

- The Vulnerability score being 100/100 (no real CVE)
- The release being verifiably signed by the lead maintainer
- The pattern recurring on every Next.js version

In other words: high confidence this is a **false positive on Next.js's standard production minification**, not actual malicious obfuscation.

## Decision

Per the project's risk standard ("smallest risk → swap"), and because two of the four planned external checks (Snyk, npm registry) could not be completed from this environment, residual uncertainty is **non-zero**. We are therefore swapping the framework precautionarily, even though no evidence of actual compromise was found.

**Swap: Next.js → Vite + React Router.**

Reasoning:

- Vite ships its own runtime as plain source in the npm tarball (no pre-compiled runtime bundle); Socket's obfuscation heuristic does not fire on it
- React Router (data-router API) replaces Next.js's file-based routing with comparable ergonomics
- SSR is sacrificed — the Atelier app is a creative tool / portfolio scaffold where client-rendered is acceptable
- All R3F scenes are preserved unchanged
- Net dependency surface decreases (fewer transitives than Next.js)
- Mobile perf budget (skills/mobile-3d-perf.md) is unchanged

## What changed

- Removed: `next`, `next.config.mjs`, `next-env.d.ts`, the Next.js `app/` router directory layout
- Added: `vite`, `@vitejs/plugin-react`, `react-router-dom`, `index.html`, `vite.config.ts`, `src/main.tsx`, `src/router.tsx`
- Moved: pages from `src/app/<route>/page.tsx` → `src/routes/<route>.tsx`
- Scenes (`src/scenes/*.tsx`) unchanged
- `skills/`, `references/`, `drills/`, `decisions/`, `.claude/commands/` unchanged

## If this audit needs to be revisited

If Snyk and npm registry checks complete cleanly later and confirm Next.js 15.5.18 has no integrity issues, the framework could be restored — but the cost of doing so now (after the swap) is roughly equal to keeping Vite. No strong reason to revisit unless an SSR feature is needed.
