'use client'

import { ReactNode, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      // Current Lenis API drops the old smooth/smoothTouch toggles in
      // favor of always-smooth wheel scrolling plus this explicit
      // opt-out -- honors prefers-reduced-motion automatically.
      respectReducedMotion: true,
    })

    // Drive Lenis from gsap.ticker ONLY. Lenis and GSAP/ScrollTrigger must
    // share a single clock -- a separate native requestAnimationFrame loop
    // calling lenis.raf() *in addition to* this one double-drives Lenis
    // every frame with two different timestamp sources, which corrupts its
    // internal velocity/delta tracking and desyncs any scrub-linked
    // ScrollTrigger (pins especially) from the real scroll position.
    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    window.__lenis = lenis

    return () => {
      if (window.__lenis === lenis) delete window.__lenis
      lenis.destroy()
      gsap.ticker.remove(update)
    }
  }, [])

  return <>{children}</>
}