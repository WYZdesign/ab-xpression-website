'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { vaultChambers, StemFile } from '@/lib/vaultState'
import { LockMechanism } from '@/components/ui/LockMechanism'
import { StemCapsule } from '@/components/ui/StemCapsule'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { loadGardenState } from '@/lib/gardenState'

/**
 * "Stem Vault" -- a 3D-backed interactive archive over the real Beat
 * Packs catalog (see Beats.tsx; pack names match). Each pack is a locked
 * chamber: pick the lock via LockMechanism, and the chamber opens to
 * reveal its stems as floating StemCapsule pills. Spin all 6 real
 * chambers open and a 7th hidden "Unreleased Collab" chamber appears --
 * the brief's easter egg.
 *
 * The backdrop is a lightweight Three.js particle field (same imperative
 * setup/cleanup pattern as ThreeBackground.tsx) rather than full 3D mesh
 * chambers -- six independently-animated locked 3D doors would cost far
 * more frame budget than this ambience-plus-DOM approach for the same
 * visual payoff, which matters given the <16.67ms desktop / <33ms mobile
 * budgets in the brief. The interactive surface (locks, capsules) stays
 * DOM/CSS so it's natively keyboard- and screen-reader-accessible.
 *
 * Stem file labels are placeholder content (see lib/vaultState.ts) --
 * approved by Torree as demo filler until real stems are ready per pack.
 */
export function StemVault() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasHostRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set())
  const [openChamber, setOpenChamber] = useState<string | null>(null)
  const [previewStem, setPreviewStem] = useState<StemFile | null>(null)
  const previewDialogRef = useRef<HTMLDivElement>(null)
  const closePreview = useCallback(() => setPreviewStem(null), [])
  useFocusTrap(previewDialogRef, previewStem !== null, closePreview)
  const [spinAllCount, setSpinAllCount] = useState(0)
  const [gardenUnlockedStems, setGardenUnlockedStems] = useState(false)

  useEffect(() => {
    setGardenUnlockedStems(loadGardenState().stemsUnlocked)
  }, [])

  // The hidden 7th chamber opens two ways: the "Spin All" easter egg
  // below, or tending the Philosophy Garden to equilibrium -- tying the
  // two new sections together into one story rather than two unrelated
  // gimmicks.
  const visibleChambers = vaultChambers.filter((c) => !c.isHidden || unlocked.size >= 6 || gardenUnlockedStems)

  const handleUnlock = (id: string) => {
    setUnlocked((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
    setOpenChamber(id)
  }

  const handleSpinAll = () => {
    // Easter egg trigger: spin all 6 real chambers open quickly (click
    // the "Spin All" control 3 times within the window) to reveal the
    // hidden 7th chamber instantly without picking each lock by hand.
    setSpinAllCount((c) => c + 1)
  }

  useEffect(() => {
    if (spinAllCount >= 3) {
      setUnlocked(new Set(vaultChambers.filter((c) => !c.isHidden).map((c) => c.id)))
    }
  }, [spinAllCount])

  useEffect(() => {
    if (reducedMotion) return
    const host = canvasHostRef.current
    if (!host) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, host.clientWidth / host.clientHeight, 0.1, 100)
    camera.position.z = 20
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    host.appendChild(renderer.domElement)

    const count = 240
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({ color: 0xd4a843, size: 0.1, transparent: true, opacity: 0.5 })
    const points = new THREE.Points(geometry, material)
    scene.add(points)

    // One of five page-wide Three.js scenes -- see the matching comment
    // in TimelineTunnel.tsx. Paused while scrolled off-screen so it isn't
    // competing for the GPU with whichever scene is actually visible.
    let isVisible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { rootMargin: '200px 0px' }
    )
    visibilityObserver.observe(host)

    let frame: number
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!isVisible) return
      points.rotation.y += 0.0007
      points.rotation.x += 0.0002
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      if (!host) return
      camera.aspect = host.clientWidth / host.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      visibilityObserver.disconnect()
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
  }, [reducedMotion])

  return (
    <div ref={containerRef} data-trail-theme="gold" className="relative py-24 border-t border-ab-white/10 overflow-hidden">
      <div ref={canvasHostRef} aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-60" />
      <div className="relative z-10 container mx-auto px-6">
        <ScrollReveal y={30}>
          <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
            <div>
              <h3 className="text-heading font-bold text-white">Stem Vault</h3>
              <p className="text-ab-white/50 text-sm mt-1">Pick the lock on a pack to see what&apos;s inside.</p>
            </div>
            <button
              type="button"
              onClick={handleSpinAll}
              className="font-mono text-xs uppercase tracking-wider text-ab-white/40 hover:text-ab-gold transition-colors border border-ab-white/10 hover:border-ab-gold/40 rounded-full px-4 py-2"
            >
              Spin All
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleChambers.map((chamber) => {
            const isUnlocked = unlocked.has(chamber.id)
            const isOpen = openChamber === chamber.id && isUnlocked
            return (
              <ScrollReveal key={chamber.id} y={20}>
                <div
                  className={`relative rounded-3xl border p-6 flex flex-col items-center text-center transition-colors ${
                    chamber.isHidden
                      ? 'border-ab-purple/40 bg-ab-purple/5'
                      : isUnlocked
                        ? 'border-ab-teal/40 bg-ab-teal/5'
                        : 'border-ab-white/10 bg-ab-white/[0.02]'
                  }`}
                >
                  <h4 className="font-bold text-white text-sm mb-1">{chamber.packName}</h4>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-ab-white/30 mb-5">
                    {chamber.isHidden ? 'Hidden Chamber' : isUnlocked ? 'Unlocked' : 'Locked'}
                  </p>
                  <LockMechanism
                    unlocked={isUnlocked}
                    onUnlock={() => handleUnlock(chamber.id)}
                    accentColor={chamber.isHidden ? '#6B3FA0' : '#D4A843'}
                  />
                  {isOpen && (
                    <div className="mt-6 flex flex-wrap justify-center gap-2 animate-fade-in">
                      {chamber.files.map((stem, i) => (
                        <StemCapsule key={stem.label} stem={stem} index={i} onSelect={setPreviewStem} />
                      ))}
                    </div>
                  )}
                  {isUnlocked && !isOpen && (
                    <button
                      type="button"
                      onClick={() => setOpenChamber(chamber.id)}
                      className="mt-6 text-xs text-ab-teal hover:text-ab-teal-light"
                    >
                      Show stems
                    </button>
                  )}
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        {previewStem && (
          <div
            ref={previewDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewStem.label} stem preview`}
            tabIndex={-1}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-6 focus:outline-none"
            onClick={closePreview}
          >
            <div className="glass-gold rounded-3xl p-8 max-w-sm w-full text-center" onClick={(e) => e.stopPropagation()}>
              <p className="font-mono text-xs uppercase tracking-wider text-ab-gold mb-2">Stem Preview</p>
              <h4 className="text-xl font-bold text-white mb-4">{previewStem.label}</h4>
              <p className="text-ab-white/50 text-sm mb-6">
                Preview audio isn&apos;t wired up yet -- this stem is placeholder content until real stem files are ready.
              </p>
              <button
                type="button"
                onClick={closePreview}
                aria-label="Close stem preview"
                className="text-ab-white/60 hover:text-white text-sm"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
