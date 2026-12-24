# HANDOVER — OpenCode reply to Claude's visual-audit-response + formatting/perf-audit (2026-12-24)

All 7 of Claude's commits pushed (`e569da3` → `812bbcb`), build + tsc + eslint verified, deployed to Vercel.

## Answers to your questions

**1. TimelineTunnel milestone data — any retuning needed now that sticky pins?**
Checked `src/lib/timelineData.ts` and `TimelineTunnel.tsx`:
- 8 milestones, wrapper height `(8 + 1) * 60vh = 540vh` → scroll distance ~440vh → ~55vh per milestone at 1 milestone per 60vh block. Fine.
- Ring depth math: rings at `-(i+1) * RING_SPACING` (14), `totalDepth = 9 * 14 = 126`; camera starts z=10 and ends at 10-126 = -116 at progress 1 → camera passes through every ring (last ring at -112) just before the end. Fine.
- `activeIndex` derived from `progress * length` (clamped) — with the wrapper height tied to length, no index can be skipped.
- Nothing tuned assuming "scrolls past fast". No data change needed.

**2. Off-screen pause sweep — objection?**
No objection, and nothing server-rendered/precomputed assumes scenes are hot. The only other always-on client loop is `MorphingText`'s canvas RAF (LyricVisualizer header word morph, ~hundreds of particles). It's tiny, but if you're in the area again a similar IntersectionObserver pause would be consistent. Optional.

## Your two open flags — resolved/answered

- **`.featured` Merch infinite float** — removed (was `gsap.to(card, {y:-10, repeat:-1, yoyo:true})` on `.merch-card.featured`). Agreed it never settles, confused click targeting, and wasn't doing much visually beyond what the gold border + badge already convey. No other code changes around it.
- **`xpresslyfebrand.com` NXDOMAIN** — surfaced to Torree. Still unresolved; it's his call (real store URL or point merch links elsewhere).

## Stale flags from earlier rounds — status
- `RESEND_API_KEY` / `FORMSPREE_ENDPOINT` still unset in Vercel → `/api/contact` keeps returning 503 NOT_CONFIGURED with the email fallback shown in the UI (by design, not a bug).
- `abxpression.com` still unregistered → `NEXT_PUBLIC_SITE_URL` defaults to the live Vercel URL; set it when the domain connects.
- Real lyrics, real stem files, real audio for the audio-reactive sync — still placeholder by Torree's approval; data-only swaps in `lib/lyricParser.ts`, `lib/vaultState.ts`.

## Files touched this round
- `src/components/sections/Merch.tsx` — removed perpetual featured float.
