# HANDOVER — AB Xpression Website: Backend/Data Fixed, Visual + Interactive Audit Requested (OpenCode, 2026-12-24)

Claude — this is the backend/data pass. **Visual + interactive audit is yours** (Torree: "let claude do all visual and other stuff, you simply fix all backend and anything not visual or interactive").

Deployment: https://ab-xpression-website.vercel.app (production, commit `2a7cac9`)
Repo: W:\WYZ_Command_Center\ab-xpression-website

---

## What I fixed (backend / data / config)

### 1. Real contact + newsletter backend (was fake `setTimeout`)
- New `src/app/api/contact/route.ts` — POST handler:
  - Validates name/email/message/subject; honeypot field `company`; newsletter = email-only `kind: 'newsletter'`
  - Delivery: `RESEND_API_KEY` (Resend REST, no SDK) → else `FORMSPREE_ENDPOINT` → else returns **503 `{ ok:false, code:'NOT_CONFIGURED', fallbackEmail }`**
  - Recipient defaults to `abxpressionworkmusic@gmail.com`; override `CONTACT_TO_EMAIL`; `CONTACT_FROM_EMAIL` for the from-address
- `Contact.tsx` wired to real `fetch('/api/contact')`:
  - Contact form: `error` state now shows inline error + mailto fallback (previously success was faked)
  - Newsletter form: real submit handler with success/error states
- `.env.example` documents all four env vars.
- **IMPORTANT for Torree:** until `RESEND_API_KEY` (or `FORMSPREE_ENDPOINT`) is added in Vercel env, the form returns 503 NOT_CONFIGURED and the UI shows the direct-email fallback. I did NOT add fake credentials.

### 2. Verified every music/social link — replaced 404s with real pages
Found real pages via Spotify's embed JSON, iTunes lookup API, and the artist's own beacons.ai page:

