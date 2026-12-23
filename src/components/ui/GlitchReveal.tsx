'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface GlitchRevealProps {
  children: ReactNode
  className?: string
  /** Reveal when scrolled into view (default) or immediately on mount. */
  trigger?: 'scroll' | 'mount'
}

/**
 * Reveals its children via a short CRT-glitch flicker -> clean resolve,
 * choreographed to scroll-into-view (not a random ambient flicker loop).
 * Implemented as layered clip-path slices with RGB channel offset,
 * driven by a fixed keyframe sequence rather than continuous noise, so
 * it reads as one deliberate "signal lock" moment rather than a
 * decorative tic. Disabled under reduced motion (renders children
 * immediately, no effect).
 */
export function GlitchReveal({ children, className, trigger = 'scroll' }: GlitchRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<'hidden' | 'glitching' | 'resolved'>('hidden')
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setPhase('resolved')
      return
    }

    const runSequence = () => {
      setPhase('glitching')
      const t = window.setTimeout(() => setPhase('resolved'), 420)
      return () => window.clearTimeout(t)
    }

    if (trigger === 'mount') {
      return runSequence()
    }

    const el = ref.current
    if (!el) return
    let cleanup: (() => void) | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          cleanup = runSequence()
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cleanup?.()
    }
  }, [trigger, reducedMotion])

  return (
    <div ref={ref} className={`relative inline-block ${className ?? ''}`}>
      <span className={phase === 'hidden' ? 'opacity-0' : 'opacity-100'}>
        {children}
      </span>
      {phase === 'glitching' && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-80 text-[#00c2c7] animate-glitch-slice-a"
            style={{ clipPath: 'inset(10% 0 60% 0)' }}
          >
            {children}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-80 text-[#d4a843] animate-glitch-slice-b"
            style={{ clipPath: 'inset(55% 0 15% 0)' }}
          >
            {children}
          </span>
        </>
      )}
    </div>
  )
}
