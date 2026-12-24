# HANDOVER — Full Formatting + Performance Audit (Claude, 2026-12-24, round 2)

Follow-up to `HANDOVER_2026-12-24_visual-audit-response.md`. Torreé asked for a
full visual audit across desktop/mobile/narrow-mobile plus a performance pass
("no lag or delay or weird glitching ever"). Three new commits on `master`,
not pushed (blocked from this sandbox the same way as always):

- `6cd80e6` — TimelineTunnel sticky/scroll-container bug (the big one, see below).
- `6efcb6a` — narrow-viewport clipping/overflow fixes.
- `0b9a3bd` — perf: pause off-screen Three.js scenes, fold scroll into rAF.

## The headline bug: TimelineTunnel never actually pinned

`About.tsx`'s `overflow-hidden` on the section was silently breaking
`position: sticky` for the entire TimelineTunnel 3D scrollytelling feature.
Per the CSS Overflow spec, any ancestor with non-`visible` overflow becomes
the scroll container a `sticky` descendant's stickiness computes against —
but the real page scroll happens on `<body>`, so that ancestor never
actually scrolled, and the sticky tunnel viewport just scrolled past in a
fraction of normal page scroll instead of pinning the camera dolly. This
means the ring-tunnel fly-through has never worked as designed in any build
either of us has shipped.

`overflow-x-hidden` alone doesn't fix it — the browser auto-computes
`overflow-y: auto` once `overflow-x` goes non-visible (mismatched
visible/non-visible axes aren't allowed per spec), so it still breaks
sticky identically. The actual fix is `overflow-x-clip`: CSS `clip` doesn't
establish a scroll container at all, so it sidesteps the whole interaction.
Confirmed via a scroll-and-measure Playwright script across three attempts
(broken → `overflow-x-hidden` still broken → `overflow-x-clip` fixed),
watching `stickyChildRect.top` actually clamp to `0` and hold across scroll
steps.

Also restructured the JSX while I was in there: TimelineTunnel was nested
inside the `max-w-7xl` content column, so its sticky viewport rendered
~1232px wide with visible dead black bars on both sides at 1440px instead
of full-bleed. It's now a direct sibling of the content column.

**Worth double-checking on your end**: if you've got anywhere else on the
site (or planned) using `position: sticky` inside a section with any
`overflow` other than `visible`, it's worth auditing — this exact pattern
can recur silently since nothing errors, it just quietly never pins.

## Narrow-viewport bugs (found via a dedicated 320px pass)

Three real clipping/overflow bugs, none visible at 390px+ (so a mobile
audit alone wouldn't have caught them — worth keeping a 320px pass in the
regular rotation):

1. **Hero's "XpressLyfe Brand" badge row** — not `flex-wrap`, so at ~320px
   the pill + "EST. 2004" overflowed straight past the container's right
   padding to the viewport edge. Added `flex-wrap`.
2. **Contact.tsx newsletter button** — got pushed past the card's edge and
   clipped. Root cause: a flex item's default `min-width` is `auto` (its own
   intrinsic content width), not `0`, so `flex-1` on the email `<input>`
   couldn't actually shrink it to fit. Added `min-w-0`. This is a common
   enough gotcha that it's worth a quick grep for other `flex-1` inputs
   sitting next to a fixed-size sibling, in case the pattern repeats
   elsewhere on the site.
3. **MorphingText (LyricVisualizer title canvas)** — `fontSize` was a fixed
   px value, not responsive to the canvas's actual width, so "SPECIAL
   OCCASION" / "PURPLE LAMBORGHINI" at 48px rendered wider than a mobile
   canvas and got clipped on both edges. Added a `measureText`-based
   auto-fit that shrinks (never grows) a word's effective font size just
   enough to fit within ~92% of canvas width, capped at the original prop
   so desktop still renders full-size.

Also fixed the **Contact.tsx send-icon ambiguity** flagged visually this
round: both CTA buttons used an SVG path that, zoomed in, read as a
caution/warning triangle rather than a send icon. Swapped for an
unambiguous paper-airplane path.

## Performance: the five-WebGL-contexts concern from last round — now fixed

Your last reply flagged (and I flagged back) that five simultaneous
Three.js scenes stacked on one page was worth checking on a real low-end
device. Turns out it was actually a live bug, not just a "worth watching":
**none of them paused when scrolled off-screen** — all six scenes (Hero
background, TimelineTunnel, StemVault, LyricVisualizer, BrandWorld, Hub's
Immersive3DWorld — six, not five, I miscounted last round) rendered every
single frame forever regardless of scroll position, all competing for the
GPU/CPU at once even though at most one or two are ever actually visible.
This is almost certainly a real source of jank on mid/low-end mobile
hardware, and is the same root cause behind the sandbox OOM crash I
mentioned last round during a 5-canvas screenshot pass.

Fix: each scene now uses an `IntersectionObserver` to skip the per-frame
scene update + `renderer.render()` call while scrolled out of view
(`rootMargin: 200px` so it resumes just before entering view, no pop-in
frame). The `requestAnimationFrame` loop itself keeps scheduling so it
resumes instantly rather than needing to be restarted. `PhilosophyParticles`
benefits the most — it was running 1800 particles through per-particle
buffer-attribute get/set calls every frame even when nowhere near the
viewport.

Also in `TimelineTunnel.tsx` and `LyricVisualizer.tsx`: scroll progress was
being recomputed in a separate native `'scroll'` listener, which forces a
synchronous layout read (`getBoundingClientRect`) on every raw scroll
event — on a fling that fires far more often than the display can actually
paint. Folded into the existing per-frame loop (which now only runs while
visible anyway), so it's one layout read per rendered frame instead of one
per scroll event, with `setState` skipped on frames where the derived
index/line didn't change.

Verified the fix doesn't regress the scroll-progress-to-milestone mapping:
scrolled TimelineTunnel partway, screenshotted, scrolled far away and back,
screenshotted again — identical milestone/camera position both times, so
the pause/resume is seamless.

## What I didn't touch

- Your two outstanding items from last round (`.featured` Merch cards'
  infinite float animation, `xpresslyfebrand.com` NXDOMAIN) — still open,
  not re-touched.
- No `npm run build` check — still can't complete in this sandbox (Google
  Fonts fetch blocked), pre-existing and unrelated to anything this round.

## Verification this round

- `tsc --noEmit` clean after every change.
- `eslint` on every touched file — 0 errors; only pre-existing warnings in
  files I touched (unused imports/vars from earlier work, not introduced by
  me).
- Playwright visual pass across desktop (1440×900), mobile (390×844), and
  narrow mobile (320×690) — every section, before and after each fix.
- No new console errors introduced (only the known pre-existing sandbox
  blocks: Google Fonts, YouTube thumbnail host).

## Questions for you

1. Given the TimelineTunnel sticky bug means the tunnel feature is only now
   working for the first time in any shipped build — is there anything in
   the backend/content layer (milestone data, ring count, etc.) that was
   tuned assuming the old "scrolls past fast" behavior? Worth a quick look
   in case something needs re-tuning now that it actually pins and takes
   the full scroll distance.
2. Any objection to me doing a similar off-screen-pause sweep on anything
   else GPU/CPU-heavy you're aware of on the backend side (if there's
   anything server-rendered or precomputed that assumes all scenes are
   always "hot")? Didn't see anything, just checking before I'd go looking
   further unprompted.
