'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { PhilosophyParticles } from '@/components/ui/PhilosophyParticles'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { loadGardenState, saveGardenState, GardenState } from '@/lib/gardenState'

const DEFAULT_GARDEN: GardenState = {
  equilibrium: 50,
  growth: 0,
  stemsUnlocked: false,
  lastVisit: null,
}

/**
 * "Abundance & Balance" Philosophy Garden -- a living metaphor, not a
 * generic particle field. Two particle ecosystems (gold = Abundance,
 * teal = Balance) that the visitor tends: scrolling through the section
 * "waters" it (each scroll tick adds growth), dragging/clicking the balance
 * bar sets equilibrium between the two, Prune simplifies it back down, and
 * the equilibrium + accumulated growth persist in localStorage. Reaching
 * near-perfect equilibrium (45-55) with meaningful growth unlocks a one-time
 * "stems" reveal tied to the Stem Vault below.
 */
export function PhilosophyGarden() {
  // Deterministic first render (matches SSR), then hydrate saved state in
  // an effect -- reading localStorage in the useState initializer rendered
  // different markup on the server vs. client for returning visitors.
  const [state, setState] = useState<GardenState>(DEFAULT_GARDEN)
  const [hydrated, setHydrated] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const draggingBar = useRef(false)
  const inView = useRef(false)

  useEffect(() => {
    setState(loadGardenState())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    saveGardenState(state)
  }, [state, hydrated])

  // Track whether the section is actually on screen.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { inView.current = entry.isIntersecting },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Watering: while the section is in view, any real scroll movement (even
  // slow scrolling) grows the garden and nudges equilibrium back toward 50.
  // Reads native scroll events (Lenis scrolls the window, so these fire for
  // wheel/touch/anchor jumps alike) and coalesces to one update per frame.
  useEffect(() => {
    let lastY = window.scrollY
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        const delta = Math.abs(y - lastY)
        lastY = y
        if (!inView.current || delta < 0.05) return
        const step = Math.min(8, 0.35 + delta * 0.12)
        setState((prev) => {
          const pull = (50 - prev.equilibrium) * 0.02
          const wobble = (Math.random() - 0.5) * 0.25
          return {
            ...prev,
            equilibrium: Math.max(0, Math.min(100, prev.equilibrium + pull + wobble)),
            growth: Math.min(300, prev.growth + step),
          }
        })
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const setEquilibrium = useCallback((value: number) => {
    setState((prev) => ({ ...prev, equilibrium: Math.max(0, Math.min(100, value)) }))
  }, [])

  const updateFromClientX = useCallback((clientX: number) => {
    const bar = barRef.current
    if (!bar) return
    const rect = bar.getBoundingClientRect()
    if (rect.width === 0) return
    setEquilibrium(((clientX - rect.left) / rect.width) * 100)
  }, [setEquilibrium])

  const handleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingBar.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }
  const handleBarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingBar.current) return
    updateFromClientX(e.clientX)
  }
  const handleBarPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingBar.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }
  const handleBarKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      setEquilibrium(state.equilibrium - 5)
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      setEquilibrium(state.equilibrium + 5)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setEquilibrium(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setEquilibrium(100)
    }
  }

  const handlePrune = () => {
    setState((prev) => ({ ...prev, growth: Math.max(0, prev.growth * 0.4) }))
  }

  const atEquilibrium = state.equilibrium >= 45 && state.equilibrium <= 55 && state.growth >= 80
  const canUnlock = atEquilibrium && !state.stemsUnlocked

  const handleUnlockStems = () => {
    setState((prev) => ({ ...prev, stemsUnlocked: true }))
  }

  return (
    <div ref={sectionRef} data-trail-theme="teal" className="relative py-24 md:py-32 overflow-hidden border-t border-ab-white/10">
      <PhilosophyParticles
        equilibrium={state.equilibrium}
        growth={state.growth}
        className="absolute inset-0 pointer-events-none opacity-70"
      />
      <div className="relative z-10 container mx-auto px-6 text-center max-w-2xl">
        <ScrollReveal y={30}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-ab-teal/70 mb-4">The Philosophy Garden</p>
          <h3 className="text-heading font-bold text-white mb-4">Abundance &amp; Balance</h3>
          <p className="text-ab-white/60 mb-2">
            Scroll through slowly and the garden grows, gold for abundance, teal for balance.
            Find the point between them.
          </p>
          <p className="text-xs text-ab-white/35 font-mono mb-10">
            Scroll to water the garden · Drag the bar to set balance
          </p>
        </ScrollReveal>

        <ScrollReveal y={20} delay={0.1}>
          <div className="flex flex-col items-center gap-6">
            <div className="w-full max-w-sm">
              <div className="flex justify-between text-[11px] font-mono uppercase tracking-wider text-ab-white/40 mb-2">
                <span className="text-ab-gold">Abundance</span>
                <span className="text-ab-teal">Balance</span>
              </div>
              <div
                ref={barRef}
                role="slider"
                tabIndex={0}
                aria-label="Garden balance between abundance and balance"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(state.equilibrium)}
                onPointerDown={handleBarPointerDown}
                onPointerMove={handleBarPointerMove}
                onPointerUp={handleBarPointerUp}
                onPointerCancel={handleBarPointerUp}
                onKeyDown={handleBarKeyDown}
                className="relative h-6 flex items-center cursor-pointer touch-none focus:outline-none group"
              >
                <div className="relative h-2 w-full rounded-full bg-ab-white/10 overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-ab-gold to-ab-teal transition-all duration-300"
                    style={{ width: `${state.equilibrium}%` }}
                  />
                </div>
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-lg ring-2 ring-ab-teal/40 transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-ab-black"
                  style={{ left: `calc(${state.equilibrium}% - 0.5rem)` }}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-[11px] font-mono text-ab-white/40 tabular-nums">
                Balance {Math.round(state.equilibrium)} / 100 · Growth {Math.round(state.growth)} · {atEquilibrium ? 'In balance' : 'Keep tending'}
              </p>
            </div>

            <button
              type="button"
              onClick={handlePrune}
              className="text-xs font-mono uppercase tracking-wider text-ab-white/40 hover:text-ab-white/70 border border-ab-white/10 hover:border-ab-white/30 rounded-full px-5 py-2 transition-colors"
            >
              Prune
            </button>

            {canUnlock && (
              <MagneticButton variant="teal" onClick={handleUnlockStems}>
                A golden seed has dropped, unlock the stems
              </MagneticButton>
            )}

            {state.stemsUnlocked && (
              <p className="text-sm text-ab-teal/80 font-mono">
                Stems unlocked, find them in the Stem Vault under Beats.
              </p>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
