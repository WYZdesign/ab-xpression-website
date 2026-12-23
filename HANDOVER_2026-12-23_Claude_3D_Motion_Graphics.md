# HANDOVER — AB Xpression Website: Unique 3D Motion Graphics & Animations (Claude, 2026-12-23)

## Context
The AB Xpression site is live at **https://ab-xpression-website.vercel.app** and deployed from **W:\WYZ_Command_Center\ab-xpression-website**. The site is a single-page scroll-driven experience for AB Xpression (melodic rap artist, producer, engineer, 20+ years, Los Angeles/DMV, XpressLyfe brand).

**Current stack:** Next.js 15, TypeScript, Tailwind CSS v3, GSAP 3.12 + ScrollTrigger + Lenis, Three.js r171, Framer Motion 11.

**Current 3D/Animation features:**
- Hero: Three.js particle field (800 particles, mouse-follow parallax)
- ContentHub: Immersive3DWorld with 6 hotspots, 12 floating structures, 800 particles, floating geometry
- ABOS (AB Operating System): JPEGMAFIA-inspired fake desktop OS with terminal boot sequence, CRT scanlines, glitch hover
- Beats: 200+ deterministic catalog with mulberry32 PRNG
- Gallery: Lightroom auto-pickup with lightbox
- SectionIndicator: Fixed chapter counter (Zedysh-style)
- Navigation: Live LA clock (JPEGMAFIA-style)

**Current visual language:** Abyss Black `#0A0A0A`, Gold `#D4A843`, Teal `#00BFA6`, Purple `#6B3FA0`, Space Grotesk + system monospace.

---

## What Needs to Be Done
Create **custom 3D motion graphics, animations, and stories** that are **distinct/diverse** from other sites in the portfolio. The user explicitly wants **diversity in website portfolios** — this site should have a unique visual/animation identity that doesn't feel like a template reused across projects.

---

## Reference Sites to Differentiate From
Based on the user's references and portfolio context, avoid cloning patterns from:
- **Zedysh Studio** (3D shops, content hubs, fan engagement loops) — we already have Immersive3DWorld + ABOS
- **JPEGMAFIA** (fake desktop OS, CRT scanlines, glitch hover) — we already have ABOS
- **Strange Music** (label site, merch-focused)
- **RUSS** (shop.russworld.com, merch-heavy)
- **Foreign Made It / SoundClick** (beat store catalog, licensing tiers)
- **Young Multi** (3D-skewed discography, pixel-overlay transitions)
- **GLIX Studio** (neon glitch typography, retro UI)
- **px push** (CRT monitor framing, BSOD 404)

**Goal:** Create something that feels like **AB Xpression's own world** — not a Zedysh clone, not a JPEGMAFIA clone, not a SoundClick clone. Something that feels like **a melodic rap artist's inner world made explorable**.

---

## Specific Deliverables for Claude

### 1. "Lyric Visualizer" 3D Experience (New Section)
**Concept:** A real-time audio-reactive 3D visualization that morphs based on AB Xpression's actual lyrics/flow patterns. Not a generic audio visualizer — a **lyric topology**.

**Technical approach:**
- Use Web Audio API + Three.js
- Parse actual lyrics from the 2 verified tracks ("Purple Lamborghini", "Special Occasion ft. DisgoFeva")
- Extract: rhyme density, syllable count per bar, emotional valence per line
- Map to 3D geometry: rhyme density → vertex displacement, valence → color temperature, flow speed → particle velocity
- **Unique twist:** The geometry writes itself as you scroll — lyrics "grow" into 3D structures

**Files to create/modify:**
- `src/components/sections/LyricVisualizer.tsx` (new section)
- `src/components/ui/LyricWaveform.tsx` (reusable component)
- `src/lib/lyricParser.ts` (utility)

**Animation choreography:**
- Entry: Particles form the word "ABUNDANCE" then explode into lyric particles
- Scroll: Each bar of lyrics builds a geometric segment
- Hover: Reveal the actual lyric line with karaoke-style highlight
- Audio sync: When user plays the track, the visualizer syncs in real-time

