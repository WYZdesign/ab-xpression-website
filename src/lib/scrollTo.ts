'use client'

import type Lenis from 'lenis'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

const NAV_OFFSET = -72

/**
 * Smooth-scroll to a section by id. Uses the live Lenis instance when
 * available (native smooth scrollIntoView fights Lenis's rAF loop and can
 * overshoot to the bottom of the page on long jumps), with a native fallback
 * for reduced-motion / before-hydration clicks.
 *
 * After arriving, re-checks the element's position a few times: lazy-loaded
 * sections above the target can mount mid-scroll and shift the layout, so
 * the final position is nudged into place if it drifted.
 */
export function scrollToId(id: string) {
  const clean = id.replace(/^#/, '')
  const el = document.getElementById(clean)
  if (!el) return
  const lenis = typeof window !== 'undefined' ? window.__lenis : undefined

  if (!lenis) {
    const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
    return
  }

  lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.1 })

  // Correct for layout shifts from lazy sections mounting while scrolling.
  let attempts = 0
  const verify = () => {
    if (!window.__lenis) return
    attempts += 1
    const top = el.getBoundingClientRect().top
    const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
    if (Math.abs(top + NAV_OFFSET) > 24 && !(nearBottom && top < 0)) {
      if (attempts <= 4) {
        window.__lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 0.35, lock: true })
        window.setTimeout(verify, 450)
      }
    }
  }
  window.setTimeout(verify, 1250)
}

export function scrollToTop() {
  if (typeof window === 'undefined') return
  if (window.__lenis) {
    window.__lenis.scrollTo(0, { duration: 1.1 })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
