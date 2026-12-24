'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { timelineMilestones } from '@/lib/timelineData'
import { buildTimelineRing } from '@/components/ui/TimelineRing'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const RING_SPACING = 14

/**
 * "20+ Years" Timeline Tunnel -- a 3D tunnel of rings (one per real
 * milestone from lib/timelineData.ts) that the camera flies through as
 * the visitor scrolls. A spatial memory palace rather than a flat card
 * timeline.
 *
 * Scroll mechanism: a plain CSS `position: sticky` inner viewport inside
 * a tall wrapper, with camera depth driven by the wrapper's scroll
 * progress (computed from getBoundingClientRect, not a GSAP
 * ScrollTrigger pin) -- this codebase specifically hit a scroll-pin
 * anti-pattern bug before (see the comment this replaces in About.tsx),
 * where a pinned container broke nested ScrollTriggers' viewport
 * tracking. Native `position: sticky` has no such interaction and
 * releases cleanly once the wrapper's extra height is exhausted, so nothing
 * elsewhere on the page can get stuck behind it.
 *
 * Reduced motion: renders a plain stacked list of milestones instead of
 * the 3D tunnel (same content, static).
 */
export function TimelineTunnel() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const host = hostRef.current
    const wrapper = wrapperRef.current
    if (!host || !wrapper) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.025)
    const camera = new THREE.PerspectiveCamera(65, host.clientWidth / host.clientHeight, 0.1, 200)
    camera.position.set(0, 0, 10)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    host.appendChild(renderer.domElement)

    const groups = timelineMilestones.map((m, i) => buildTimelineRing(m, i, -(i + 1) * RING_SPACING))
    groups.forEach((g) => scene.add(g))

    const totalDepth = (timelineMilestones.length + 1) * RING_SPACING

    let mouseX = 0
    let mouseY = 0
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    // This is one of five Three.js scenes on the page, each previously
    // rendering every frame forever regardless of scroll position -- all
    // five competed for the GPU/CPU at once even though at most one or
    // two are ever actually on-screen, a real source of lag/jank found
    // during a site-wide performance audit. The loop keeps scheduling
    // itself (so it resumes instantly, with no pop-in) but skips the
    // actual scene update + render while scrolled out of view.
    let isVisible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { rootMargin: '200px 0px' }
    )
    visibilityObserver.observe(host)

    // Scroll progress used to be recomputed in its own native 'scroll'
    // listener, which forces a synchronous layout read
    // (getBoundingClientRect) on every single scroll event -- on a fling
    // that can fire far more often than the display's frame rate, well
    // past what's useful since only one of those reads per frame can
    // ever actually be drawn. Folded into the existing per-frame loop
    // below instead, so there's exactly one layout read per rendered
    // frame (and none at all while scrolled off-screen, via the
    // visibility pause above) rather than one per raw scroll event.
    let lastActiveIndex = -1
    let frame: number
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!isVisible) return
      const rect = wrapper.getBoundingClientRect()
      const scrollable = wrapper.offsetHeight - window.innerHeight
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable)
      const progress = scrollable > 0 ? scrolled / scrollable : 0
      const idx = Math.min(timelineMilestones.length - 1, Math.floor(progress * timelineMilestones.length))
      if (idx !== lastActiveIndex) {
        lastActiveIndex = idx
        setActiveIndex(idx)
      }
      camera.position.z = 10 - progress * totalDepth
      camera.position.x += (mouseX * 1.2 - camera.position.x) * 0.04
      camera.position.y += (-mouseY * 0.8 - camera.position.y) * 0.04
      groups.forEach((g) => { g.rotation.z += 0.0015 })
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      camera.aspect = host.clientWidth / host.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      visibilityObserver.disconnect()
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      groups.forEach((g) => {
        g.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose()
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
            else obj.material.dispose()
          }
        })
      })
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <div className="py-20 space-y-10 max-w-2xl mx-auto">
        {timelineMilestones.map((m) => (
          <div key={m.year} className="border-l-2 border-ab-gold/40 pl-6">
            <span className="font-mono text-ab-gold text-xl">{m.year}</span>
            <h4 className="text-lg font-bold text-white mt-1">{m.title}</h4>
            <p className="text-ab-white/60 mt-1">{m.description}</p>
          </div>
        ))}
      </div>
    )
  }

  const active = timelineMilestones[activeIndex]

  return (
    <div ref={wrapperRef} style={{ height: `${(timelineMilestones.length + 1) * 60}vh` }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />
        {/* pb-28 (not pb-16) on mobile: the milestone text block is bottom-
            anchored here (items-end) since there's no room to center it
            vertically against the ring on a short viewport, but the
            independently bottom-6-positioned "Scroll to continue" hint
            below needs real clearance from it -- the longest milestone
            descriptions wrap to 3 lines on a 390px-wide screen, and at
            pb-16 that left only ~10px before the hint, crowding the two
            together. Found via a Playwright mobile-viewport audit. */}
        <div className="relative z-10 h-full flex items-end md:items-center justify-center px-6 pb-28 md:pb-0 pointer-events-none">
          <div className="max-w-lg text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-ab-gold/70 mb-3">
              {activeIndex + 1} / {timelineMilestones.length}
            </p>
            <span className="font-mono text-4xl md:text-5xl font-bold text-white block mb-3">{active.year}</span>
            <h4 className="text-xl md:text-2xl font-bold text-ab-gold mb-2">{active.title}</h4>
            <p className="text-ab-white/60">{active.description}</p>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 font-mono text-[10px] uppercase tracking-widest text-ab-white/30">
          Scroll to continue the journey
        </div>
      </div>
    </div>
  )
}