**Differentiation:** Not a generic frequency bar visualizer. This is **lyric topology** — the shape IS the lyrics.

---

### 2. "Abundance & Balance" Philosophy Garden (New Section)
**Concept:** An interactive 3D garden that represents the "Abundance & Balance" philosophy. Two interconnected ecosystems (Abundance = gold/warm, Balance = teal/cool) that the user tends to.

**Technical approach:**
- Two particle systems that interact (gold particles flow into teal, teal stabilizes gold)
- User "tends" via scroll/mouse: watering = particle growth, pruning = geometry simplification
- State persists in localStorage — the garden remembers how you tended it
- **Story beat:** At 100% balance, a hidden track unlocks (stems for "Purple Lamborghini")

**Files to create/modify:**
- `src/components/sections/PhilosophyGarden.tsx` (new section)
- `src/components/ui/PhilosophyParticles.tsx`
- `src/lib/gardenState.ts` (localStorage persistence)

**Animation choreography:**
- Entry: Two seeds (gold + teal) fall into soil, sprout simultaneously
- Scroll: User "waters" via scroll velocity — faster scroll = more water
- Interaction: Click to "prune" — geometry simplifies, particles settle
- Completion: At equilibrium, a golden seed drops — click to unlock stems

**Differentiation:** Not a generic particle field. This is a **living metaphor** with persistence and narrative payoff.

---

### 3. "20+ Years" Timeline Tunnel (Replace/Enhance About Section)
**Concept:** A 3D tunnel where each ring = a year. User flies through 20+ years of AB Xpression's journey. Not a flat timeline — a **spatial memory palace**.

**Technical approach:**
- Cylinder/TubeGeometry with 22 rings (2004-2025)
- Each ring: year texture + key milestone (first rhyme, first beat, first show, first release, etc.)
- Camera flies through tunnel on scroll (Z-axis movement)
- Mouse parallax: look around the tunnel walls
- **Unique moment:** At 2025 ring, the tunnel opens into the Philosophy Garden

**Files to create/modify:**
- `src/components/sections/TimelineTunnel.tsx` (replace About.tsx)
- `src/components/ui/TimelineRing.tsx`
- `src/lib/timelineData.ts` (verified milestones only)

**Animation choreography:**
- Entry: Camera at tunnel entrance, rings fade in sequentially
- Scroll: Camera accelerates through tunnel, years blur
- Hover ring: Expands to show milestone detail (photo, text, audio snippet)
- Exit: Tunnel opens into Philosophy Garden (seamless transition)

**Differentiation:** Not a flat card timeline. This is **spatial memory** — you fly through time.

---

### 4. "Stem Vault" Interactive 3D Archive (Enhance Beats Section)
**Concept:** A 3D vault where each beat pack = a locked chamber. User unlocks by "picking" the lock (mouse gesture). Inside: stems floating in zero-gravity.

**Technical approach:**
- 6 chambers (one per beat pack) arranged in a circle
- Lock-picking: mouse spiral gesture → tumblers animate → chamber opens
- Inside: stems as floating capsules, each labeled (kick, snare, melody, bass, etc.)
- Click capsule → preview audio + download link
- **Easter egg:** Spin all 6 chambers fast → hidden 7th chamber (unreleased collab)

**Files to create/modify:**
- `src/components/sections/StemVault.tsx` (replace/enhance Beats.tsx packs)
- `src/components/ui/LockMechanism.tsx`
- `src/components/ui/StemCapsule.tsx`

**Animation choreography:**
- Approach: Vault door slowly opens as user scrolls near
- Lock pick: Mouse spiral → tumblers click → door swings open
- Inside: Stems float with gentle orbital motion
- Grab stem: Pull toward camera, play preview, show download

**Differentiation:** Not a card grid. This is **physical interaction** — you pick locks, you grab stems.

---

### 5. "XpressLyfe" Brand World (New Section)
**Concept:** A 3D brand universe where XpressLyfe products exist in a stylized LA street environment. User walks the block, enters shops.

