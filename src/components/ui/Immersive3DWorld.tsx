'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { VERIFIED_LINKS } from '@/lib/site'
import { scrollToId } from '@/lib/scrollTo'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface Hotspot {
  id: string
  position: THREE.Vector3
  title: string
  description: string
  type: 'track' | 'video' | 'merch' | 'beat' | 'social' | 'booking'
  actionLabel: string
  action: () => void
  color: string
  pulse: boolean
}

interface Immersive3DWorldProps {
  hotspots?: Hotspot[]
  onHotspotClick?: (hotspot: Hotspot) => void
  className?: string
}

const scrollTo = (id: string) => scrollToId(id)

const defaultHotspots: Hotspot[] = [
  {
    id: 'purple-lamborghini',
    position: new THREE.Vector3(-8.5, 2.6, -3),
    title: 'Purple Lamborghini',
    description: 'Single · 2025 · Listen on all platforms',
    type: 'track',
    actionLabel: 'Listen now',
    action: () => window.open(VERIFIED_LINKS.distrokidPurple, '_blank', 'noopener,noreferrer'),
    color: '#D4A843',
    pulse: true,
  },
  {
    id: 'special-occasion',
    position: new THREE.Vector3(7.5, 1.2, -4),
    title: 'Special Occasion ft. DisgoFeva',
    description: 'Single · 2024 · Smooth melodic collab',
    type: 'track',
    actionLabel: 'Watch video',
    action: () => window.open(VERIFIED_LINKS.youtubeSpecialOccasion, '_blank', 'noopener,noreferrer'),
    color: '#00BFA6',
    pulse: true,
  },
  {
    id: 'beat-store',
    position: new THREE.Vector3(-6.5, -2.2, 5),
    title: 'Beat Store',
    description: 'Lease or buy exclusive beats',
    type: 'beat',
    actionLabel: 'Browse beats',
    action: () => scrollTo('beats'),
    color: '#6B3FA0',
    pulse: false,
  },
  {
    id: 'merch-drop',
    position: new THREE.Vector3(8, -2, 4),
    title: 'XpressLyfe Merch',
    description: 'Official apparel and drops',
    type: 'merch',
    actionLabel: 'Shop merch',
    action: () => scrollTo('merch'),
    color: '#D4A843',
    pulse: true,
  },
  {
    id: 'youtube-channel',
    position: new THREE.Vector3(0.5, 5, 4.5),
    title: 'YouTube',
    description: 'Music videos and behind the scenes',
    type: 'video',
    actionLabel: 'Open channel',
    action: () => window.open(VERIFIED_LINKS.youtube, '_blank', 'noopener,noreferrer'),
    color: '#EF4444',
    pulse: false,
  },
  {
    id: 'book-ab',
    position: new THREE.Vector3(0, -3.8, -6),
    title: 'Book AB Xpression',
    description: 'Features, production, mixing, speaking',
    type: 'booking',
    actionLabel: 'Book now',
    action: () => scrollTo('contact'),
    color: '#F59E0B',
    pulse: true,
  },
]

const INITIAL_ORBIT = { theta: 0.35, phi: 1.35, radius: 24 }
const MIN_RADIUS = 14
const MAX_RADIUS = 40
const MIN_PHI = 0.45
const MAX_PHI = Math.PI - 0.45

