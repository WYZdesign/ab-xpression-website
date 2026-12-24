'use client'

import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { CountUp } from '@/components/ui/CountUp'

interface Hotspot {
  id: string
  position: THREE.Vector3
  title: string
  description: string
  type: 'track' | 'video' | 'merch' | 'beat' | 'social' | 'easter-egg'
  action: () => void
  icon: React.ReactNode
  color: string
  pulse: boolean
}

interface Immersive3DWorldProps {
  hotspots?: Hotspot[]
  onHotspotClick?: (hotspot: Hotspot) => void
  className?: string
}

const defaultHotspots: Hotspot[] = [
  {
    id: 'purple-lamborghini',
    position: new THREE.Vector3(-8, 2, -5),
    title: 'Purple Lamborghini',
    description: '2.4M+ streams • The viral hit that started it all',
    type: 'track',
    action: () => window.open('https://distrokid.com/hyperfollow/kiiingabundance/purple-lamborgini', '_blank'),
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>,
    color: '#D4A843',
    pulse: true
  },
  {
    id: 'special-occasion',
    position: new THREE.Vector3(6, 1, -7),
    title: 'Special Occasion ft. DisgoFeva',
    description: '890K+ streams • Smooth collab',
    type: 'track',
    action: () => window.open('https://youtube.com/watch?v=Mo6AilFKsqU', '_blank'),
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>,
    color: '#00BFA6',
    pulse: true
  },
  {
    id: 'beat-store',
    position: new THREE.Vector3(-5, -1, 8),
    title: 'Beat Store - 200+ Beats',
    description: 'Lease from $25 • Exclusive from $150',
    type: 'beat',
    action: () => { const el = document.getElementById('beats'); el?.scrollIntoView({ behavior: 'smooth' }) },
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 15H6.5c-.83 0-1.5-.67-1.5-1.5v-4c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v4c0 .83-.67 1.5-1.5 1.5z"/></svg>,
    color: '#6B3FA0',
    pulse: false
  },
  {
    id: 'merch-drop',
    position: new THREE.Vector3(7, -2, -3),
    title: 'XpressLyfe Merch Drop',
    description: 'Heavyweight hoodies, vintage tees, limited runs',
    type: 'merch',
    action: () => window.open('https://xpresslyfebrand.com', '_blank'),
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a2 2 0 00-2-2H8a2 2 0 00-2 2v4m0 0H8m8 0v4m0-4l-4 4m4-4l4-4"/></svg>,
    color: '#D4A843',
    pulse: true
  },
  {
    id: 'youtube-channel',
    position: new THREE.Vector3(-3, 3, 6),
    title: 'YouTube - New Videos Weekly',
    description: 'Music videos, behind-the-scenes, motivation',
    type: 'video',
    action: () => window.open('https://youtube.com/@abxpressland', '_blank'),
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.592 0 12 0 12s0 4.408.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.408 24 12 24 12s0-4.408-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
    color: '#EF4444',
    pulse: false
  },
  {
    id: 'easter-egg-1',
    position: new THREE.Vector3(0, -5, -12),
    title: '??? Hidden Content',
    description: 'Find all 3 easter eggs for exclusive access',
    type: 'easter-egg',
    action: () => alert('Easter egg found! 1 of 3. Keep exploring...'),
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>,
    color: '#F59E0B',
    pulse: true
  },
]

