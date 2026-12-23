'use client'

import { useEffect, useState } from 'react'

/**
 * Tracks `prefers-reduced-motion`. Starts `false` on both server and
 * client (matches media queries can't run on the server) and corrects
 * itself in an effect -- the same deterministic-first-paint pattern used
 * elsewhere in this codebase (see SectionIndicator). Every heavy/3D
 * section in this app gates its animation loop on this hook so that
 * reduced-motion users get an immediate, fully static fallback rather
 * than a brief flash of motion before it's disabled.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mql.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  return reduced
}
