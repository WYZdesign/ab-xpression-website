'use client'

import { useRef, useState } from 'react'

interface LockMechanismProps {
  onUnlock: () => void
  unlocked: boolean
  accentColor?: string
}

/**
 * A circular "pick the lock" dial: drag around it to spin the tumblers.
 * Tracks cumulative angle traveled (not just current angle) so a real
 * ~2 full rotations are required -- a quick click can't skip it, but it
 * never requires pixel-perfect precision either. Three tumbler rings
 * animate independently as progress increases, then a final "click"
 * triggers onUnlock. Fully keyboard-operable too: Enter/Space on the
 * focused dial nudges it by a fixed increment, so this isn't a
 * mouse-only interaction.
 */
export function LockMechanism({ onUnlock, unlocked, accentColor = '#D4A843' }: LockMechanismProps) {
  const [progress, setProgress] = useState(0) // 0..1
  const dragging = useRef(false)
  const lastAngle = useRef<number | null>(null)
  const cumulative = useRef(0)
  const dialRef = useRef<HTMLDivElement>(null)

  const REQUIRED_DEGREES = 720

  const angleFromEvent = (clientX: number, clientY: number) => {
    const dial = dialRef.current
    if (!dial) return 0
    const rect = dial.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI
  }

  const addDelta = (angle: number) => {
    if (lastAngle.current !== null) {
      let delta = angle - lastAngle.current
      if (delta > 180) delta -= 360
      if (delta < -180) delta += 360
      cumulative.current += Math.abs(delta)
      const next = Math.min(1, cumulative.current / REQUIRED_DEGREES)
      setProgress(next)
      if (next >= 1 && !unlocked) onUnlock()
    }
    lastAngle.current = angle
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    if (unlocked) return
    dragging.current = true
    lastAngle.current = angleFromEvent(e.clientX, e.clientY)
      ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || unlocked) return
    addDelta(angleFromEvent(e.clientX, e.clientY))
  }
  const handlePointerUp = () => {
    dragging.current = false
    lastAngle.current = null
  }
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (unlocked) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      cumulative.current += 90
      const next = Math.min(1, cumulative.current / REQUIRED_DEGREES)
      setProgress(next)
      if (next >= 1) onUnlock()
    }
  }

  return (
    <div
      ref={dialRef}
      role="slider"
      tabIndex={0}
      aria-label="Pick the lock: drag in a circle, or press Enter repeatedly"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative w-28 h-28 rounded-full cursor-grab active:cursor-grabbing select-none touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ab-black"
      style={{ ['--accent' as string]: accentColor }}
    >
      {[0, 1, 2].map((ring) => {
        const ringProgress = Math.max(0, Math.min(1, progress * 3 - ring))
        return (
          <svg key={ring} viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" style={{ transform: `scale(${1 - ring * 0.18})` }}>
            <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
            <circle
              cx="50" cy="50" r="44" fill="none"
              stroke={unlocked ? '#00BFA6' : accentColor}
              strokeWidth="3"
              strokeDasharray={`${ringProgress * 276} 276`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              style={{ transition: 'stroke-dasharray 0.1s linear' }}
            />
          </svg>
        )
      })}
      <div className="absolute inset-0 flex items-center justify-center">
        {unlocked ? (
          <svg className="w-8 h-8 text-ab-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ) : (
          <svg className="w-7 h-7 text-ab-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        )}
      </div>
    </div>
  )
}
