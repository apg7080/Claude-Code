# Decision ledger — TEMPLATE

Decisions are appended to `decisions/YYYY-MM.md`. One file per month. Newest
entry at the top.

Each entry uses this format:

```markdown
## 2026-05-23 14:32 — <project or drill slug>

**Question**: Which lighting direction for the hero?

**Options proposed by Claude**:
1. Soft warm rim (key 0.8 cool, rim 0.6 warm) — premium-tech feel
2. Single hard key + heavy bloom — editorial / fashion
3. Volumetric god-rays through fog — cinematic, atmospheric

**Chosen**: Option 1 — Soft warm rim

**Reason** (your words, not Claude's): "Brand wants polish, not drama. Vision
Pro reference, not Off-White reference."

**Mobile note**: Cool key cost negligible; rim light shadows disabled on mobile.

**Tags**: [lighting, hero, premium-tech]
```

The pattern-detection script reads tags + chosen options. When the same choice
shows up 5+ times in 30 days, it surfaces the pattern as a candidate `skills/`
line for you to formalize.

## Why every decision logs

- **Trace**: you can reconstruct *why* a choice was made six months later.
- **Patterns**: recurring choices become principles. Principles become defaults.
  Defaults become the thing that makes the next project faster *and better*.
- **Disagreement**: when you push back on a Claude proposal, that pushback is
  the most valuable signal. The ledger captures it.

## When you skip the ledger

Honestly: never. The whole system is built on it. If `/build3d` runs without a
ledger entry per major decision, that's a bug.
