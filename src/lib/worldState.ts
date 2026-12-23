'use client'

const STORAGE_KEY = 'ab-xpression:brand-world:v1'

export interface WorldPosition {
  x: number
  z: number
  block: 'studio' | 'shop' | 'alley'
}

const DEFAULT_POSITION: WorldPosition = { x: 0, z: 0, block: 'studio' }

/** The visitor's position in the XpressLyfe Brand World persists across
 * visits -- resume where you left off, per the brief. Same try/catch
 * convention as gardenState: best-effort, never load-bearing. */
export function loadWorldPosition(): WorldPosition {
  if (typeof window === 'undefined') return DEFAULT_POSITION
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_POSITION
    return { ...DEFAULT_POSITION, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_POSITION
  }
}

export function saveWorldPosition(position: WorldPosition) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(position))
  } catch {
    // Best-effort.
  }
}
