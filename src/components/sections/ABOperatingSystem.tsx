'use client'

import { useEffect, useRef, useState } from 'react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

// Terminal-style boot log, played once the section first scrolls into view.
// Pure flavor text describing this component's own real init steps --
// nothing fabricated about the artist here, just a skeuomorphic touch
// matching the "booted up like your own desktop" concept.
const BOOT_LINES = [
  'INITIALIZING AB_OS...',
  'MOUNTING CATALOG...',
  'LOADING QUICK LAUNCH...',
  'SYNCING CLOCK [LOS ANGELES]...',
]

// A fake-desktop-OS section, directly inspired by jpegmafia.net's whole-site
// concept (a menu bar with a live clock, a Finder-style window, desktop
// icons, a dock) -- reinterpreted here as one self-contained section rather
// than the whole site, in AB's own gold/teal/purple palette, and wired only
// to real, already-published destinations (the same hrefs already used in
// Footer.tsx/Contact.tsx/Music.tsx) rather than any invented tour dates or
// releases.

const quickLaunch = [
  { label: 'Purple Lamborghini', kind: 'Single', href: '#music', gradient: 'from-amber-500 via-purple-600 to-teal-600' },
  { label: 'Special Occasion ft. DisgoFeva', kind: 'Single', href: '#music', gradient: 'from-purple-700 via-fuchsia-600 to-amber-500' },
  { label: 'Beat Store', kind: '200+ Beats', href: 'https://beatstars.com/abundantbeatzz', gradient: 'from-teal-600 via-emerald-600 to-amber-500' },
  { label: 'XpressLyfe Merch', kind: 'Shop', href: '#merch', gradient: 'from-purple-600 via-amber-500 to-teal-500' },
  { label: 'All Platforms', kind: 'Beacons', href: 'https://beacons.ai/abxpression', gradient: 'from-amber-600 via-teal-600 to-purple-700' },
]

const dockApps: { label: string; href: string; icon: React.ReactNode }[] = [
  {
    label: 'Spotify',
    href: 'https://open.spotify.com/artist/3IGPq1TjPEeX6kSy3xYykc',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.3a.624.624 0 01-.86.21c-2.36-1.44-5.33-1.77-8.83-.97a.625.625 0 11-.28-1.22c3.83-.88 7.12-.5 9.76 1.12.3.19.39.58.21.86zm1.22-2.72a.78.78 0 01-1.07.26c-2.7-1.66-6.82-2.14-10.02-1.17a.78.78 0 11-.45-1.5c3.65-1.1 8.19-.57 11.28 1.33.37.23.48.72.26 1.08zm.11-2.84C14.98 9 8.9 8.8 5.44 9.84a.936.936 0 11-.54-1.79c3.98-1.2 10.59-.97 14.77 1.5a.936.936 0 01-.95 1.61z"/>
      </svg>
    ),
  },
  {
    label: 'SoundCloud',
    href: 'https://soundcloud.com/user-497001632',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M1.5 15.5c0 .28.22.5.5.5s.5-.22.5-.5v-3c0-.28-.22-.5-.5-.5s-.5.22-.5.5v3zm2 1.3c0 .3.23.53.5.53s.5-.23.5-.53v-5.6c0-.3-.23-.53-.5-.53s-.5.23-.5.53v5.6zm2 .3c0 .33.25.58.55.58s.55-.25.55-.58V9.9c0-.33-.25-.58-.55-.58s-.55.25-.55.58v7.2zm2.2.15c0 .35.27.63.6.63s.6-.28.6-.63V7.5c0-.35-.27-.63-.6-.63s-.6.28-.6.63v9.75zm2.3-.03c0 .36.3.65.65.65s.65-.29.65-.65V6.2c0-.36-.3-.65-.65-.65s-.65.29-.65.65v10.72zm2.4.03c.36 0 .66-.3.66-.67V5.2c1-.6 2.2-.95 3.48-.95 3.6 0 6.54 2.84 6.76 6.4h.4c1.75 0 3.16 1.42 3.16 3.17s-1.41 3.17-3.16 3.17H12.4c-.36 0-.65-.3-.65-.67V17z"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@abxpressland',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3L10 15z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/abxpression',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.14 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.66 1.34 1.07 2.13 1.38.76.3 1.64.49 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.07 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.66-.67 1.07-1.34 1.38-2.13.3-.76.49-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.07-1.27-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.38-2.13C19.32 1.35 18.65.94 17.86.63c-.76-.3-1.64-.49-2.91-.56C13.67.01 13.26 0 12 0z"/>
        <path d="M12 5.84A6.16 6.16 0 1012 18.16 6.16 6.16 0 0012 5.84zm0 10.16a4 4 0 110-8 4 4 0 010 8z"/>
        <circle cx="18.4" cy="5.6" r="1.44"/>
      </svg>
    ),
  },
  {
    label: 'Contact',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
]

