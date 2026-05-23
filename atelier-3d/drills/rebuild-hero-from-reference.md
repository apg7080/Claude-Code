---
slug: rebuild-hero-from-reference
length: 60min
cadence: weekly
skills: [materials, lighting, composition, typography]
difficulty: intermediate
---

# Rebuild a hero from reference

## Goal

Train the eye to *decompose* a reference into its constituent design decisions
(lighting rig, material properties, type pairing, motion tempo) and rebuild
the *feeling* of the hero from scratch — not the pixels, the *feeling*.

## Reference

Pick one entry from `references/` tagged `product-launch` or `studio`. If your
weak-spot is materials, pick something glass-heavy. If lighting, something
dramatic.

## Constraints

- **60 minutes, timer running.**
- **No looking at the reference's source code.** Only the rendered page.
- **No copy-paste from past projects.** Fresh scaffold each time.
- **Three observations before any code.** Write down three specific design
  decisions you see (e.g., "warm rim light from upper-right at ~0.7 intensity",
  "type is heavy display, tracking -0.04em", "subject occupies right third").
- **At the end, you must have something rendering**, even if rough.

## Setup

```bash
cd atelier-3d/app
npm run dev
# duplicate src/scenes/hero-blank.tsx to src/scenes/drill-<date>.tsx
# render it from src/app/drill/page.tsx
```

## Steps

1. **0–10 min: observe.** Stare at the reference. Write down the three
   observations. No tools open yet.
2. **10–15 min: decide.** Pick lighting rig (from `skills/lighting.md`),
   material defaults, type, composition. Log each via `/decide`.
3. **15–50 min: build.** Scene + camera + one asset + one type element.
   Don't add what you don't need.
4. **50–60 min: refine.** One pass on each: lighting, material, type.
   No new features.

## Critique prompts

When done, run:

```
/critique against references/<the-one-you-picked>.yaml
```

Then ask Claude these specific questions:

- "Which of my three observations did I actually execute? Which did I miss?"
- "What single change would close the biggest gap to the reference?"
- "What did I do *differently* that's worth keeping (becomes a future skill rule)?"

The third question is the most important — that's where new taste comes from.
