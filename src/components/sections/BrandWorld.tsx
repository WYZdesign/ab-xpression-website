'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { createWorldController } from '@/components/ui/WorldController'
import { ShopRack } from '@/components/ui/ShopRack'
import { GraffitiWall } from '@/components/ui/GraffitiWall'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { loadWorldPosition, saveWorldPosition } from '@/lib/worldState'
import { scrollToId } from '@/lib/scrollTo'

type Block = 'studio' | 'shop' | 'alley'

const BLOCK_POSITIONS: Record<Block, { x: number; z: number }> = {
  studio: { x: -12, z: 0 },
  shop: { x: 0, z: 0 },
  alley: { x: 12, z: 0 },
}
const GROUND_SIZE = 36
const PROXIMITY = 6

function nearestBlock(x: number, z: number): { block: Block; distance: number } {
  let best: Block = 'studio'
  let bestDist = Infinity
  for (const [block, pos] of Object.entries(BLOCK_POSITIONS) as [Block, { x: number; z: number }][]) {
    const d = Math.hypot(x - pos.x, z - pos.z)
    if (d < bestDist) { bestDist = d; best = block }
  }
  return { block: best, distance: bestDist }
}

/**
 * "XpressLyfe" Brand World -- a small click-to-move 3D street (Studio /
 * Shop / Alley) rather than a product grid. Walking near a block surfaces
 * that block's panel (beat preview note for Studio, ShopRack for Shop,
 * GraffitiWall for Alley). Position persists via localStorage so a
 * returning visitor resumes near where they left off, per the brief.
 *
 * See WorldController.tsx for why this is click-to-move rather than a
 * literal first-person WASD rig.
 */
export function BrandWorld() {
  const hostRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [nearby, setNearby] = useState<Block | null>(null)

  useEffect(() => {
    if (reducedMotion) return
    const host = hostRef.current
    if (!host) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0a0a0a)
    scene.fog = new THREE.Fog(0x0a0a0a, 20, 45)

    const camera = new THREE.PerspectiveCamera(55, host.clientWidth / host.clientHeight, 0.1, 100)
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    host.appendChild(renderer.domElement)

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(GROUND_SIZE, GROUND_SIZE),
      new THREE.MeshBasicMaterial({ color: 0x151515 })
    )
    ground.rotation.x = -Math.PI / 2
    scene.add(ground)

    const grid = new THREE.GridHelper(GROUND_SIZE, 18, 0x333333, 0x222222)
    scene.add(grid)

    const blockColors: Record<Block, number> = { studio: 0x6b3fa0, shop: 0xd4a843, alley: 0x00bfa6 }
    const blockMeshes: THREE.Mesh[] = []
    for (const [block, pos] of Object.entries(BLOCK_POSITIONS) as [Block, { x: number; z: number }][]) {
      const geometry = new THREE.BoxGeometry(5, 4, 5)
      const material = new THREE.MeshBasicMaterial({ color: blockColors[block], transparent: true, opacity: 0.18, wireframe: false })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(pos.x, 2, pos.z)
      scene.add(mesh)
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: blockColors[block] }))
      edges.position.copy(mesh.position)
      scene.add(edges)
      blockMeshes.push(mesh)
    }

    const saved = loadWorldPosition()
    const controller = createWorldController({
      scene,
      camera,
      renderer,
      groundSize: GROUND_SIZE,
      onPositionChange: (x, z) => {
        const { block, distance } = nearestBlock(x, z)
        setNearby(distance < PROXIMITY ? block : null)
      },
    })
    controller.moveTo(saved.x, saved.z)
    controller.player.position.set(saved.x, 0.5, saved.z)

    // One of five page-wide Three.js scenes -- see the matching comment
    // in TimelineTunnel.tsx. Paused while scrolled off-screen so it isn't
    // competing for the GPU with whichever scene is actually visible;
    // the player's target position is click/keyboard-driven rather than
    // polled, so pausing the lerp mid-ease and resuming later is safe.
    let isVisible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { rootMargin: '200px 0px' }
    )
    visibilityObserver.observe(host)

    let frame: number
    let lastSave = 0
    const animate = (now: number) => {
      frame = requestAnimationFrame(animate)
      if (!isVisible) return
      controller.update()
      if (now - lastSave > 1000) {
        lastSave = now
        const { block } = nearestBlock(controller.player.position.x, controller.player.position.z)
        saveWorldPosition({ x: controller.player.position.x, z: controller.player.position.z, block })
      }
      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(animate)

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
      controller.dispose()
      ground.geometry.dispose()
      ;(ground.material as THREE.Material).dispose()
      grid.geometry.dispose()
      ;(grid.material as THREE.Material).dispose()
      blockMeshes.forEach((m) => {
        m.geometry.dispose()
        ;(m.material as THREE.Material).dispose()
      })
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
  }, [reducedMotion])

  return (
    <div data-trail-theme="purple" className="relative py-24 border-t border-ab-white/10">
      <ScrollReveal y={30} className="container mx-auto px-6 text-center mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ab-purple/70 mb-4">XpressLyfe World</p>
        <h3 className="text-heading font-bold text-white mb-3">Walk the Block</h3>
        <p className="text-ab-white/50 max-w-lg mx-auto">
          Click or tap anywhere on the street to walk there. Click the street, then use arrow keys or WASD. Studio, Shop, and the Alley are all a few steps apart.
        </p>
      </ScrollReveal>

      {reducedMotion ? (
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
          <div className="glass-gold rounded-3xl p-6 text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-ab-purple mb-2">Studio</p>
            <p className="text-ab-white/60 text-sm">Beat previews live in the Beats section below.</p>
          </div>
          <ShopRack />
          <GraffitiWall />
        </div>
      ) : (
        <div className="relative h-[70vh] w-full">
          <div ref={hostRef} className="absolute inset-0" />
          <div className="absolute inset-x-0 bottom-6 flex justify-center px-6 pointer-events-none">
            {nearby === 'studio' && (
              <div className="glass-gold rounded-3xl p-6 max-w-xs text-center pointer-events-auto">
                <p className="font-mono text-xs uppercase tracking-wider text-ab-purple mb-2">The Studio</p>
                <p className="text-ab-white/60 text-sm mb-3">Beat previews and the full catalog live in the Beats section.</p>
                <button
                  type="button"
                  onClick={() => scrollToId('beats')}
                  className="text-xs text-ab-gold hover:text-ab-gold-light"
                >
                  Go to Beats &rarr;
                </button>
              </div>
            )}
            {nearby === 'shop' && <ShopRack />}
            {nearby === 'alley' && <GraffitiWall />}
          </div>
        </div>
      )}
    </div>
  )
}
