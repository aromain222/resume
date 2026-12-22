# 003 — Fix the reduced-motion nuke and compress the first-load sequence

- **Status**: TODO
- **Commit**: 1fc82fd
- **Severity**: MEDIUM
- **Category**: Accessibility / Purpose & frequency
- **Estimated scope**: 1 stylesheet + 1 component

## Problem

**A. Reduced motion removes all feedback.** `app/globals.css:142-154` sets every animation and transition on the page to 0.01ms:

```css
/* app/globals.css:146 — current */
*,
*::before,
*::after {
  scroll-behavior: auto !important;
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
```

AUDIT.md §6: reduced motion means *fewer and gentler* animations, not zero. This also kills hover colour transitions and press feedback, which aid comprehension and are not vestibular triggers.

**B. The hero takes ~1.9s to finish arriving.** Delays in `components/Hero.tsx`: 0.1s (kicker), 0.15s and 0.26s (name lines, 0.9s each), 0.45s / 0.5s (portrait), 0.55s (copy + CTAs), 1.1s + 0.8s (scroll cue). The last element settles around 1.9s. PRODUCT.md states a recruiter gives the page ten seconds; ~20% of that budget is spent watching it assemble.

## Target

**A.** Keep colour and opacity transitions, drop movement:

```css
/* target */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-property: opacity, color, background-color, border-color, fill, stroke !important;
    transition-duration: 150ms !important;
  }
}
```

**B.** Compress the sequence so the last element settles at or before 900ms:

| Element | Current delay / duration | Target delay / duration |
| --- | --- | --- |
| Kicker | 0.1 / 0.6 | 0.04 / 0.4 |
| Name line 1 | 0.15 / 0.9 | 0.06 / 0.62 |
| Name line 2 | 0.26 / 0.9 | 0.14 / 0.62 |
| Portrait | 0.45–0.5 / 0.8–0.9 | 0.22 / 0.6 |
| Copy + CTAs | 0.55 / 0.7 | 0.3 / 0.45 |
| Scroll cue | 1.1 / 0.8 | 0.55 / 0.4 |

Curve stays `cubic-bezier(0.16, 1, 0.3, 1)` throughout.

## Repo conventions to follow

- `components/Hero.tsx:8` already defines `const ease = [0.16, 1, 0.3, 1] as const` — reuse it, don't inline new arrays.
- The reduced-motion block is a single global rule; keep it that way rather than scattering per-component media queries.

## Steps

1. `app/globals.css`: replace the reduced-motion block with the target above.
2. `components/Hero.tsx`: update the six `transition` objects to the target delays and durations in the table. Change nothing else in the file.

## Boundaries

- Do NOT remove `useReducedMotion()` branches in components — the CSS block and the JS branch are complementary.
- Do NOT change the hero's copy, layout, or the mask-slide structure.

## Verification

- **Mechanical**: `npm run build` succeeds.
- **Feel check**: in DevTools Rendering, enable "Emulate prefers-reduced-motion: reduce", reload, and confirm: text appears instantly with no sliding, but link hover still changes colour over ~150ms and the resume button still responds to press.
- With reduced motion off, reload and confirm the hero is fully settled inside one second (record a Performance trace; the last animation frame should land before 900ms).
- **Done when**: no `transition-duration: 0.01ms` blanket rule remains, and the hero's longest delay+duration sums to ≤ 0.95s.
