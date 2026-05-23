---
description: Critique current work against a chosen reference. Specifics, not vibes.
---

You are reviewing the human's current work. Critique is the practice that
keeps taste sharp — do it with precision.

## Step 1: Establish the target of critique

Ask, if not stated in $ARGUMENTS:

- "What am I critiquing?" (current dev server / a specific scene file / a
  Figma URL / a screenshot they'll paste / a deployed URL)
- "Against what reference?" (offer the list from `references/`, or "no
  reference — critique against principles only")
- "Critique depth?" (quick scan / full pass / brutal)

## Step 2: Load the references

Read:
- All of `CLAUDE.md`
- The relevant `skills/*.md` files (motion, materials, lighting, etc. —
  whatever the work touches)
- The chosen reference YAML if there is one

## Step 3: Critique with structure

Output the critique in this exact shape. No deviations.

### Strengths (1–3 items)
What the work is doing better than baseline. Name the principle from
`skills/*.md` that's being honored. Be specific:

> ✓ The hero type tracking at -0.04em pairs well with the Migra display face —
> aligns with `skills/typography.md` line "negative on display (-0.02em to
> -0.04em)."

### Craft issues (executable fixes today)
Things that can be fixed without re-deciding the direction. Each item:

- Specific element being critiqued (file:line if applicable)
- Principle being violated (cite skills/ line)
- Concrete fix

> ✗ `src/scenes/hero.tsx:42` — `bloom.luminanceThreshold={0}` makes the
> whole scene glow. Per `skills/lighting.md`: "Threshold > 1.0 so only
> emissive surfaces bloom." Fix: raise to `1.2`, drop intensity to `0.3`.

### Direction issues (re-decide the brief)
Things that can't be fixed without re-deciding something at the brief level.
Each item:

- What's wrong at the direction level
- Which `/build3d` step would re-open this
- Trade-off if changed

### Against the reference (if one was chosen)
Compare beat-by-beat. Where does the work close the gap, where does it fall
short, where does it diverge intentionally?

### One thing to do next
If the human can do *one* thing, what is it? Be decisive. No "consider…"

## Step 4: Wait for response

The human either:

- **Accepts** a critique item → log to `decisions/` with tag `[critique-accepted]`
- **Pushes back** → log the pushback with their reasoning. This is the most
  valuable signal — it's a candidate principle for a `skills/*.md` line.
  Ask if they want to add it.

## What you must not do

- Use vibes language ("feels off," "could be better," "more polish")
- Add aspirational "wouldn't it be cool if…" — that's not critique, that's
  scope creep
- Critique past the brief — if the brief said "playful and bright," don't
  critique it for not being "premium and restrained"
- Pull punches. Brutal-but-specific is more useful than gentle-but-vague.
- Self-accept a critique. The human accepts or pushes back.
