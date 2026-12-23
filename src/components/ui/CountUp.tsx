'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface CountUpProps {
  /** The full display value, e.g. "20+", "500+", "3". Only the leading
   * integer is animated; any surrounding text (a "+" suffix, etc.) is
   * preserved exactly as given. */
  value: string
  duration?: number
  className?: string
}

/**
 * Counts up from 0 to the number in `value` once it scrolls into view,
 * then holds -- doesn't replay on every re-entry (toggleActions here is
 * just "play none none none", distinct from the reveal animations
 * elsewhere on the page which do reverse/replay, since a stat ticking
 * back down to 0 on scroll-up would read as a bug, not a feature).
 */
export function CountUp({ value, duration = 1.6, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : null
  const suffix = match ? match[2] : ''

  useEffect(() => {
    const el = ref.current
    if (!el || target === null) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }

    setDisplay(`0${suffix}`)
    const counter = { n: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        n: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
          once: true,
        },
        onUpdate: () => setDisplay(`${Math.round(counter.n)}${suffix}`),
      })
    }, el)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, suffix, duration, value])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