export function ABOperatingSystem() {
  // Hydration-safe live clock, same pattern used in Navigation.tsx: start
  // empty on both server and client, fill in post-mount.
  const [clock, setClock] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  // Boot sequence: identical, empty state on server and client (nothing
  // plays until an IntersectionObserver confirms we're on the client and
  // the section is actually in view), then types out BOOT_LINES once.
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleLines, setVisibleLines] = useState(0)
  const [booted, setBooted] = useState(false)
  const hasBootedRef = useRef(false)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const d = now.toLocaleDateString('en-GB', { timeZone: 'America/Los_Angeles' }).replace(/\//g, '-')
      const t = now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour12: false })
      setClock(`${d} ${t}`)
    }
    update()
    const interval = window.setInterval(update, 1000)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (hasBootedRef.current) return
        if (!entries.some((e) => e.isIntersecting)) return
        hasBootedRef.current = true

        setVisibleLines(1)
        BOOT_LINES.slice(1).forEach((_, i) => {
          window.setTimeout(() => setVisibleLines(i + 2), 220 * (i + 1))
        })
        window.setTimeout(() => setBooted(true), 220 * BOOT_LINES.length + 260)
      },
      { threshold: 0.3 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const active = quickLaunch[activeIndex]

  return (
    <section ref={sectionRef} id="ab-os" className="relative bg-ab-black py-24 overflow-hidden" aria-label="AB OS interactive hub">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            {booted ? (
              <span className="inline-block px-4 py-1.5 rounded-full border border-ab-gold/30 text-ab-gold text-xs tracking-[0.2em] uppercase mb-4">
                Boot Sequence Complete
              </span>
            ) : (
              <div
                className="inline-flex flex-col items-start gap-0.5 px-4 py-2 rounded-lg border border-ab-gold/20 bg-black/40 text-[11px] font-mono text-ab-teal/80 mb-4 min-h-[2.75rem] min-w-[14rem]"
                aria-hidden="true"
              >
                {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
                  <span key={line}>
                    {line}
                    {i === visibleLines - 1 && <span className="animate-pulse">_</span>}
                  </span>
                ))}
              </div>
            )}
            <h2 className="abos-glitch text-4xl md:text-6xl font-bold text-ab-white" data-text="ABOS">
              AB<span className="text-ab-gold">OS</span>
            </h2>
            <p className="text-ab-white/50 mt-3 max-w-xl mx-auto">
              Everything AB Xpression, booted up like your own desktop.
            </p>
          </div>
        </ScrollReveal>

        {/* The "desktop" window */}
        <div className="relative rounded-2xl overflow-hidden border border-ab-white/10 shadow-2xl shadow-ab-purple/20 bg-gradient-to-br from-[#0d0d12] to-black">
          {/* CRT scanline overlay -- purely decorative, pointer-events-none so it never blocks clicks */}
          <div className="abos-scanlines absolute inset-0 pointer-events-none z-20" aria-hidden="true" />

          {/* Menu bar */}
          <div className="flex items-center justify-between px-4 h-10 bg-black/60 border-b border-ab-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-5 text-[13px] text-ab-white/70">
              <span className="font-bold text-ab-white">AB Xpression</span>
              <a href="#music" className="hidden sm:inline hover:text-ab-gold transition-colors">Music</a>
              <a href="#beats" className="hidden sm:inline hover:text-ab-gold transition-colors">Beats</a>
              <a href="#merch" className="hidden sm:inline hover:text-ab-gold transition-colors">Merch</a>
              <a href="#contact" className="hidden sm:inline hover:text-ab-gold transition-colors">Contact</a>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-mono text-ab-white/40 tabular-nums">
              <span className="hidden md:inline text-ab-gold/60 tracking-wide">LOS ANGELES</span>
              <span className="w-[7.8rem] text-right">{clock ?? ''}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-[1.4fr_1fr]">
            {/* Finder-style list */}
            <div className="p-2 sm:p-4">
              <div className="flex items-center gap-1.5 px-2 pb-2 mb-1 border-b border-ab-white/10">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-[11px] text-ab-white/30 tracking-wide">Quick Launch</span>
              </div>
              <ul role="list">
                {quickLaunch.map((item, i) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      onMouseEnter={() => setActiveIndex(i)}
                      onFocus={() => setActiveIndex(i)}
                      className={`flex items-center justify-between gap-3 px-3 py-3 rounded-lg transition-colors group ${
                        activeIndex === i ? 'bg-ab-gold/10' : 'hover:bg-ab-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className={`w-8 h-8 rounded-md shrink-0 bg-gradient-to-br ${item.gradient}`} aria-hidden="true" />
                        <span className="truncate text-sm text-ab-white/80 group-hover:text-ab-white">{item.label}</span>
                      </span>
                      <span className="text-[11px] text-ab-white/30 shrink-0">{item.kind}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Preview pane */}
            <div className="hidden md:flex flex-col border-l border-ab-white/10 p-6 items-center justify-center text-center">
              <div className={`w-36 h-36 rounded-xl bg-gradient-to-br ${active.gradient} shadow-lg mb-4`} aria-hidden="true" />
              <p className="text-ab-white font-semibold">{active.label}</p>
              <p className="text-ab-white/40 text-xs mt-1">{active.kind}</p>
            </div>
          </div>

          {/* Dock */}
          <div className="flex items-center justify-center gap-2 py-4 bg-black/40 border-t border-ab-white/10">
            {dockApps.map((app) => (
              <a
                key={app.label}
                href={app.href}
                target={app.href.startsWith('http') ? '_blank' : undefined}
                rel={app.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={app.label}
                title={app.label}
                className="w-11 h-11 rounded-xl bg-ab-white/5 border border-ab-white/10 flex items-center justify-center text-ab-white/60 hover:text-ab-gold hover:border-ab-gold/40 hover:-translate-y-1.5 transition-all duration-200"
              >
                {app.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
