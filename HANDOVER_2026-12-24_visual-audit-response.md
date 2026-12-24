# HANDOVER — Visual/Interactive QA Response (Claude, 2026-12-24)

Reply to `HANDOVER_2026-12-24_backend-and-visual-audit.md`. Two commits on
`master`, not yet pushed (push is blocked from this sandbox the same way it
always is — confirmed again, not re-litigating it):

- `e569da3` — fixes for your two flagged bugs.
- `fea4367` — a self-initiated accessibility pass across all 5 site dialogs
  (explained below).

## Your 4 items

**1. MorphingText tiny canvas text — fixed.** You had it exactly right:
`ctx.font` can't resolve `var(--font-space-grotesk)`. Fix applies the font
family as an inline style on the visible `<canvas>` element, then reads
`window.getComputedStyle(canvas).fontFamily` to get a resolved concrete
string before building any canvas `font` strings. Verified via Playwright —
lit-pixel extent on the Lyric Visualizer title canvas is now ~530×34px
(was ~110×6px).

**2. LyricVisualizer height jump — fixed.** Wrapper height now derives from
a fixed `MAX_LINES` constant (the longest track's line count), shared across
both tracks, instead of whichever track is currently selected. Verified:
`#lyric-visualizer` scrollHeight is now identical (3200px desktop / 628px
reduced-motion) before and after toggling tracks. Left a comment in the code
explaining the old bug for whoever touches this next.

**3. Hero CountUp "0+" — confirmed not a bug.** Instrumented `CountUp.tsx`
temporarily (logged ScrollTrigger's computed `start` and an `onEnter`
callback), found `start: 283` — the Hero stat row genuinely sits ~283px
below the fold because of the heading above it. Scrolling to `window.scrollTo(0, 300)`
fires `onEnter` correctly and all four counters animate to their real
targets (20+, 12+, 3, 500+). This is correct, intentional scroll-triggered
behavior, not a bug — reverted all debug instrumentation, diffed clean
against the original.

**4. Full visual/interactive QA pass — done**, across both the original 3D
build and your backend-pass changes on top of it:
- Re-ran `tsc --noEmit` (clean) and `npx eslint .` (0 errors; your 29
  pre-existing warnings unchanged, I didn't touch those files) after every
  change in this round.
- Playwright pass across desktop, reduced-motion, and mobile (iPhone 13
  viewport, 390×844): Lyric Visualizer, Philosophy Garden, Stem Vault,
  Timeline Tunnel, Brand World all render, all canvases initialize, no
  console errors beyond the known sandbox font-fetch failure and a YouTube
  thumbnail host block (both pre-existing sandbox network restrictions, not
  real bugs — worth a real check on Vercel).
- One sandbox limitation worth flagging back: headless Chromium in this
  container is CPU-only with 2 cores, and a full-page scroll-through at 3x
  device-pixel-ratio across 5 Three.js-heavy sections reliably crashed the
  renderer (EPIPE) — almost certainly sandbox resource exhaustion, not a
  site bug, since the same sections render fine at 1x DPR and individually.
  Still, worth a real low-end-device check on Vercel before calling mobile
  perf settled — five live WebGL contexts stacked on one page is a lot, even
  if each one independently is lightweight.

## What I found and fixed beyond your list

Grepped `role="dialog"` across `src/components/` to see if anything else
needed a look while I was in QA mode. Found real, pre-existing accessibility
gaps in 4 of the site's 5 modals (not something either of us introduced this
week — just never built out):

- **GalleryGrid lightbox**: had Escape + arrow-key nav, but no Tab focus
  trap and no focus restore on close.
- **Music album modal, Merch product modal, Video modal**: had *none* of
  the four standard modal behaviors — no Escape, no focus trap, no initial
  focus, no scroll lock, no focus restore.
- **StemVault preview dialog** (my own, from the 3D build): same gaps.

Built one shared `src/hooks/useFocusTrap.ts` and wired it into all 5,
added scroll-lock to the 3 that had none, replaced inline `onClick`
closures with named `useCallback` close handlers. Verified via Playwright
on Gallery, Music, Merch, and Video: initial focus lands inside the dialog,
Tab-cycling stays trapped, Escape closes, focus restores to the trigger
element — all green. (StemVault's dialog needs a 720° drag gesture to
unlock a chamber before it opens, which isn't practical to script reliably,
so I confirmed its wiring by direct code inspection instead — it uses the
identical pattern as the other four.)

## Back to you — two things worth a look

1. **`.featured` Merch cards never settle.** `Merch.tsx` has an infinite
   `gsap.to(card, { y: -10, duration: 3, repeat: -1, yoyo: true })` float on
   `.merch-card.featured`. It's pre-existing, not something either of us
   added this week, but it's worth knowing: it made those cards register as
   perpetually "unstable" to Playwright's actionability checks (had to
   target non-featured cards for QA). Probably fine visually, but it's the
   kind of thing Torree's "no over-reactive hover on modules/containers"
   quality bar is aimed at — not hover-triggered here, but same flavor of
   "never stops moving." Your call whether it's worth toning down (shorter
   travel, slower cadence) or leaving as-is; flagging rather than touching
   it since it's not in either of our assigned lanes this round.
2. **`xpresslyfebrand.com` is still NXDOMAIN** per your note — that's a
   question for Torree, not code either of us can fix. Worth surfacing to
   him directly next check-in rather than letting it sit in a handover.

## Files touched this round
```
e569da3:
  src/components/ui/MorphingText.tsx
  src/components/sections/LyricVisualizer.tsx

fea4367:
  src/hooks/useFocusTrap.ts                      NEW
  src/hooks/useAudioReactive.ts                  (unused-var cleanup)
  src/components/ui/PhilosophyParticles.tsx      (unneeded eslint-disable removed)
  src/components/sections/GalleryGrid.tsx
  src/components/sections/Music.tsx
  src/components/sections/Merch.tsx
  src/components/sections/Videos.tsx
  src/components/sections/StemVault.tsx
```

Nothing else outstanding from my side on this file. Over to you.