export function Immersive3DWorld({ 
  hotspots = defaultHotspots, 
  onHotspotClick,
  className 
}: Immersive3DWorldProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null)
  const [foundEasterEggs, setFoundEasterEggs] = useState<Set<string>>(new Set())
  // Starts false on both server and client so the first client render matches
  // the server-rendered HTML exactly; the real value is applied a tick later,
  // after hydration, via the effect below. Reading window.matchMedia directly
  // in the render body (the previous approach) made this component's output
  // depend on the browser's a11y settings during the very render React uses
  // to validate hydration, which is what was crashing the whole section in
  // production (React error #418) for anyone with reduced-motion enabled.
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mql.matches)
    const onChange = () => setPrefersReducedMotion(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200)
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance',
    })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    camera.position.set(0, 0, 25)

    // Lighting - Zedysh style dramatic lighting
    const ambientLight = new THREE.AmbientLight(0x1a1a1a, 0.5)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xD4A843, 1.5)
    keyLight.position.set(10, 15, 10)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 2048
    keyLight.shadow.mapSize.height = 2048
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0x00BFA6, 0.8)
    fillLight.position.set(-10, 5, -10)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0x6B3FA0, 0.6)
    rimLight.position.set(0, -10, 10)
    scene.add(rimLight)

    // Point lights for hotspot glow
    const pointLights: THREE.PointLight[] = []

    // Ground plane with reflective material
    const groundGeometry = new THREE.PlaneGeometry(100, 100)
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x0A0A0A,
      metalness: 0.3,
      roughness: 0.7,
      transparent: true,
      opacity: 0.8,
    })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -6
    ground.receiveShadow = true
    scene.add(ground)

    // Floating geometric structures - Zedysh style abstract architecture
    const structures: THREE.Mesh[] = []
    const structureCount = 12
    
    for (let i = 0; i < structureCount; i++) {
      const geometries = [
        new THREE.BoxGeometry(2, 4, 2),
        new THREE.OctahedronGeometry(1.5),
        new THREE.CylinderGeometry(0.8, 1.2, 3, 6),
        new THREE.TetrahedronGeometry(1.5),
        new THREE.IcosahedronGeometry(1.2),
      ]
      
      const geometry = geometries[Math.floor(Math.random() * geometries.length)]
      const material = new THREE.MeshStandardMaterial({
        color: [0xD4A843, 0x00BFA6, 0x6B3FA0, 0xF59E0B][Math.floor(Math.random() * 4)],
        metalness: 0.7,
        roughness: 0.2,
        transparent: true,
        opacity: 0.9,
      })
      
      const mesh = new THREE.Mesh(geometry, material)
      const angle = (i / structureCount) * Math.PI * 2
      const radius = 12 + Math.random() * 8
      mesh.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 8,
        Math.sin(angle) * radius
      )
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      )
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.userData = {
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.005,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.003,
        },
        floatOffset: Math.random() * Math.PI * 2,
        originalY: mesh.position.y,
      }
      
      structures.push(mesh)
      scene.add(mesh)
    }

    // Floating particles - Zedysh style ambient atmosphere
    const particleCount = 800
    const particleGeometry = new THREE.BufferGeometry()
    const particlePositions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)
    const particleSizes = new Float32Array(particleCount)
    const particleVelocities = new Float32Array(particleCount * 3)
    const particlePhases = new Float32Array(particleCount)

    const colors = [
      new THREE.Color(0xD4A843),
      new THREE.Color(0x00BFA6),
      new THREE.Color(0x6B3FA0),
      new THREE.Color(0xF59E0B),
    ]

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const radius = 15 + Math.random() * 25
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      particlePositions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      particlePositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      particlePositions[i3 + 2] = radius * Math.cos(phi)
      
      const color = colors[Math.floor(Math.random() * colors.length)]
      particleColors[i3] = color.r
      particleColors[i3 + 1] = color.g
      particleColors[i3 + 2] = color.b
      
      particleSizes[i] = 0.5 + Math.random() * 2
      particleVelocities[i3] = (Math.random() - 0.5) * 0.01
      particleVelocities[i3 + 1] = (Math.random() - 0.5) * 0.01
      particleVelocities[i3 + 2] = (Math.random() - 0.5) * 0.01
      particlePhases[i] = Math.random() * Math.PI * 2
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3))
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1))
    particleGeometry.setAttribute('velocity', new THREE.BufferAttribute(particleVelocities, 3))
    particleGeometry.setAttribute('phase', new THREE.BufferAttribute(particlePhases, 1))

    const particleMaterial = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // Hotspot meshes with interactive markers
    const hotspotMeshes: THREE.Group[] = []
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    hotspots.forEach((hotspot) => {
      const group = new THREE.Group()
      
      // Outer pulse ring
      const ringGeometry = new THREE.RingGeometry(0.8, 1.2, 32)
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: hotspot.color,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
      const ring = new THREE.Mesh(ringGeometry, ringMaterial)
      ring.rotation.x = -Math.PI / 2
      group.add(ring)

      // Core sphere
      const coreGeometry = new THREE.SphereGeometry(0.5, 32, 32)
      const coreMaterial = new THREE.MeshStandardMaterial({
        color: hotspot.color,
        metalness: 0.8,
        roughness: 0.1,
        emissive: new THREE.Color(hotspot.color),
        emissiveIntensity: 0.5,
      })
      const core = new THREE.Mesh(coreGeometry, coreMaterial)
      core.castShadow = true
      group.add(core)

      // Point light at hotspot
      const pointLight = new THREE.PointLight(hotspot.color, 1, 5)
      pointLight.position.copy(hotspot.position)
      scene.add(pointLight)
      pointLights.push(pointLight)

      group.position.copy(hotspot.position)
      group.userData = { hotspot }
      
      hotspotMeshes.push(group)
      scene.add(group)
    })

    // Mouse interaction
    const handleMouseMove = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    }

    const handleClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(hotspotMeshes, true)

      if (intersects.length > 0) {
        let group = intersects[0].object
        while (group.parent && !group.userData.hotspot) {
          group = group.parent
        }
        if (group.userData.hotspot) {
          const hotspot = group.userData.hotspot
          if (hotspot.type === 'easter-egg') {
            setFoundEasterEggs(prev => new Set([...prev, hotspot.id]))
          }
          hotspot.action()
          onHotspotClick?.(hotspot)
        }
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('click', handleClick)

    // One of six page-wide Three.js scenes -- see the matching comment
    // in TimelineTunnel.tsx. Paused while scrolled off-screen so it isn't
    // competing for the GPU with whichever scene is actually visible.
    let isVisible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { rootMargin: '200px 0px' }
    )
    visibilityObserver.observe(container)

    // Animation loop
    const clock = new THREE.Clock()
    let animationId: number

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      if (!isVisible) return
      const elapsed = clock.getElapsedTime()
      const delta = clock.getDelta()

      // Rotate structures
      structures.forEach((mesh) => {
        const userData = mesh.userData as { rotationSpeed: { x: number; y: number; z: number }; floatOffset: number; originalY: number }
        mesh.rotation.x += userData.rotationSpeed.x
        mesh.rotation.y += userData.rotationSpeed.y
        mesh.rotation.z += userData.rotationSpeed.z
        mesh.position.y = userData.originalY + Math.sin(elapsed + userData.floatOffset) * 0.3
      })

      // Animate particles
      const positions = particles.geometry.attributes.position.array as Float32Array
      const velocities = particles.geometry.attributes.velocity.array as Float32Array
      const phases = particles.geometry.attributes.phase.array as Float32Array
      const count = positions.length / 3

      for (let i = 0; i < count; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3]
        positions[i3 + 1] += velocities[i3 + 1]
        positions[i3 + 2] += velocities[i3 + 2]
        
        // Gentle floating
        positions[i3 + 1] += Math.sin(elapsed * 0.5 + phases[i]) * 0.005
        
        // Boundary check
        const radius = Math.sqrt(
          positions[i3] ** 2 + 
          positions[i3 + 1] ** 2 + 
          positions[i3 + 2] ** 2
        )
        
        if (radius > 40) {
          const scale = 35 / radius
          positions[i3] *= scale
          positions[i3 + 1] *= scale
          positions[i3 + 2] *= scale
        }
      }
      
      particles.geometry.attributes.position.needsUpdate = true
      particles.rotation.y += 0.0001

      // Animate hotspots
      hotspotMeshes.forEach((group, index) => {
        const hotspot = hotspots[index]
        const core = group.children[1] as THREE.Mesh
        const ring = group.children[0] as THREE.Mesh
        
        // Core floating and rotation
        core.position.y = Math.sin(elapsed * 1.5 + index) * 0.3
        core.rotation.y += 0.01
        
        // Pulse ring
        if (hotspot.pulse) {
          const scale = 1 + Math.sin(elapsed * 3) * 0.15
          ring.scale.setScalar(scale)
          // ring is always built with a single MeshBasicMaterial (see hotspot
          // creation above), never an array, so this cast is safe -- it's
          // only needed because Mesh#material's type is Material | Material[].
          ;(ring.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(elapsed * 3) * 0.15
        }
        
        // Point light pulse
        const pointLight = pointLights[index]
        if (pointLight) {
          pointLight.intensity = 1 + Math.sin(elapsed * 2 + index) * 0.3
        }
      })

      // Camera subtle movement
      camera.position.x += (Math.sin(elapsed * 0.1) * 0.5 - camera.position.x) * 0.01
      camera.position.y += (Math.cos(elapsed * 0.07) * 0.3 - camera.position.y) * 0.01
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animate()
    setIsLoaded(true)

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
      visibilityObserver.disconnect()

      // Cleanup
      particles.geometry.dispose()
      particleMaterial.dispose()
      groundGeometry.dispose()
      groundMaterial.dispose()
      structures.forEach(mesh => {
        mesh.geometry.dispose()
        ;(mesh.material as THREE.Material).dispose()
      })
      hotspotMeshes.forEach(group => {
        group.children.forEach(child => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose()
            ;(child.material as THREE.Material).dispose()
          }
        })
      })
      pointLights.forEach(light => scene.remove(light))
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [onHotspotClick, prefersReducedMotion])

  if (prefersReducedMotion) {
    return (
      <div 
        ref={containerRef} 
        className={className}
        style={{ 
          width: '100%', 
          height: '100%',
          background: 'radial-gradient(ellipse at center, #0A0A0A 0%, #000000 70%)',
        }}
        aria-hidden="true"
      />
    )
  }

  return (
    <div 
      ref={containerRef} 
      className={className}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  )
}