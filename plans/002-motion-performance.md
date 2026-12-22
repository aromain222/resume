# 002 — Stop the grain repaint and move motion onto the compositor

- **Status**: TODO
- **Commit**: 1fc82fd
- **Severity**: HIGH
- **Category**: Performance
- **Estimated scope**: 1 stylesheet + every motion component, small edits

## Problem

**A. The grain layer repaints forever.** `app/globals.css:95-104` paints a fixed layer four times the viewport area (`inset: -50%`), at `z-index: 100`, and animates it on a 900ms infinite loop:

```css
/* app/globals.css:95 — current */
.grain::after {
  content: "";
  position: fixed;
  inset: -50%;
  z-index: 100;
  pointer-events: none;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,...feTurbulence...");
  animation: grain-shift 0.9s steps(4) infinite;
}
```

The page also runs Lenis smooth scroll, a rAF-driven custom cursor, and scroll-linked transforms. A permanently animating full-bleed layer competes with all of it for main-thread and GPU budget.

**B. Framer Motion shorthands are not hardware-accelerated.** Per AUDIT.md §5, `y` / `scale` shorthand props run on the main thread. They appear in every animated component, e.g. `components/Hero.tsx:65` (`{ y: "108%" }`) and `components/WhatImBuilding.tsx:222` (`{ y: 24 }`).

## Target

**A.** Keep the texture; drop the perpetual animation. The grain becomes a static, compositor-friendly layer at the viewport size:

```css
/* target */
.grain::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,...feTurbulence...");
  background-repeat: repeat;
  will-change: auto;
}
```

Delete the `@keyframes grain-shift` block at `app/globals.css:106-112` and the reduced-motion override for it at `app/globals.css:143-145` (nothing animates any more).

**B.** Replace shorthand props with full transform strings:

```tsx
/* instead of */ initial={{ y: 24, opacity: 0 }}   animate={{ y: 0, opacity: 1 }}
/* target   */   initial={{ transform: "translateY(24px)", opacity: 0 }}
                 animate={{ transform: "translateY(0px)", opacity: 1 }}
```

## Repo conventions to follow

- Tokens live in the `@theme` block at `app/globals.css:3-21`.
- Reduced-motion handling lives in one block at `app/globals.css:142-154`.
- Motion components are all `"use client"` and import `{ motion, useReducedMotion } from "framer-motion"`.

## Steps

1. `app/globals.css`: replace the `.grain::after` rule with the target above.
2. `app/globals.css`: delete `@keyframes grain-shift` and the `.grain::after { animation: none; }` line inside the reduced-motion block.
3. In every component under `components/` that passes a bare `y`, `x`, or `scale` to `initial` / `animate` / `whileInView`, convert to the full `transform` string form. Do not change the numeric values.
4. Leave `components/CustomCursor.tsx` on its existing spring — a cursor follower is gesture-driven and correct as a spring.

## Boundaries

- Do NOT remove the grain texture itself; it is part of the brand's committed identity.
- Do NOT change opacity values by more than the 0.03 → 0.035 stated above.
- Do NOT introduce `will-change: transform` on large or numerous elements.

## Verification

- **Mechanical**: `npm run build` succeeds; no `grain-shift` string remains in the repo (`grep -r grain-shift` returns nothing).
- **Feel check**: with DevTools Performance recording a scroll from top to bottom, confirm no sustained repaint band from the grain layer and frame rate holds at 60fps.
- The film-grain texture must still be visible at rest — compare a screenshot before and after at 200% zoom.
- **Done when**: grain is static, and no bare `y`/`scale` shorthand remains in scroll-triggered components.
