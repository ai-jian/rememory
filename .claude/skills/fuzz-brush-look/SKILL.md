---
name: fuzz-brush-look
description: "Applies this project's 毛毛笔刷 (fuzzy brush) look to any picture or scene: base colour first, hair bursts on top, volume by colour temperature, brush size by depth and by shape, fine brush for details. Use when drawing, rendering or restyling any screen, prototype or asset for rememory, or when the user says 毛毛笔刷, 画风, or asks to use 'our look'."
argument-hint: "[what to draw or which file to restyle]"
user-invocable: true
allowed-tools: Read, Glob, Grep, Write, Edit, Bash
---

# Fuzz Brush Look (毛毛笔刷画风)

The look of rememory. The user draws in Procreate with her own brush: every
stroke is a small burst of many faint, fine hairs that spread from the centre,
like a fluffy tail puffing out. This skill is the set of rules that turns any
scene into that look, plus one working implementation to copy from.

Every rule below came from the user, one correction at a time, while looking at
pictures. Where a rule is here, a version without it was shown and rejected.
Follow the rules over your own taste. The numbers are the ones she last
accepted ("画风这边先这样", 2026-12-03); they are a starting point, not law.

## What you get in `references/`

| File | What it is |
|---|---|
| `look-lab.html` | The working reference: a three.js scene drawn in the look. Open it, turn the wheel. Needs `three.min.js` beside it. |
| `three.min.js` | three.js r160, global build. |
| `target-shop.jpg`, `target-dive.jpg`, `target-inside.jpg` | What the user last accepted. Compare your result to these. |
| `shot.js` | Takes stills of `look-lab.html` headlessly (Playwright, software WebGL). Copy it to check your own page. |

Read `look-lab.html` before writing new drawing code. Its mode `D` branch of
`frame()` and `drawDetail()` are the look; modes A, B and C in the same file are
rejected experiments (dot grid, characters, halftone) and are kept only as a
warning.

## The rules

### 1. Two layers: base colour first, hairs on top

Lay a flat base colour for every shape first. Then draw the hair bursts over
it. The hairs give texture; the base gives the shape its body. Hairs alone leave
holes; base alone is a flat cartoon.

- The hue of the hairs spreads over **30°** around the base colour (±15°, five
  steps: −15, −7.5, 0, +7.5, +15).
- Hairs are **thin, crisp lines** (about 0.7 px wide, alpha about 0.9), many of
  them. Do not put a soft blurred blob under each burst: that fogs the whole
  picture. This is what made the first sketch clear and the first demo muddy.
- Draw the base at enough resolution that the edge of a shape is sharp (the
  reference uses 3 px cells on a 1280×720 picture).
- At the edge of a shape, hairs are short (2–7 px). The silhouette must read as
  a clean line with small spikes, not as a cloud.

### 2. Volume comes from colour temperature, not brightness

Do not shade by making a colour darker. Each colour has a **lit** version and a
**shadow** version of nearly the same lightness: lit is warmer (toward yellow),
shadow is cooler with a tint shift. Mix between them in RGB by how much light
the surface gets.

The palette is the gamut rule "warm light against cool shadow", high
saturation. The brightest, most saturated gold is kept for "memory" things.

| Family | Lit (h, s, l) | Shadow (h, s, l) |
|---|---|---|
| cream | 46, 96, 87 | 222, 58, 76 |
| red | 18, 100, 58 | 334, 78, 47 |
| gold | 52, 100, 66 | 22, 98, 54 |
| wood | 30, 82, 50 | 296, 30, 40 |
| teal | 156, 58, 40 | 216, 58, 37 |
| night | 174, 52, 24 | 236, 50, 19 |
| ink | 212, 45, 20 | 262, 42, 14 |

Split light and shade clearly (the reference runs the light value through a
smoothstep) so a form shows a warm side and a cool side, not a faint gradient.
Add **cast shadows**: a thing with no shadow on the ground floats.

### 3. Brush size is a tool, in two different ways

Small brush = fine and clear. Big brush = soft and blurry. Use that on purpose.

- **Background fills** (wall, table, ground): **small near, big far**. Near
  things look sharp, far things melt back.
- **One shape or colour block** (a coat, a head, a hill): **big in the middle,
  small toward the edge**. This makes the block look round and keeps its outline
  clean. A thin shape is always near its own edge, so it comes out fine all
  over, which is right.
- Things the player looks at or touches use a small brush. Backgrounds may use
  a big one. This is how the eye finds what matters.

The reference measures distance to the nearest edge (a change of colour family,
of background/object, or a jump in depth) and sets the burst size from it:
objects 0.28 → 2.0 of the base size over 60 px; backgrounds 0.4 → 1.9 by depth,
shrinking to 0.35 within 30 px of an edge. Base burst: about 18 px, hairs up to
17 px, bursts on a jittered 11 px grid, plus a 6 px grid where bursts are small.

