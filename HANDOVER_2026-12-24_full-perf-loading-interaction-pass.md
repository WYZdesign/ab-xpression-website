# Handover — 2026-12-24 Full Performance, Loading Screen, UI + Interaction Pass

## What shipped

### Loading screen + real progress
- New `src/components/ui/LoadingScreen.tsx`, mounted in `layout.tsx` before `Providers`.
- Progress bar is driven only by real load milestones: React hydration, `document.fonts.ready`, eager/in-viewport images, the hero Three.js scene's first rendered frame (`wyz:hero-ready` / `data-hero-ready`), and `window` load / `document.readyState === 'complete'`.
- Scroll is locked (`html.is-loading`) until the page is ready, then the overlay fades out and unlocks scroll. A 12s safety net prevents a stalled resource from trapping visitors.
- SSR markup is a styled brand loader (gold/teal/purple, equalizer bars, percent, phase label); hidden via `<noscript>` if JS is disabled. Reduced-motion respects animation overrides.
- `ThreeBackground` now dispatches the ready event on first frame, on reduced-motion, and on WebGL failure.

### Performance
- First Load JS dropped from **330 kB → 185 kB**; route `/` from 183 kB → 37.7 kB.
- New `WhenVisible` + `LazySections`: LyricVisualizer, PhilosophyGarden, Beats, BrandWorld are split into their own chunks (`next/dynamic`, `ssr: false`) and only mounted near the viewport. Outer section ids stay in the DOM so nav anchors / SectionIndicator keep tracking.
- `About` lazy-loads `TimelineTunnel`; `ContentHub` lazy-loads `Immersive3DWorld`; `Beats` lazy-loads `StemVault` only when its tab is opened.
- Hero ThreeBackground: particle count reduced (1100 desktop / 450 mobile), DPR capped at 1.5, ResizeObserver on the hero container, WebGL failure guarded.
- Beats catalog renders 8 cards/page instead of all 200; no "All" genre bucket; tabs separate Catalog / Packs / Licensing / Stem Vault.
- `next.config.mjs`: added `images.qualities: [75, 85]` (removes Next 16 warning from gallery `quality={85}`).

### UI fixes
- **Hero**: removed duplicate oversized "XPRESSED" watermark; removed title/bg parallax tweens that slid the title over the subtitle; capped `text-hero` at 10.5rem so "AB XPRESSION" stays one line on 1920px screens; moved "Scroll to Explore" to the bottom of the hero via a centered flex wrapper; added spacing above subtitle.
- **About**: centered the "Abundance & Balance / Xpressed" header and paragraph; replaced the lone "Book AB Xpression" button with a full booking panel (copy + CTA + email direct + 4 mailto service links: Features & Verses, Custom Beats, Mix & Master, Speaking & Events).
- **Music**: centered album cards (text + grid centered, 2-up max-w-3xl); removed fabricated instrumental/acapella tracklist items; wired track play buttons to the real Spotify release.
- **MagneticButton**: inner content wrapper is now `inline-flex items-center gap-2 whitespace-nowrap [&_svg]:shrink-0` so icons always sit beside label text and buttons auto-size wide enough (fixes "View All Releases", "Full Catalog on BeatStars", etc.).
- **Gallery**: CSS-columns masonry using each image's native ratio (720x1080 portrait / 1620x1080 wide) with `h-auto` — full dimensions, zero crop at every viewport; lightbox still object-contain.
- **Beats**: compact tabbed layout (Beat Catalog / Packs & Bundles / Licensing / Stem Vault), horizontal scrollable genre chips with no "All", default Trap, 8-per-page pagination, BeatStars links for previews/licensing (removed dead `/demos/*.mp3` audio player + fake play counts).
- **AB Operating System**: boot log is now a clean full-section boot overlay with progress bar + Skip control; removed the stray "Boot Sequence Complete" pill; content fades/reveals after boot; quick-launch preview + dock links unchanged.
- **Videos**: centered the YouTube / Reels tabs (mx-auto + inline-flex centered); removed the fabricated "Abundance & Balance EP" reference.
- **Contact**: error state now offers a pre-filled mailto draft (name/email/subject/message) in addition to the direct email fallback when the form backend isn't configured.
- **Merch / Footer**: removed dead `xpresslyfebrand.com` links — merch CTAs route to contact / inquire flows; size selector in the merch modal now visibly selects (aria-pressed); footer "Photos" points to `#gallery`.

### Interactions (verified working)
- **Immersive3DWorld rewritten**: renderer sized to its container (was window-sized/clipped), pointer drag to rotate (touch-pan-y on mobile), wheel zoom (lets page scroll at zoom limits), zoom +/- and reset buttons, projected DOM hotspot buttons with detail card + action button, verified content only (no invented stream counts), mobile/reduced-motion fallback grid. Caption matches actual controls.
- **PhilosophyGarden**: fixed SSR/localStorage hydration mismatch; scroll watering now reads native scroll deltas (works with Lenis + slow scrolling) and visibly grows particles; fixed particle re-activation bug (parked y=1000 never restored); balance bar is now a real draggable/keyboard slider (role=slider, 0-100); Prune / unlock / Stem Vault tie-in all work.
- **Lenis scroll helper** (`src/lib/scrollTo.ts`, `window.__lenis` set in Providers): nav links, side rail, 3D hub actions, ShopRack, BrandWorld, Merch inquire now use Lenis with post-arrival position correction (fixes native smooth-scroll overshoot / lazy layout shift). `BackToTop` button appears after 700px scroll.
- **SectionIndicator** is now a clickable right-side anchor rail: dots always visible, full labels slide in on hover/focus-within, active chapter highlighted; count updated for "The Vault" (`hub`) → 13 sections.
- **WorldController**: keyboard arrows/WASD scoped to focused BrandWorld canvas (no longer hijacks page scroll); canvas focusable with aria-label; click/tap moves the player and ShopRack/GraffitiWall/Studio panels surface near blocks.
- **Modals**: Music, Merch, Videos, Gallery, Stem Vault preview all open/close, focus-trap, Escape, and restore scroll (verified via Playwright).

## Verification
- `npx tsc --noEmit` clean.
- `npx eslint .` 0 errors (2 pre-existing unused eslint-disable warnings remain in `CountUp.tsx` / `ScrollReveal.tsx`).
- `npm run build` clean; First Load JS 185 kB.
- Playwright on local production: 0 console errors; loader reaches 100% and disappears; hero no overlap; icon buttons side-by-side; Music cards + Videos tabs centered; gallery 15/15 loaded at exact natural ratios; ABOS boot reveals content; 3D hub labels/card/action scroll to `#contact` top 72px; PhilosophyGarden growth 0→67 on scroll, slider keys work, Prune works; Beats tabs/genres/pagination/Stem Vault unlock + preview dialog work; Hub/Packs/Licensing; Music/Merch/Videos modals work; Contact 503 shows mailto draft; BrandWorld canvas + movement persists; side anchor Beats lands top 72px; BackToTop returns to 0 and hides.

## Still pending on Torree / env
- Set `RESEND_API_KEY` or `FORMSPREE_ENDPOINT` in Vercel env for real contact form delivery (`/api/contact` currently returns 503 NOT_CONFIGURED with mailto fallback).
- Confirm real merch storefront URL (xpresslyfebrand.com is NXDOMAIN); CTAs currently route to contact.
- `abxpression.com` still unregistered; set `NEXT_PUBLIC_SITE_URL` when live.
- Real lyrics/stems/audio files when ready (current are approved placeholders).
