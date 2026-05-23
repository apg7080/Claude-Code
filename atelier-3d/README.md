# Atelier — a 3D craft system

A repo-as-tool for designing and building 3D websites, web apps, and mobile experiences
with Claude Code as a pair, not an autopilot.

Built as the antidote to one-shot AI site builders. Where tools like Maverick AI's
emergent.sh workflow generate a finished page from a single prompt and atrophy your
design instincts in the process, Atelier is structured to do the opposite:

- **Pair, don't autopilot.** Every meaningful choice surfaces three options with
  rationale. You pick. The act of choosing keeps your taste-muscle active.
- **Compounding taste.** Every decision lands in `decisions/` as a structured
  ledger entry. A pattern-detection script surfaces recurring choices and folds
  them back into `skills/` so the system gets sharper over time — and so do you.
- **Real 3D craft.** Vite + React Three Fiber + drei + Lenis + GSAP + postprocessing.
  Custom shaders. You own every line. (See `SECURITY-AUDIT.md` for why Vite
  instead of Next.js.)

## Repo layout

```
atelier-3d/
├─ CLAUDE.md              # Pair-mode operating rules for Claude
├─ skills/                # Your design intelligence (motion, materials, type, lighting, ...)
├─ references/            # Annotated registry of award-level 3D sites
├─ drills/                # Rotating exercises (30-min, 1-hour, half-day)
├─ decisions/             # Append-only ledger of taste choices
├─ scripts/               # Drill rotation + pattern detection
├─ .claude/commands/      # /build3d, /critique, /drill, /decide
└─ app/                   # Next.js + R3F starter project
```

## The four commands

- `/build3d` — start a new piece. Claude asks for feeling, reference, constraint,
  proposes three directions, you choose.
- `/critique` — Claude reviews current work against a chosen reference. Specific
  fixes, not vibes.
- `/drill` — pick today's exercise. The drill engine rotates so weak spots get
  practice.
- `/decide` — log a taste decision to the ledger. Used by `/build3d` automatically.

## Getting started

```bash
cd atelier-3d/app
npm install
npm run dev
```

Then in Claude Code from the `atelier-3d/` directory, try:

```
/drill
```

to start with today's exercise, or:

```
/build3d
```

to begin a real project.

## Why this works

Two failure modes in AI-assisted design:

1. **Autopilot rot.** The tool generates, you accept, your eye dulls. Six months
   in, you can't tell good from bad anymore.
2. **Lottery iteration.** Reroll the prompt until something looks decent. No
   learning, no compounding.

Atelier addresses both. Pair-mode forces you to *evaluate*, which is where taste
lives. The decision ledger plus skill files makes the *evaluation itself*
compound: this month's choice becomes next month's principle becomes next year's
default.

The 3D craft (R3F, shaders, postprocessing) is the medium. The skill system is
the point.
