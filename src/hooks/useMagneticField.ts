'use client'

import { useEffect, useRef, useState } from 'react'

export interface FieldPoint {
  x: number
  y: number
  /** 0..1 strength falloff at this point's own radius, before distance falloff. */
  strength: number
}

/**
 * Tracks the pointer position and exposes a `register`/`unregister` pair so
 * that *any* element -- not just buttons -- can declare itself a magnetic
 * source. Particle systems and other components can read `fields` each
 * frame and apply an inverse-square-ish pull/push toward each active
 * source, without every section re-implementing its own mousemove
 * listener and distance math.
 */
export function useMagneticField() {
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null)
  const fieldsRef = useRef<Map<string, FieldPoint>>(new Map())

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPointer({ x: e.clientX, y: e.clientY })
    const onLeave = () => setPointer(null)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  const register = (id: string, point: FieldPoint) => {
    fieldsRef.current.set(id, point)
  }
  const unregister = (id: string) => {
    fieldsRef.current.delete(id)
  }

  return { pointer, fields: fieldsRef, register, unregister }
}