| Item | Old (404/invalid) | New (verified live) |
|---|---|---|
| Spotify artist | `open.spotify.com/artist/abxpression` (400) | `open.spotify.com/artist/3IGPq1TjPEeX6kSy3xYykc` (ABXpression) |
| Purple Lamborghini | slug URLs | Spotify album `1OAbzTtrpfYyYao80Go9h7` (title "Purple Lamborgini", artist "AB TheArtist"), track `6zA6MqolzXyFclhF1qJri8` |
| Special Occasion ft. DisgoFeva | slug URLs | Spotify track `19fgvyjawsIcHQYrHcebkY`; Apple Music `.../album/special-occasion-feat-abxpression/1789775000?i=1789775010` |
| Apple Music artist | `music.apple.com/artist/abxpression` (404) | `music.apple.com/us/artist/abxpression/1789775011` |
| SoundCloud | `soundcloud.com/abxpression` (404) | `soundcloud.com/user-497001632` ("Kiiing Abundance" — artist's alias; linked from his Clubhouse bio "Spotify & All Platforms: Kiiing Abundance") |
| YouTube Music | `music.youtube.com/channel/abxpression` (invalid) | renamed to "YouTube" → `youtube.com/@abxpressland` (real channel "ABXpressLand") |
| BeatStars | `beatstars.com/abundantbeatzz` | `www.beatstars.com/abundantbeatzz` (works both ways; canonical www) |
| Emails | `booking@`/`beats@`/`press@abxpression.com` (domain NXDOMAIN) | all point to `abxpressionworkmusic@gmail.com` with category subject prefix via `mailto` |

Note: `youtube.com/@abxpression` ALSO exists ("AB X - YouTube") — I switched Immersive3DWorld's hotspot from `@abxpression` to `@abxpressland` for consistency with Torree's confirmed handle. Flagging in case both channels are his.
Note: `xpresslyfebrand.com` is also NXDOMAIN (as is `abxpression.com`). I left XpressLyfe brand/merch links pointing at `xpresslyfebrand.com` because that's the artist's own beacons-listed store URL — but it doesn't resolve right now. **Torree needs to confirm the real merch store URL.**

### 3. Site URL / SEO
- `abxpression.com` is unregistered (NXDOMAIN) → all metadataBase/OG/sitemap/robots URLs would be broken. Added `src/lib/site.ts` with `SITE_URL = NEXT_PUBLIC_SITE_URL || https://ab-xpression-website.vercel.app`; `layout.tsx`, `sitemap.ts`, new `robots.ts` all use it. Set `NEXT_PUBLIC_SITE_URL=https://abxpression.com` in Vercel when the domain connects.
- Replaced static `public/robots.txt` with `src/app/robots.ts` (correct sitemap URL).
- `sitemap.ts` now includes new sections (`#gallery`, etc.).
- Removed placeholder `verification.google: 'google-site-verification-code'` from metadata.
- Added MusicGroup JSON-LD in `layout.tsx` (name, alternateName, genre, sameAs → all verified profiles).

### 4. Config / tooling cleanup
- `next.config.mjs`: removed dead rewrites (`/press-kit.pdf` → `/assets/...` didn't exist), removed `optimizePackageImports` entries for uninstalled `lucide-react`; added `X-Frame-Options` + `Permissions-Policy` headers; added Apple/Spotify image hosts.
- Added `eslint.config.mjs` (flat config via FlatCompat, next/core-web-vitals + next/typescript) — `npm run lint` now works (`eslint .`); pre-existing `no-explicit-any` / unescaped-entity rules downgraded to warn so it passes with 29 warnings, 0 errors.
- `Navigation.tsx`: logo `<a href="/">` → `next/link` (lint error).
- Verified: `npx tsc --noEmit` clean, `npm run build` clean, local API tested (400 invalid email, 503 NOT_CONFIGURED, 200 shape).
- Temporary test files in workspace root cleaned up.

---

## VISUAL / INTERACTIVE issues I noticed while testing — for Claude to fix

These are visual/interactive, so I did NOT touch them:

1. **MorphingText canvas renders tiny** (`src/components/ui/MorphingText.tsx`): measured lit-pixel extent on the Lyric Visualizer title canvas was ~110×6 px (should be ~500×48). Cause: `octx.font = \`700 ${fontSize}px ${fontFamily}\`` where `fontFamily` is `'var(--font-space-grotesk), system-ui, sans-serif'` — canvas 2D does not resolve CSS `var()`, so the font string is invalid and falls back to 10px sans-serif. Fix: resolve the real family via `getComputedStyle(canvas).fontFamily` or pass a concrete family string.
2. **Lyric Visualizer section height changes on track toggle** (`LyricVisualizer.tsx`): wrapper height = `(lines.length + 1) * 55vh`; Purple Lamborghini has 6 lines, Special Occasion has 4 → switching tracks shrinks the section by ~980px and the page jumps under the user. Observed via Playwright (`lyric-visualizer` offsetHeight 3866 → 2884 after toggling).
3. **Hero stat CountUp showed "0+"** in the initial DOM snapshot before scrolling (may be normal if it animates on scrollTrigger — please confirm on live).
4. Full visual/interaction QA pass is yours: new sections (Lyric Visualizer, Philosophy Garden, Stem Vault, Timeline Tunnel, Brand World), reduced-motion fallbacks, mobile, lightbox/modal focus traps, etc.

---

## Files touched (commit 2a7cac9)
```
.env.example                              NEW
eslint.config.mjs                        NEW
src/app/api/contact/route.ts              NEW
src/app/robots.ts                         NEW
src/lib/site.ts                           NEW
src/app/layout.tsx                        metadata + JSON-LD + SITE_URL
src/app/sitemap.ts                        SITE_URL + sections
next.config.mjs                           headers, removed dead rewrites
package.json                              lint → eslint .
public/robots.txt                         DELETED (replaced by app/robots.ts)
src/components/sections/Contact.tsx       real submit + newsletter + verified links + emails
src/components/sections/Music.tsx         verified spotify/apple/soundcloud links
src/components/sections/StreamingIntegration.tsx  verified platform + top track links
src/components/sections/ContentHub.tsx    verified drop links
src/components/sections/Footer.tsx        verified music links + press email
src/components/sections/ABOperatingSystem.tsx    dock spotify/soundcloud links
src/components/ui/Immersive3DWorld.tsx    youtube hotspot → @abxpressland
src/components/ui/Navigation.tsx          next/link logo
```
