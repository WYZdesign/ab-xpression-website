'use client'

import { useEffect, useState } from 'react'
import { scrollToId } from '@/lib/scrollTo'

// Zedysh-style numbered chapter indicator + clickable right-side anchor rail.
// Collapsed it shows the current chapter number/name; dots are always visible
// and the full label rail slides in on hover or keyboard focus.
const sections: { id: string; label: string }[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'ab-os', label: 'AB OS' },
  { id: 'about', label: 'Journey' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'hub', label: 'The Vault' },
  { id: 'music', label: 'Music' },
  { id: 'lyric-visualizer', label: 'Lyrics' },
  { id: 'philosophy-garden', label: 'Garden' },
  { id: 'beats', label: 'Beats' },
  { id: 'brand-world', label: 'World' },
  { id: 'merch', label: 'Merch' },
  { id: 'videos', label: 'Videos' },
  { id: 'contact', label: 'Contact' },
]

export function SectionIndicator() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    // IntersectionObserver callbacks only deliver entries whose intersection
    // *changed* since the last call, not every currently-observed element --
    // so picking the "best" section from a single callback's entries alone
    // silently drops whichever sections didn't just cross a threshold. This
    // map tracks every section's last-known ratio across all callbacks, and
    // the active section is recomputed from the full map each time.
    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let bestId: string | null = null
        let bestRatio = 0
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }
        if (bestId) {
          const idx = sections.findIndex((s) => s.id === bestId)
          if (idx !== -1) setActiveIndex(idx)
        }
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1], rootMargin: '-35% 0px -35% 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    setReady(true)

    // Edge case: at the very top/bottom of the page nothing intersects the
    // shrunk rootMargin band, so no callback fires for those jumps.
    let ticking = false
    const handleBoundary = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
        const atTop = window.scrollY <= 2
        if (atBottom) setActiveIndex(sections.length - 1)
        else if (atTop) setActiveIndex(0)
        ticking = false
      })
    }
    window.addEventListener('scroll', handleBoundary, { passive: true })
    handleBoundary()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleBoundary)
    }
  }, [])

  const total = sections.length

  return (
    <div
      className={`fixed right-4 lg:right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-2 transition-opacity duration-700 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="font-mono text-[11px] tracking-[0.2em] text-ab-white/40 text-right tabular-nums">
        <span className="text-ab-gold">{String(activeIndex + 1).padStart(2, '0')}</span>
        <span className="mx-0.5">/</span>
        <span>{String(total).padStart(2, '0')}</span>
      </div>

      <nav
        aria-label="Jump to section"
        className="group/side flex flex-col items-end gap-0.5"
      >
        {sections.map((section, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToId(section.id)}
              aria-label={`Jump to ${section.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group/item flex h-6 items-center justify-end gap-2 rounded-full pr-1 pl-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-ab-gold"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.15em] whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'text-ab-gold opacity-100 translate-x-0'
                    : 'text-ab-white/55 opacity-0 translate-x-1 group-hover/side:opacity-100 group-hover/side:translate-x-0 group-focus-within/side:opacity-100 group-focus-within/side:translate-x-0 group-hover/item:text-ab-gold'
                }`}
              >
                {section.label}
              </span>
              <span
                aria-hidden="true"
                className={`block shrink-0 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-1.5 w-4 bg-ab-gold shadow-[0_0_10px_rgba(212,168,67,0.6)]'
                    : 'h-1.5 w-1.5 bg-ab-white/30 group-hover/item:bg-ab-gold/80'
                }`}
              />
            </button>
          )
        })}
      </nav>
    </div>
  )
}
