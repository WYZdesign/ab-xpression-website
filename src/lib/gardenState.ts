'use client'

const STORAGE_KEY = 'ab-xpression:philosophy-garden:v1'

export interface GardenState {
  /** 0..100. 50 = perfect equilibrium between Abundance (gold) and Balance (teal). */
  equilibrium: number
  /** Total scroll-watered "growth points" accumulated, purely cosmetic density. */
  growth: number
  /** Whether the hidden stems unlock has already been triggered once. */
  stemsUnlocked: boolean
  lastVisit: string | null
}

const DEFAULT_STATE: GardenState = {
  equilibrium: 50,
  growth: 0,
  stemsUnlocked: false,
  lastVisit: null,
}

/**
 * The garden "remembers how you tended it" -- persisted client-side only.
 * Wrapped in try/catch per the house rule for artifact/page localStorage
 * use: private browsing, storage quotas, and disabled-storage browser
 * settings can all throw, and this is a light cosmetic convenience, not
 * anything load-bearing.
 */
export function loadGardenState(): GardenState {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_STATE, ...parsed }
  } catch {
    return DEFAULT_STATE
  }
}

export function saveGardenState(state: GardenState) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastVisit: new Date().toISOString() }))
  } catch {
    // Best-effort; garden just won't persist this session.
  }
}
