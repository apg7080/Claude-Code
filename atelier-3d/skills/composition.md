# Composition

How to arrange elements in a 3D web frame. Borrows from film cinematography,
because the canvas-as-stage analogy actually holds.

## The frame

Treat each scroll beat as a *frame*. A frame has:

- **Subject** — what the eye lands on first. Should be ~30–50% of the frame.
- **Counterweight** — what balances the subject visually. Negative space counts.
- **Anchor** — what grounds the frame (horizon line, surface, base color block).
- **Atmosphere** — depth cues (fog, particles, gradient sky, lens effects).

If you can't name all four for a given beat, the composition isn't decided yet.

## Subject placement

- **Center** — formal, reverent. Use for hero reveals, "the product is the
  point" beats.
- **Rule-of-thirds (left or right third)** — dynamic, conversational. Use when
  type lives in the opposite third.
- **Hard offset (subject 20% from edge)** — editorial, tension. Use sparingly.

Never place the subject dead-center *and* surround it with symmetric type.
That's a postage stamp, not a composition.

## Depth

3D web's superpower is depth. Use it deliberately:

- **Three planes minimum**: background atmosphere, midground subject,
  foreground UI/type
- **Parallax separation**: foreground moves ~1.2× scroll speed, midground 1.0×,
  background 0.7×. Read in cinematography as "diorama feel."
- **Atmospheric perspective**: distant objects fade slightly into bg color
  (use `fog` not opacity)
- **Focal blur** (DoF via postprocessing) on the planes that aren't the subject
  — only when the subject is small relative to frame

## Color hierarchy

The eye reads color before shape.

- **One dominant color** — 60% of frame
- **One supporting color** — 30%
- **One accent** — 10% (CTAs, key lights, the one thing you want clicked)

Use a tool: coolors.co, Adobe Color, or build a palette from a photograph you
love. Resist generating palettes from scratch; you'll trend toward muddy
analogous schemes.

Anti-pattern: rainbow gradients on hero text. Five colors competing for the
eye = no hierarchy = the user bounces.

## Negative space

3D pages frequently overdo it on density. The signature of award-level work is
often the *restraint*.

- Default to **more negative space than feels comfortable**. The 3D scene
  doesn't need to fill the viewport — it benefits from breathing room.
- One hero element + one statement + one CTA per first viewport.
- If the page feels empty, that means you've stopped designing for AI judges
  and started designing for humans.

## Cropping

Don't be afraid to crop the 3D subject:

- **Crop into the frame edge** for intimacy and scale
- **Pull the subject fully into frame** for product clarity
- **Crop with the type** (type runs into / behind / through the subject) for
  editorial feel

Anti-pattern: subject floating in the dead middle of a vast empty viewport
*by accident* (not as composed negative space). Reads as "I don't know where
this should go."

## What I do not do

- **No symmetric layouts** unless the brand justifies it (luxury, classical).
- **No filling every corner.** Asymmetric tension > balanced density.
- **No competing focal points.** If the eye doesn't know where to go, you
  failed the frame.
- **No "rule of thirds" applied mechanically.** It's a starting bias, not a law.

## Mobile

- Mobile composition is portrait-first. Re-decide the frame per breakpoint;
  don't just shrink the desktop layout.
- Subject typically larger relative to frame on mobile (40–60%).
- Type below subject, not beside it, in the default case.
- Test every composition at iPhone SE (375px) — it's the cruelest breakpoint.
