'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface PhilosophyParticlesProps {
  /** 0..100, 50 = equilibrium. Drives the gold/teal balance visually. */
  equilibrium: number
  growth: number
  className?: string
}

/**
 * Two interacting particle ecosystems: gold ("Abundance") and teal
 * ("Balance"). Each system's particle count and spread is driven by
 * `growth` and `equilibrium` -- water (scroll velocity) nudges both
 * systems to drift toward each other and grow; pruning simplifies them
 * back down. This is the actual Three.js scene; PhilosophyGarden.tsx
 * owns the interaction/story logic and just calls into this component.
 */
export function PhilosophyParticles({ equilibrium, growth, className }: PhilosophyParticlesProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({ equilibrium, growth })
  stateRef.current = { equilibrium, growth }

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    // Static fallback for reduced-motion visitors: no WebGL loop at all.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, host.clientWidth / host.clientHeight, 0.1, 100)
    camera.position.z = 18
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    host.appendChild(renderer.domElement)

    const MAX_COUNT = 900
    const makeSystem = (color: number, side: number) => {
      const positions = new Float32Array(MAX_COUNT * 3)
      const seeds = new Float32Array(MAX_COUNT)
      const baseY = new Float32Array(MAX_COUNT)
      const baseZ = new Float32Array(MAX_COUNT)
      for (let i = 0; i < MAX_COUNT; i++) {
        const radius = Math.random() * 6 + 1
        const angle = Math.random() * Math.PI * 2
        positions[i * 3] = Math.cos(angle) * radius + side * 6
        const y = (Math.random() - 0.5) * 10
        positions[i * 3 + 1] = y
        positions[i * 3 + 2] = Math.sin(angle) * radius
        seeds[i] = Math.random() * 1000
        baseY[i] = y
        baseZ[i] = Math.sin(angle) * radius
      }
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const material = new THREE.PointsMaterial({ color, size: 0.15, transparent: true, opacity: 0.8 })
      const points = new THREE.Points(geometry, material)
      scene.add(points)
      return { points, geometry, seeds, baseY, baseZ, baseSide: side }
    }

    const gold = makeSystem(0xd4a843, -1)
    const teal = makeSystem(0x00bfa6, 1)

    // One of several page-wide Three.js scenes -- see the matching
    // comment in TimelineTunnel.tsx. This one is especially worth
    // pausing off-screen: 1800 particles get per-particle buffer-attribute
    // get/set calls every frame, not just a cheap renderer.render().
    let isVisible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { rootMargin: '200px 0px' }
    )
    visibilityObserver.observe(host)

    let frame: number
    let t = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!isVisible) return
      t += 0.01
      const { equilibrium: eq, growth: g } = stateRef.current
      // eq: 0 = pure abundance (gold dominant, pulled apart), 100 = pure
      // balance (teal dominant); 50 = systems interleave in the middle.
      const pull = (eq - 50) / 50 // -1..1
      const visibleFraction = Math.min(1, 0.25 + g / 300)

      for (const system of [gold, teal]) {
        const posAttr = system.points.geometry.getAttribute('position') as THREE.BufferAttribute
        const visibleCount = Math.floor(MAX_COUNT * visibleFraction)
        for (let i = 0; i < MAX_COUNT; i++) {
          const seed = system.seeds[i]
          const active = i < visibleCount
          const targetSide = system.baseSide * (1 - Math.abs(pull) * 0.6) + pull * 0.4 * -system.baseSide
          const wobble = Math.sin(t + seed) * 0.4
          const x = posAttr.getX(i)
          posAttr.setX(i, THREE.MathUtils.lerp(x, targetSide * 6 + wobble, 0.01))
          // Restore from the stored base position when a particle becomes
          // active -- the old code lerped the already-parked y=1000 value,
          // so newly-grown particles stayed invisible forever.
          posAttr.setY(
            i,
            active ? system.baseY[i] + Math.sin(t * 1.4 + seed) * 0.25 : 1000
          )
          posAttr.setZ(i, system.baseZ[i])
        }
        posAttr.needsUpdate = true
        system.points.rotation.y += 0.0012
      }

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
      window.removeEventListener('resize', onResize)
      gold.geometry.dispose()
      teal.geometry.dispose()
      ;(gold.points.material as THREE.Material).dispose()
      ;(teal.points.material as THREE.Material).dispose()
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
    // Scene is created once; equilibrium/growth are read live via stateRef
    // each frame so changing them doesn't tear down and rebuild the scene.
  }, [])

  return <div ref={hostRef} className={className} aria-hidden="true" />
}