export function Immersive3DWorld({
  hotspots = defaultHotspots,
  onHotspotClick,
  className,
}: Immersive3DWorldProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasHostRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)
  const reducedMotion = useReducedMotion()

  // Orbit controls live in a ref so the render loop can read/write them
  // without triggering React re-renders every frame.
  const orbitRef = useRef({ ...INITIAL_ORBIT })
  const targetOrbitRef = useRef({ ...INITIAL_ORBIT })
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const zoomBy = useCallback((factor: number) => {
    targetOrbitRef.current.radius = Math.max(
      MIN_RADIUS,
      Math.min(MAX_RADIUS, targetOrbitRef.current.radius * factor)
    )
  }, [])
  const resetView = useCallback(() => {
    targetOrbitRef.current = { ...INITIAL_ORBIT }
  }, [])

  const runHotspot = (index: number) => {
    const hotspot = hotspots[index]
    if (!hotspot) return
    onHotspotClick?.(hotspot)
    hotspot.action()
  }

  useEffect(() => {
    if (reducedMotion) return
    const wrapper = wrapperRef.current
    const host = canvasHostRef.current
    if (!wrapper || !host) return

    const width = () => Math.max(1, host.clientWidth)
    const height = () => Math.max(1, host.clientHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, width() / height(), 0.1, 200)
    cameraRef.current = camera

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      // No WebGL: labels + detail card still work as a plain interactive grid.
      setIsLoaded(true)
      return
    }
    renderer.setSize(width(), height())
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.className = 'block h-full w-full'
    renderer.domElement.style.touchAction = 'none'
    host.appendChild(renderer.domElement)

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.7))
    const keyLight = new THREE.DirectionalLight(0xD4A843, 2)
    keyLight.position.set(10, 15, 10)
    scene.add(keyLight)
    const fillLight = new THREE.DirectionalLight(0x00BFA6, 1.2)
    fillLight.position.set(-10, 5, -10)
    scene.add(fillLight)
    const rimLight = new THREE.DirectionalLight(0x6B3FA0, 1)
    rimLight.position.set(0, -10, 10)
    scene.add(rimLight)

    // Calm grid floor for depth
    const grid = new THREE.GridHelper(44, 22, 0x2a2a2a, 0x1a1a1a)
    grid.position.y = -5.5
    scene.add(grid)

    // Floating geometric structures around the hub
    const structures: THREE.Mesh[] = []
    const palette = [0xD4A843, 0x00BFA6, 0x6B3FA0, 0xF59E0B]
    const geometryFactories = [
      () => new THREE.BoxGeometry(1.3, 1.3, 1.3),
      () => new THREE.OctahedronGeometry(0.9),
      () => new THREE.TetrahedronGeometry(0.95),
      () => new THREE.IcosahedronGeometry(0.8),
    ]
    const structureCount = 10
    for (let i = 0; i < structureCount; i++) {
      const geometry = geometryFactories[i % geometryFactories.length]()
      const material = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        metalness: 0.45,
        roughness: 0.3,
        transparent: true,
        opacity: 0.75,
      })
      const mesh = new THREE.Mesh(geometry, material)
      const angle = (i / structureCount) * Math.PI * 2
      const radius = 14 + (i % 3) * 2.5
      mesh.position.set(Math.cos(angle) * radius, ((i % 5) - 2) * 0.9, Math.sin(angle) * radius)
      mesh.rotation.set(i * 0.7, i * 1.1, i * 0.3)
      mesh.userData = {
        rotationSpeed: {
          x: ((i % 3) - 1) * 0.0022,
          y: ((i % 5) - 2) * 0.0018,
          z: ((i % 4) - 2) * 0.0014,
        },
        floatOffset: i * 1.3,
        originalY: mesh.position.y,
      }
      structures.push(mesh)
      scene.add(mesh)
    }

    // Ambient particles
    const particleCount = 260
    const particlePositions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)
    const colors = palette.map((c) => new THREE.Color(c))
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const radius = 10 + Math.random() * 16
      const theta = Math.random() * Math.PI * 2
      const y = (Math.random() - 0.5) * 14
      particlePositions[i3] = Math.cos(theta) * radius
      particlePositions[i3 + 1] = y
      particlePositions[i3 + 2] = Math.sin(theta) * radius
      const c = colors[Math.floor(Math.random() * colors.length)]
      particleColors[i3] = c.r
      particleColors[i3 + 1] = c.g
      particleColors[i3 + 2] = c.b
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3))
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // Hotspot markers
    const hotspotGroups: THREE.Group[] = []
    hotspots.forEach((hotspot) => {
      const group = new THREE.Group()
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.75, 1.05, 32),
        new THREE.MeshBasicMaterial({
          color: hotspot.color,
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      )
      group.add(ring)
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 24, 24),
        new THREE.MeshStandardMaterial({
          color: hotspot.color,
          emissive: new THREE.Color(hotspot.color),
          emissiveIntensity: 0.65,
          metalness: 0.4,
          roughness: 0.2,
        })
      )
      group.add(core)
      group.position.copy(hotspot.position)
      hotspotGroups.push(group)
      scene.add(group)
    })

    // Orbit camera
    const updateCamera = (theta: number, phi: number, radius: number) => {
      camera.position.set(
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta)
      )
      camera.lookAt(0, 0, 0)
    }

    // Visibility pause
    let isVisible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { rootMargin: '200px 0px' }
    )
    visibilityObserver.observe(wrapper)

    // Wheel zoom -- only prevent page scroll when the zoom actually changes;
    // once at a limit, wheel events pass through so the page can scroll on.
    const onWheel = (event: WheelEvent) => {
      const direction = Math.sign(event.deltaY)
      if (direction === 0) return
      const next = Math.max(
        MIN_RADIUS,
        Math.min(MAX_RADIUS, targetOrbitRef.current.radius + direction * 2.2)
      )
      if (next !== targetOrbitRef.current.radius) {
        event.preventDefault()
        targetOrbitRef.current.radius = next
      }
    }
    wrapper.addEventListener('wheel', onWheel, { passive: false })

    // Pointer drag to rotate
    let pointerId: number | null = null
    let lastX = 0
    let lastY = 0
    const onPointerDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement | null)?.closest('button, a')) return
      pointerId = event.pointerId
      lastX = event.clientX
      lastY = event.clientY
      setDragging(true)
      wrapper.setPointerCapture(pointerId)
    }
    const onPointerMove = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return
      const dx = event.clientX - lastX
      const dy = event.clientY - lastY
      lastX = event.clientX
      lastY = event.clientY
      targetOrbitRef.current.theta -= dx * 0.006
      targetOrbitRef.current.phi = Math.max(
        MIN_PHI,
        Math.min(MAX_PHI, targetOrbitRef.current.phi - dy * 0.005)
      )
    }
    const endDrag = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return
      pointerId = null
      setDragging(false)
      if (wrapper.hasPointerCapture(event.pointerId)) wrapper.releasePointerCapture(event.pointerId)
    }
    wrapper.addEventListener('pointerdown', onPointerDown)
    wrapper.addEventListener('pointermove', onPointerMove)
    wrapper.addEventListener('pointerup', endDrag)
    wrapper.addEventListener('pointercancel', endDrag)

    const resize = () => {
      const w = width()
      const h = height()
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    const projected = new THREE.Vector3()
    const clock = new THREE.Clock()
    let frame: number
    let firstFrame = true

    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!isVisible) return
      const elapsed = clock.getElapsedTime()

      // Ease orbit toward target
      const orbit = orbitRef.current
      const target = targetOrbitRef.current
      orbit.theta += (target.theta - orbit.theta) * 0.1
      orbit.phi += (target.phi - orbit.phi) * 0.1
      orbit.radius += (target.radius - orbit.radius) * 0.1
      if (pointerId === null && activeIndex === null) {
        // Slow turntable only when the user isn't interacting/reading a card
        target.theta += 0.0012
        orbit.theta += 0.0012
      }
      updateCamera(orbit.theta, orbit.phi, orbit.radius)

      structures.forEach((mesh) => {
        const data = mesh.userData as {
          rotationSpeed: { x: number; y: number; z: number }
          floatOffset: number
          originalY: number
        }
        mesh.rotation.x += data.rotationSpeed.x
        mesh.rotation.y += data.rotationSpeed.y
        mesh.rotation.z += data.rotationSpeed.z
        mesh.position.y = data.originalY + Math.sin(elapsed + data.floatOffset) * 0.25
      })

      hotspotGroups.forEach((group, index) => {
        const hotspot = hotspots[index]
        const core = group.children[1] as THREE.Mesh
        const ring = group.children[0] as THREE.Mesh
        core.position.y = Math.sin(elapsed * 1.4 + index) * 0.25
        core.rotation.y += 0.008
        if (hotspot.pulse) {
          const scale = 1 + Math.sin(elapsed * 2.6 + index) * 0.14
          ring.scale.setScalar(scale)
          const ringMaterial = ring.material as THREE.MeshBasicMaterial
          ringMaterial.opacity = 0.35 + Math.sin(elapsed * 2.6 + index) * 0.18
        }
      })

      particles.rotation.y += 0.0004
      renderer.render(scene, camera)

      // Project hotspot labels into screen space
      const w = width()
      const h = height()
      hotspotGroups.forEach((group, index) => {
        const label = labelRefs.current[index]
        if (!label) return
        projected.copy(group.position)
        projected.y += Math.sin(elapsed * 1.4 + index) * 0.25
        projected.project(camera)
        const onScreen = projected.z < 1 && projected.z > -1
        const x = (projected.x * 0.5 + 0.5) * w
        const y = (-projected.y * 0.5 + 0.5) * h
        label.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
        label.style.opacity = onScreen ? '1' : '0'
        label.style.pointerEvents = onScreen ? 'auto' : 'none'
      })

      if (firstFrame) {
        firstFrame = false
        setIsLoaded(true)
      }
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      visibilityObserver.disconnect()
      resizeObserver.disconnect()
      wrapper.removeEventListener('wheel', onWheel)
      wrapper.removeEventListener('pointerdown', onPointerDown)
      wrapper.removeEventListener('pointermove', onPointerMove)
      wrapper.removeEventListener('pointerup', endDrag)
      wrapper.removeEventListener('pointercancel', endDrag)

      particleGeometry.dispose()
      particleMaterial.dispose()
      grid.geometry.dispose()
      ;(grid.material as THREE.Material).dispose()
      structures.forEach((mesh) => {
        mesh.geometry.dispose()
        ;(mesh.material as THREE.Material).dispose()
      })
      hotspotGroups.forEach((group) => {
        group.children.forEach((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose()
            ;(child.material as THREE.Material).dispose()
          }
        })
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
    // hotspots is stable (module-level default); activeIndex intentionally read
    // live via a closure only for the auto-rotate check -- restarting the
    // entire scene on selection would be wasteful.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, onHotspotClick])

  const activeHotspot = activeIndex !== null ? hotspots[activeIndex] : null

  // Reduced-motion / no-WebGL fallback: same hotspots as a clean action grid.
  if (reducedMotion) {
    return (
      <div className={`grid h-full w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 overflow-y-auto p-4 ${className ?? ''}`}>
        {hotspots.map((hotspot, index) => (
          <div key={hotspot.id} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-left">
            <div>
              <span className="block h-2 w-2 rounded-full mb-2" style={{ backgroundColor: hotspot.color }} aria-hidden="true" />
              <p className="font-semibold text-white text-sm">{hotspot.title}</p>
              <p className="text-xs text-ab-white/50 mt-1">{hotspot.description}</p>
            </div>
            <button
              type="button"
              onClick={() => runHotspot(index)}
              className="mt-3 self-start text-xs font-medium text-ab-gold hover:text-ab-gold-light"
            >
              {hotspot.actionLabel} &rarr;
            </button>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={wrapperRef}
      className={`relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,_#15121f_0%,_#050505_75%)] select-none touch-pan-y ${dragging ? 'cursor-grabbing' : 'cursor-grab'} ${className ?? ''}`}
      role="application"
      aria-label="Interactive 3D hub. Drag to rotate, scroll to zoom, or use the hotspot buttons."
    >
      <div ref={canvasHostRef} className="absolute inset-0" aria-hidden="true" />

      {/* Projected hotspot labels (DOM buttons for keyboard + screen readers) */}
      {hotspots.map((hotspot, index) => (
        <button
          key={hotspot.id}
          ref={(el) => { labelRefs.current[index] = el }}
          type="button"
          onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          className={`absolute left-0 top-0 z-10 flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ab-gold ${
            activeIndex === index
              ? 'border-ab-gold/70 bg-ab-gold/20 text-white'
              : 'border-white/15 bg-black/60 text-white/85 hover:border-ab-gold/50 hover:text-white'
          }`}
          aria-pressed={activeIndex === index}
          aria-label={`${hotspot.title}: ${hotspot.description}`}
        >
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: hotspot.color }} aria-hidden="true" />
          <span className="whitespace-nowrap">{hotspot.title}</span>
        </button>
      ))}

      {/* Detail card for the selected hotspot */}
      {activeHotspot && (
        <div className="absolute left-4 top-4 z-20 w-[min(19rem,calc(100%-2rem))] rounded-2xl border border-ab-gold/30 bg-black/80 p-4 text-left backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-ab-white/50 hover:bg-white/10 hover:text-white"
            aria-label="Close hotspot details"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <p className="pr-6 font-semibold text-white">{activeHotspot.title}</p>
          <p className="mt-1 text-xs text-ab-white/60">{activeHotspot.description}</p>
          <button
            type="button"
            onClick={() => runHotspot(activeIndex as number)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ab-gold px-4 py-2 text-xs font-semibold text-ab-black hover:bg-ab-gold-light transition-colors"
          >
            {activeHotspot.actionLabel}
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      )}

      {/* Camera controls */}
      <div className="absolute right-3 top-3 z-20 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => zoomBy(0.82)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 backdrop-blur hover:border-ab-gold/50 hover:text-ab-gold"
          aria-label="Zoom in"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => zoomBy(1.22)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 backdrop-blur hover:border-ab-gold/50 hover:text-ab-gold"
          aria-label="Zoom out"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
          </svg>
        </button>
        <button
          type="button"
          onClick={resetView}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 backdrop-blur hover:border-ab-gold/50 hover:text-ab-gold"
          aria-label="Reset 3D view"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v6h6M20 20v-6h-6M5.6 18.4A9 9 0 0019.4 9M18.4 5.6A9 9 0 004.6 15" />
          </svg>
        </button>
      </div>

      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-xs font-mono uppercase tracking-widest text-ab-white/40">
          Loading 3D hub...
        </div>
      )}

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex justify-center">
        <p className="rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-center text-xs text-ab-white/60 backdrop-blur">
          Drag to rotate · Scroll to zoom · Click a hotspot to explore
        </p>
      </div>
    </div>
  )
}
