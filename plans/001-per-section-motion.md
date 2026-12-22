# 001 — Replace the uniform fade-up with per-section motion

- **Status**: TODO
- **Commit**: 1fc82fd
- **Severity**: HIGH
- **Category**: Cohesion & tokens / Purpose
- **Estimated scope**: 4 components, medium

## Problem

Every scroll-revealed element on the site uses the same entrance regardless of what it reveals — a product screenshot, a résumé row, and a long-form essay all arrive identically:

```tsx
/* components/WhatImBuilding.tsx:222 — current */
initial={reduceMotion ? false : { opacity: 0, y: 24 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: Math.min(index * 0.07, 0.21) }}
```

```tsx
/* components/Experience.tsx:159 — current */
initial={reduceMotion ? false : { opacity: 0, y: 24 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.55, ease, delay: 0.05 }}
```

```tsx
/* components/Ideas.tsx:50 — current */
initial={reduceMotion ? false : { opacity: 0, y: 22 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.55, ease, delay: index * 0.08 }}
```

Per AUDIT.md §7, the tell is the uniform reflex: one identical entrance applied to every section. Each reveal should fit what it reveals.

## Target

Three distinct reveals, each matched to its content. All use the existing expo curve `cubic-bezier(0.16, 1, 0.3, 1)`.

**Work imagery — clip-path wipe (the image is uncovered, not floated in):**

```tsx
initial={reduceMotion ? false : { clipPath: "inset(0 0 100% 0)" }}
whileInView={{ clipPath: "inset(0 0 0% 0)" }}
transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
```

**Timeline rows — the rule draws, then the row settles horizontally (a list being written down):**

```tsx
/* the row */
initial={reduceMotion ? false : { opacity: 0, transform: "translateX(-12px)" }}
whileInView={{ opacity: 1, transform: "translateX(0px)" }}
transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
/* the hairline above it */
initial={reduceMotion ? false : { transform: "scaleX(0)" }}
whileInView={{ transform: "scaleX(1)" }}
transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
style={{ transformOrigin: "left" }}
```

**Section headings — mask-slide, imitating the hero name treatment:**

```tsx
<span className="block overflow-hidden">
  <motion.span
    className="block"
    initial={reduceMotion ? false : { transform: "translateY(108%)" }}
    whileInView={{ transform: "translateY(0%)" }}
    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
  >
```

**Essay rows keep opacity only** (no movement): long text sliding is noise.

```tsx
initial={reduceMotion ? false : { opacity: 0 }}
whileInView={{ opacity: 1 }}
transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
```

Stagger where a group enters together: 30–80ms per AUDIT.md §7. Use `delay: index * 0.06`, capped at 0.18.

## Repo conventions to follow

- The expo curve is already tokenized in `app/globals.css:20` as `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` and mirrored in JS as `const ease = [0.16, 1, 0.3, 1] as const` at the top of each motion component.
- Exemplar to imitate: `components/Hero.tsx:63-72` — the overflow-hidden wrapper plus inner `motion.span` mask-slide is exactly the pattern section headings should adopt.
- Every component already reads `useReducedMotion()` and passes `false` as `initial`. Keep that branch.

## Steps

1. `components/WhatImBuilding.tsx`: replace the card-level fade-up with the clip-path wipe on the image wrapper only. Text below the image gets opacity-only, `delay: 0.08`.
2. `components/Experience.tsx`: replace the card fade-up with the row + hairline pair above.
3. `components/Ideas.tsx`: replace the fade-up with opacity-only.
4. All three: wrap the `<h2>` in the mask-slide pattern from `Hero.tsx:63-72`.
5. `components/Contact.tsx:26`: keep the existing reveal; it is the page's final beat and already differs in duration.

## Boundaries

- Do NOT touch `components/CustomCursor.tsx`, `components/ClickBurst.tsx`, or `components/SmoothScroll.tsx`.
- Do NOT add dependencies. Framer Motion 12 is already present.
- Do NOT change copy or layout structure — motion properties and the minimum wrapper markup only.

## Verification

- **Mechanical**: `npx tsc --noEmit` clean; `npm run build` succeeds.
- **Feel check**: scroll the page slowly and confirm the four sections no longer arrive identically; the screenshots uncover downward, timeline rules draw left-to-right, essays only fade.
- In DevTools Rendering, enable "Emulate prefers-reduced-motion" and confirm content is visible immediately with no movement.
- **Done when**: no `y: 2x` fade-up remains in `WhatImBuilding`, `Experience`, or `Ideas`.
