'use client'

import { useEffect, useState } from 'react'

// Zedysh-style numbered chapter indicator: a small fixed badge reading
// "(02) ABOUT · 02/06" that tracks whichever main section is currently
// in view. Purely a navigation/orientation touch -- it never drives
// layout or content, so there's nothing for it to get wrong hydration-
// wise beyond the usual "don't know the real answer until the client
// measures the page" problem, which is solved the same way as every
// other client-only value in this codebase: render a fixed, deterministic
// first state (section 1) on both server and client, then correct it
// in an effect once IntersectionObserver can actually watch the page.
const sections: { id: string; label: string }[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'ab-os', label: 'AB OS' },
  { id: 'about', label: 'Journey' },
  { id: 'gallery', label: 'Gallery' },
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

    // Edge case the observer above can't cover: once scrolled past the last
    // tracked section's shrunk rootMargin band (at the very bottom of the
    // page -- or after a near-instant jump there via the End key, a footer
    // anchor link, or a fast scroll fling), nothing is "intersecting"
    // anymore, so no callback ever fires and the indicator is left showing
    // whatever it last had (which, on a direct jump from page load, is
    // still the initial default -- "Intro"). A cheap scroll listener that
    // only checks the true top/bottom of the document corrects that without
    // touching the interior-scroll behavior above, which already works.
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

  const current = sections[activeIndex]
  const total = sections.length

  return (
    <div
      className={`fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-2 transition-opacity duration-700 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <div className="font-mono text-[11px] tracking-[0.2em] text-ab-white/40 text-right">
        <span className="text-ab-gold">{String(activeIndex + 1).padStart(2, '0')}</span>
        <span className="mx-0.5">/</span>
        <span>{String(total).padStart(2, '0')}</span>
      </div>
      <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-ab-white/60">
        {current.label}
      </div>
      <div className="w-px h-16 bg-gradient-to-b from-ab-gold/60 via-ab-white/10 to-transparent" />
    </div>
  )
}
