'use client'

import { useEffect, useRef, useState } from 'react'

export interface ScrollVelocityState {
  /** Signed pixels/frame, smoothed. Positive = scrolling down. */
  velocity: number
  /** -1, 0, or 1. */
  direction: -1 | 0 | 1
  /** 0..1, clamped, smoothed -- convenient for driving opacity/scale. */
  intensity: number
}

/**
 * Exposes live scroll velocity to any component. Used to drive particle
 * speed, color temperature shifts, and other scroll-reactive animation
 * across the 3D sections, so each section doesn't reimplement its own
 * rAF-throttled scroll listener.
 */
export function useScrollVelocity(): ScrollVelocityState {
  const [state, setState] = useState<ScrollVelocityState>({ velocity: 0, direction: 0, intensity: 0 })
  const lastY = useRef(0)
  const smoothed = useRef(0)
  const raf = useRef<number | null>(null)

  useEffect(() => {
    lastY.current = window.scrollY
    let ticking = false

    const tick = () => {
      const y = window.scrollY
      const delta = y - lastY.current
      lastY.current = y
      // Exponential smoothing so single-frame jitter doesn't whipsaw
      // anything watching this value.
      smoothed.current = smoothed.current * 0.85 + delta * 0.15

      const direction: -1 | 0 | 1 = smoothed.current > 0.05 ? 1 : smoothed.current < -0.05 ? -1 : 0
      const intensity = Math.min(1, Math.abs(smoothed.current) / 40)

      setState({ velocity: smoothed.current, direction, intensity })
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      raf.current = requestAnimationFrame(tick)
    }

    // Decay toward zero when scrolling stops, so intensity doesn't get
    // stuck at its last nonzero value forever.
    const decayInterval = window.setInterval(() => {
      if (Math.abs(smoothed.current) < 0.01) return
      smoothed.current *= 0.9
      const direction: -1 | 0 | 1 = smoothed.current > 0.05 ? 1 : smoothed.current < -0.05 ? -1 : 0
      const intensity = Math.min(1, Math.abs(smoothed.current) / 40)
      setState({ velocity: smoothed.current, direction, intensity })
    }, 100)

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearInterval(decayInterval)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  return state
}