**Technical approach:**
- Mini open world: 3 blocks (Studio, Shop, Alley)
- First-person or third-person walk (WASD/arrows or click-to-move)
- Studio: Beat preview stations
- Shop: Merch on racks, click to buy
- Alley: Graffiti wall with lyric snippets (spray paint effect on hover)
- **Persistent:** User's position saves — they resume where they left off

**Files to create/modify:**
- `src/components/sections/BrandWorld.tsx` (new section)
- `src/components/ui/WorldController.tsx` (movement system)
- `src/components/ui/ShopRack.tsx`
- `src/components/ui/GraffitiWall.tsx`

**Animation choreography:**
- Entry: Fade in from black, camera at street level, neon signs flicker on
- Walk: Smooth camera follow, footstep sounds (subtle)
- Shop: Hover item → lifts off rack, rotates, price tag swings
- Graffiti: Hover → paint drips down, reveals lyric

**Differentiation:** Not a product grid. This is **a place you visit**.

---

### 6. Global Animation System Enhancements
**New animation primitives to add to `src/components/ui/`:**

| Component | Purpose | Differentiation |
|-----------|---------|-----------------|
| `MorphingText.tsx` | Text that morphs between words via particle dissolution | Not simple fade — letters dissolve/reform |
| `TrailCursor.tsx` | Cursor leaves a trail that reacts to page content | Not generic trail — reacts to section (gold in Hero, teal in Hub) |
| `ScrollVelocity.tsx` | Exposes scroll velocity/direction to any component | Drives particle velocity, color shifts |
| `MagneticField.tsx` | Elements create magnetic fields that affect nearby particles | Not just buttons — any element can be magnetic |
| `AudioReactive.tsx` | Hook that exposes Web Audio analyser data to any component | Drives any animation from live audio |
| `ParticleTrail.tsx` | Elements leave particle trails on hover/drag | Not generic — styled per section (gold/teal/purple) |
| `GlitchReveal.tsx` | Text/image reveals via CRT glitch → clean | Not random — choreographed to scroll/audio |

---

## Technical Requirements

### Performance Budgets
| Metric | Budget |
|--------|--------|
| Initial JS bundle | < 200 kB gzipped |
| Three.js scene init | < 100ms |
| Frame time (desktop) | < 16.67ms (60fps) |
| Frame time (mobile) | < 33ms (30fps) |
| Memory (Three.js) | < 100MB |
| Lighthouse Performance | ≥ 90 |

### Accessibility (Non-Negotiable)
- `prefers-reduced-motion`: All 3D animations disable, fallback to static
- Keyboard navigation: All 3D interactions keyboard-accessible
- Screen readers: All 3D content has meaningful ARIA labels
- Color contrast: ≥ 4.5:1 for all text
- Focus visible: All interactive 3D elements have focus styles

### Browser Support
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- WebGL2 required (fallback to Canvas 2D for reduced-motion)
- Web Audio API for audio-reactive features

---

