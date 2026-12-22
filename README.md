# AB Xpression Official Website

A high-end, immersive music artist website built with Next.js 15, featuring Awwwards-level animations, parallax scrolling, and premium UX.

## 🎨 Features

- **Immersive Hero**: Three.js particle background with mouse interaction
- **Smooth Scrolling**: Lenis + GSAP ScrollTrigger for buttery-smooth animations
- **Magnetic Buttons**: Physics-based hover interactions
- **Scroll Animations**: Staggered reveals, text animations, parallax effects
- **Custom Cursor**: Desktop cursor with hover/click states
- **Music Catalog**: Album/EP showcase with modal details
- **Beat Store**: Packs & singles with licensing tiers
- **Merch Shop**: Product cards with size selection
- **Video Gallery**: YouTube videos + Instagram Reels
- **Contact Form**: Multi-purpose inquiry form
- **Fully Responsive**: Mobile-first, works on all devices
- **Accessibility**: WCAG AA compliant, reduced motion support

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP + ScrollTrigger + Lenis
- **3D**: Three.js (WebGL)
- **Transitions**: Framer Motion
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm/yarn/pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ab-xpression-website.git
cd ab-xpression-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles, animations, utilities
│   ├── layout.tsx           # Root layout with fonts & metadata
│   ├── page.tsx             # Main page composition
│   ├── providers.tsx        # Client providers (Lenis, GSAP)
│   └── sitemap.ts           # Dynamic sitemap generation
├── components/
│   ├── ui/
│   │   ├── CustomCursor.tsx     # Custom cursor with follower
│   │   ├── MagneticButton.tsx   # Physics-based button
│   │   ├── ScrollReveal.tsx     # GSAP scroll animations
│   │   ├── ThreeBackground.tsx  # Three.js backgrounds
│   │   └── Navigation.tsx       # Responsive navigation
│   └── sections/
│       ├── Hero.tsx          # Hero with 3D particles
│       ├── About.tsx         # Timeline + roles
│       ├── Music.tsx         # Discography catalog
│       ├── Beats.tsx         # Beat store with packs
│       ├── Merch.tsx         # Merchandise grid
│       ├── Videos.tsx        # Video + Reels gallery
│       ├── Contact.tsx       # Contact form + methods
│       └── Footer.tsx        # Footer with links
├── lib/
│   └── utils.ts             # Utility functions
└── types/
    └── index.ts             # TypeScript types
```

## 🎯 Key Animations

### Hero Section
- Three.js particle system (2000 particles)
- Mouse-following parallax
- Staggered text reveals
- Scroll-triggered fade/parallax

### About Timeline
- Pinned timeline with progress line
- Side-alternating cards
- Scroll-scrubbed animations

### Music/Beats/Merch
- Staggered grid entrances
- Hover scale/glow effects
- Modal detail views

### Custom Cursor
- Main cursor + smooth follower
- Hover expansion on interactive elements
- Click scale feedback
- Reduced motion fallback

## 🎨 Design System

### Colors
- **Black**: `#0A0A0A` (primary background)
- **Gold**: `#D4A843` (primary accent)
- **Teal**: `#00BFA6` (secondary accent)
- **Purple**: `#6B3FA0` (tertiary accent)

### Typography
- **Display**: Space Grotesk (variable weight)
- **Body**: Space Grotesk
- **Mono**: JetBrains Mono

### Spacing Scale
- Base: 4px
- Custom: 18, 22, 30, 40, 50

## ♿ Accessibility

- Semantic HTML5
- ARIA labels & roles
- Focus visible states
- Reduced motion support
- Color contrast ratios (WCAG AA)
- Keyboard navigation
- Screen reader optimized

## 📱 Performance

- Code splitting per section
- Lazy-loaded Three.js
- Optimized images (AVIF/WebP)
- Font preloading
- Minimal JS bundle
- Vercel Edge caching

## 🔧 Configuration

### Environment Variables

```env
# Optional: Analytics
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=

# Optional: Forms
FORMSPREE_ENDPOINT=
```

### Tailwind Config

Custom theme in `tailwind.config.ts` with:
- Custom color palette
- Fluid typography scales
- Custom animations
- Extended spacing

## 📦 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

```bash
# Vercel CLI
npm i -g vercel
vercel --prod
```

### Docker

```dockerfile
# Included in deployment-patterns
docker build -t ab-xpression .
docker run -p 3000:3000 ab-xpression
```

## 📄 License

MIT License - Built for AB Xpression / XpressLyfe Brand

## 🤝 Credits

- **Artist**: AB Xpression (@abxpression)
- **Brand**: XpressLyfe
- **Design/Dev**: WYZ Design
- **Inspiration**: Awwwards SOTD winners (David Kushner, Rauw Alejandro, YAMÊ, Joey Bada$$)

---

**Abundance & Balance Xpressed** 🌎