'use client'

import { useEffect, useRef, useState } from 'react'
import { PhilosophyParticles } from '@/components/ui/PhilosophyParticles'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { useScrollVelocity } from '@/hooks/useScrollVelocity'
import { loadGardenState, saveGardenState, GardenState } from '@/lib/gardenState'

/**
 * "Abundance & Balance" Philosophy Garden -- a living metaphor, not a
 * generic particle field. Two particle ecosystems (gold = Abundance,
 * teal = Balance) that the visitor tends: scrolling through the section
 * "waters" it (faster scroll = more water = more growth), a prune button
 * simplifies it back down, and the equilibrium value plus accumulated
 * growth persist in localStorage so the garden remembers how it was
 * tended across visits. Reaching near-perfect equilibrium (45-55) with
 * meaningful growth unlocks a one-time "stems" reveal tied to Purple
 * Lamborghini -- the story payoff the brief asks for.
 */
export function PhilosophyGarden() {
  const [state, setState] = useState<GardenState>(() => loadGardenState())
  const [hydrated, setHydrated] = useState(false)
  const scrollVelocity = useScrollVelocity()
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useRef(false)

  useEffect(() => {
    setState(loadGardenState())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    saveGardenState(state)
  }, [state, hydrated])

  // Watering: while the section is in view, scroll velocity nudges
  // equilibrium toward 50 (balance) and adds growth. This is the
  // "tends via scroll" mechanic from the brief.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => { inView.current = entry.isIntersecting }, { threshold: 0.2 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView.current || scrollVelocity.intensity < 0.05) return
    setState((prev) => {
      const pull = (50 - prev.equilibrium) * 0.03 * scrollVelocity.intensity
      const nextEquilibrium = Math.max(0, Math.min(100, prev.equilibrium + pull + (Math.random() - 0.5) * 0.4))
      return {
        ...prev,
        equilibrium: nextEquilibrium,
        growth: Math.min(300, prev.growth + scrollVelocity.intensity * 1.5),
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollVelocity.velocity])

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
          <p className="text-ab-white/60 mb-10">
            Scroll through slowly and the garden grows -- gold for abundance, teal for balance.
            Find the point between them.
          </p>
        </ScrollReveal>

        <ScrollReveal y={20} delay={0.1}>
          <div className="flex flex-col items-center gap-6">
            <div className="w-full max-w-sm">
              <div className="flex justify-between text-[11px] font-mono uppercase tracking-wider text-ab-white/40 mb-2">
                <span className="text-ab-gold">Abundance</span>
                <span className="text-ab-teal">Balance</span>
              </div>
              <div className="relative h-2 rounded-full bg-ab-white/10 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-ab-gold to-ab-teal transition-all duration-700"
                  style={{ width: `${state.equilibrium}%` }}
                />
                <div
                  className="absolute inset-y-0 w-0.5 bg-white/80 transition-all duration-700"
                  style={{ left: `${state.equilibrium}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] font-mono text-ab-white/30">
                Growth {Math.round(state.growth)} · {atEquilibrium ? 'In balance' : 'Keep tending'}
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
                A golden seed has dropped -- unlock the stems
              </MagneticButton>
            )}

            {state.stemsUnlocked && (
              <p className="text-sm text-ab-teal/80 font-mono">
                Stems unlocked -- find them in the Stem Vault below.
              </p>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
