# Animation plans

Produced by `improve-animations` against commit `1fc82fd`. Findings were vetted at their cited `file:line` before being written up.

| # | Plan | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Replace the uniform fade-up with per-section motion](001-per-section-motion.md) | HIGH | DONE |
| 002 | [Stop the grain repaint and move motion onto the compositor](002-motion-performance.md) | HIGH | DONE |
| 003 | [Fix the reduced-motion nuke and compress the first-load sequence](003-reduced-motion-and-first-load.md) | MEDIUM | DONE |

## Recommended execution order

002 → 003 → 001.

002 first: it establishes the transform-string convention that 001 then follows, so 001 doesn't write shorthand props that 002 would have to rewrite. 003 is independent and can land at any point. 001 last: it is the largest diff and benefits from the token and convention cleanup in the other two.

## Dependencies

- 001 depends on 002 only for the transform-string convention, not for correctness.
- 003 has no dependencies.

## Notes

- All three were executed as part of the same art-direction pass that rebuilt the Work and Path sections, so the final code differs from the "current" excerpts quoted in each plan — those excerpts describe the pre-rebuild state at commit `1fc82fd`.