### 4. Details are drawn "solid", with the same brush made tiny

Eyes, hands, a mouth, buttons, watch hands, tick marks, a crown, a buckle: the
things that must be read. "Solid" does **not** mean a hard flat patch. It means
the same fuzzy brush at a very small size (hairs 1.5–5 px, on a 3 px grid), so
the colour looks dense, the edge is a line, and up close it is still hair.

- Details get temperature shading too (warm lit side, cool shadow side).
- A detail's hairs must not grow over the detail next to it (eye hairs stay off
  the face). Past the detail's own edge, hairs are cut to under half length.
- Do not let the big fuzz layer draw edge hairs around details; draw details
  last, on top.
- Details must be big enough on screen to read. If they are not, move the camera
  or thicken the part; do not rely on the viewer zooming.

### 4b. On a web page, draw at the screen's own pixels

A still looked right and the same picture in a page looked coarse and blurry
(2026-12-03). Cause: a fixed 1280×720 canvas stretched by the browser to a
bigger or high-density screen. Fine hairs do not survive stretching. Size the
canvas to CSS size × `devicePixelRatio` and scale the drawing, as
`prototypes/rememory-inside-fuzz-2026-12-03/index.html` does (`fit()`, `SS`).
`references/look-lab.html` does not do this yet. When a machine is slow, repaint
less often; never make the picture coarser to save time.

### 4c. Anything that moves is drawn by a shader, not on the CPU

`references/look-lab.html` draws every hair with Canvas 2D on the CPU. That is
fine for one still. In a playable page it took **1.5 seconds a repaint** on the
user's computer (2026-12-03). For anything interactive, use the shader version
in `prototypes/rememory-inside-fuzz-2026-12-03/index.html` (section "the look,
on the graphics card"): light, colour-family, depth and detail passes into
render targets, a small "burst map" (family, light, brush size per spot), then
one full-screen fragment shader that draws base, bursts in four size classes,
and detail hairs. Same rules, same numbers.

Two traps met on the way:
- Do not make the hairs "boil" (re-randomise) on a timer. It reads as a lagging
  computer, not as stop motion. Hairs hold still; repaint only what changed.
- After any change to lighting or shadows, look at a still. A broken shadow map
  silently puts the whole picture in its shadow colours (the bench goes purple).

### 5. Things that were tried and rejected

Do not bring these back without asking:

- A fixed dot grid, ASCII characters or halftone as the unit. The fuzz texture
  disappears.
- Three or four big brush dabs for a person. Subjects need many small marks.
- Shadows made by lowering brightness.
- Hard flat colour patches for details.
- Big brush near, small brush far.
- Soft glow / bloom over the picture.

## How to apply it to a new picture

1. **Read `references/look-lab.html`** and look at the three target pictures.
2. **Name the parts of the new scene**: which are background fills, which are
   shapes, which are details that must read. Give each a colour family from the
   table (add a family only with a lit and a shadow colour of near-equal
   lightness, and tell the user you added one).
3. **Get three maps of the scene**: colour family per pixel, light per pixel,
   depth per pixel. In 3D, render them as extra passes (the reference does). In
   2D, fill them from your shapes: a flat id per shape, a light value from a
   chosen light direction, a depth value per layer.
4. **Draw in this order**: base colour → big hair bursts sized by rule 3 →
   short edge hairs → details by rule 4. A vignette at the end is fine.
5. **Look at it.** Take a still (copy `references/shot.js`) and compare with the
   targets. Check each line:
   - Can you name every shape at a glance?
   - Are the details (eyes, hands, hands of the watch) readable at normal size?
   - Does each form have a warm side and a cool side?
   - Is the near background finer than the far background?
   - Is each block coarser in the middle than at its edge?
   - Is there any fog, glow or flat hard patch?
6. **Report** what you checked and what you could not. If you could not take a
   still, say "not looked at", never "matches the look". Then show the user the
   picture; she judges the look by eye, and her answer beats this file.

## When the user corrects the look

Change the picture, and when she confirms, update the rule here in the same
change, with the date and her words. This file is the memory of the look. A
rule that only lives in a conversation is lost.

## Known weak spots (as of 2026-12-03)

- The far wall goes nearly flat; its hairs are hard to see.
- The whole picture may be a little too bright and saturated.
- The post that holds the watch hands, seen from inside, still looks odd.
- Speed was only measured in software rendering (about 0.85 s a frame there);
  real speed on a GPU is not known.
- This is the look from Claude's reading of her words. She has not yet supplied
  one of her own Procreate drawings to compare against. If she does, it
  outranks the target pictures here.