## File Structure to Create
```
src/
├── components/
│   ├── sections/
│   │   ├── LyricVisualizer.tsx          # NEW
│   │   ├── PhilosophyGarden.tsx         # NEW
│   │   ├── TimelineTunnel.tsx           # NEW (replaces About.tsx)
│   │   ├── StemVault.tsx                # NEW (enhances Beats.tsx)
│   │   ├── BrandWorld.tsx               # NEW
│   │   ├── SectionIndicator.tsx         # UPDATE (add new sections)
│   │   └── page.tsx                     # UPDATE (add new sections)
│   ├── ui/
│   │   ├── LyricWaveform.tsx            # NEW
│   │   ├── PhilosophyParticles.tsx      # NEW
│   │   ├── TimelineRing.tsx             # NEW
│   │   ├── LockMechanism.tsx            # NEW
│   │   ├── StemCapsule.tsx              # NEW
│   │   ├── WorldController.tsx          # NEW
│   │   ├── ShopRack.tsx                 # NEW
│   │   ├── GraffitiWall.tsx             # NEW
│   │   ├── MorphingText.tsx             # NEW
│   │   ├── TrailCursor.tsx              # NEW
│   │   ├── ScrollVelocity.tsx           # NEW
│   │   ├── MagneticField.tsx            | NEW
│   │   ├── AudioReactive.tsx            | NEW
│   │   ├── ParticleTrail.tsx            | NEW
│   │   ├── GlitchReveal.tsx             | NEW
│   │   ├── ScrollReveal.tsx             | ENHANCE
│   │   ├── TextReveal.tsx               | ENHANCE
│   │   ├── MagneticButton.tsx           | ENHANCE
│   │   ├── ThreeBackground.tsx          | ENHANCE
│   │   ├── Immersive3DWorld.tsx         | REFACTOR (modularize)
│   │   └── icons.tsx                    | UPDATE (new icons)
│   ├── hooks/
│   │   ├── useScrollVelocity.ts         | NEW
│   │   ├── useAudioReactive.ts          | NEW
│   │   ├── useMagneticField.ts          | NEW
│   │   └── useReducedMotion.ts          | ENHANCE
│   └── lib/
│       ├── lyricParser.ts               | NEW
│       ├── gardenState.ts               | NEW
│       ├── timelineData.ts              | NEW
│       ├── vaultState.ts                | NEW
│       └── worldState.ts                | NEW
```

---

## Verification Checklist (Must Pass Before Handover)

| Check | Command | Expected |
|-------|---------|----------|
| TypeScript clean | `npx tsc --noEmit` | Exit 0 |
| ESLint clean | `npm run lint` | Exit 0 |
| Build succeeds | `npm run build` | Exit 0 |
| Lighthouse Performance | `lighthouse --output=json` | ≥ 90 |
| Lighthouse Accessibility | `lighthouse --output=json` | ≥ 95 |
| No console errors | Playwright pass | 0 errors |
| Reduced motion works | Toggle in OS settings | All 3D disabled, static fallback |
| Keyboard nav | Tab through page | All interactive reachable |
| Mobile viewport | Chrome DevTools device toolbar | No overflow, touch works |
| Hydration clean | `npm run build && npm run start` | No hydration mismatches |

---

## Deployment
1. Commit all changes to `master`
2. Push to GitHub (triggers Vercel auto-deploy)
3. Verify at `https://ab-xpression-website.vercel.app`
4. Run Lighthouse CI in GitHub Actions
5. Add custom domain `abxpression.com` in Vercel Settings → Domains

---

## Notes for Claude
- **Do not clone** Zedysh/JPEGMAFIA/SoundClick patterns. Use them as inspiration only.
- **Every animation must serve the story** — AB Xpression's story: abundance, balance, 20+ years of craft.
- **No fabricated data.** Only 2 verified singles (Purple Lamborghini, Special Occasion). Everything else must come from Torree.
- **Performance first.** If it drops frames on mobile, simplify.
- **Accessibility is not optional.** Reduced-motion, keyboard, screen readers — all must work.
- **Diversity is the brief.** This site must feel like AB Xpression's world, not a template.

---

## Questions for Torree (Before Final Polish)
1. **Lyric Visualizer:** Do you have the actual lyrics text files for "Purple Lamborghini" and "Special Occasion"? (Needed for lyric topology)
2. **Philosophy Garden:** What does "Balance" feel like visually to you? (Cool/teal/water? Structured/geometric? Both?)
3. **Timeline Tunnel:** What are the 5-7 key milestones you want highlighted? (First rhyme 2004, first beat 2008, first show, first release, etc.)
4. **Stem Vault:** Which beat packs actually have stems ready for download? (Only unlock those chambers)
5. **Brand World:** What does "XpressLyfe" look like as a physical space? (Neon LA street? Minimal studio? Both?)
5. **Audio:** Do you have stem files (WAV) for the 2 verified tracks? (Needed for Lyric Visualizer audio sync)

---

**Handover complete.** All context, requirements, and deliverables documented. Ready for Claude to execute.