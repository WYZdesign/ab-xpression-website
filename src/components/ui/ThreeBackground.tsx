'use client'

import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function markHeroReady() {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.heroReady = 'true'
  window.dispatchEvent(new Event('wyz:hero-ready'))
}

interface ThreeBackgroundProps {
  className?: string
  variant?: 'particles' | 'wave' | 'geometry' | 'audio'
  color1?: string
  color2?: string
  color3?: string
}

export function ThreeBackground({
  className,
  variant = 'particles',
  color1 = '#D4A843',
  color2 = '#00BFA6',
  color3 = '#6B3FA0',
}: ThreeBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      markHeroReady()
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      markHeroReady()
      return
    }

    const container = containerRef.current
    if (!container) return

    const viewWidth = () => Math.max(1, container.clientWidth || window.innerWidth)
    const viewHeight = () => Math.max(1, container.clientHeight || window.innerHeight)

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, viewWidth() / viewHeight(), 0.1, 1000)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      markHeroReady()
      return
    }

    renderer.setSize(viewWidth(), viewHeight())
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    camera.position.z = 50

    // Color palette
    const colors = [
      new THREE.Color(color1),
      new THREE.Color(color2),
      new THREE.Color(color3),
    ]

    let particles: THREE.Points | null = null
    let waveMesh: THREE.Mesh | null = null
    let geometryGroup: THREE.Group | null = null
    let animationId: number

    // Variant: Particles
    if (variant === 'particles') {
      const particleCount = window.innerWidth < 768 ? 450 : 1100
      const geometry = new THREE.BufferGeometry()
      const positions = new Float32Array(particleCount * 3)
      const colorArray = new Float32Array(particleCount * 3)
      const sizes = new Float32Array(particleCount)
      const velocities = new Float32Array(particleCount * 3)

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3
        const radius = 15 + Math.random() * 35
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        
        positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i3 + 2] = radius * Math.cos(phi)
        
        const color = colors[Math.floor(Math.random() * colors.length)]
        colorArray[i3] = color.r
        colorArray[i3 + 1] = color.g
        colorArray[i3 + 2] = color.b
        
        sizes[i] = 0.5 + Math.random() * 2
        velocities[i3] = (Math.random() - 0.5) * 0.02
        velocities[i3 + 1] = (Math.random() - 0.5) * 0.02
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.02
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3))
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
      geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3))

      const material = new THREE.PointsMaterial({
        size: 1.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })

      particles = new THREE.Points(geometry, material)
      scene.add(particles)
    }

    // Variant: Wave
    if (variant === 'wave') {
      const geometry = new THREE.PlaneGeometry(100, 100, 100, 100)
      const material = new THREE.MeshBasicMaterial({
        color: color1,
        wireframe: true,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
      })
      waveMesh = new THREE.Mesh(geometry, material)
      waveMesh.rotation.x = -Math.PI / 2
      scene.add(waveMesh)
    }

    // Variant: Geometry
    if (variant === 'geometry') {
      geometryGroup = new THREE.Group()
      const shapeCount = window.innerWidth < 768 ? 15 : 30
      
      for (let i = 0; i < shapeCount; i++) {
        const geometries = [
          new THREE.BoxGeometry(2, 2, 2),
          new THREE.OctahedronGeometry(1.5),
          new THREE.TetrahedronGeometry(1.5),
          new THREE.IcosahedronGeometry(1.5),
        ]
        
        const geometry = geometries[Math.floor(Math.random() * geometries.length)]
        const material = new THREE.MeshBasicMaterial({
          color: colors[Math.floor(Math.random() * colors.length)],
          wireframe: true,
          transparent: true,
          opacity: 0.4,
          blending: THREE.AdditiveBlending,
        })
        
        const mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(
          (Math.random() - 0.5) * 80,
          (Math.random() - 0.5) * 80,
          (Math.random() - 0.5) * 80
        )
        mesh.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        )
        mesh.userData = {
          rotationSpeed: {
            x: (Math.random() - 0.5) * 0.01,
            y: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01,
          },
          floatOffset: Math.random() * Math.PI * 2,
        }
        
        geometryGroup!.add(mesh)
      }
      scene.add(geometryGroup)
    }

    // Mouse interaction
    const mouse = new THREE.Vector2()
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
      targetX = mouse.x * 0.1
      targetY = mouse.y * 0.1
    }

    window.addEventListener('mousemove', handleMouseMove)

    // One of five page-wide Three.js scenes -- see the matching comment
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
    let mouseX = 0
    let mouseY = 0

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      if (!isVisible) return
      const elapsed = clock.getElapsedTime()

      // Smooth mouse follow
      mouseX += (targetX - mouseX) * 0.05
      mouseY += (targetY - mouseY) * 0.05

      if (particles) {
        const positions = particles.geometry.attributes.position.array as Float32Array
        const velocities = particles.geometry.attributes.velocity.array as Float32Array
        const count = positions.length / 3

        for (let i = 0; i < count; i++) {
          const i3 = i * 3
          
          // Apply velocity
          positions[i3] += velocities[i3]
          positions[i3 + 1] += velocities[i3 + 1]
          positions[i3 + 2] += velocities[i3 + 2]
          
          // Mouse influence
          const distX = positions[i3] - mouseX * 20
          const distY = positions[i3 + 1] - mouseY * 20
          const dist = Math.sqrt(distX * distX + distY * distY)
          
          if (dist < 30) {
            const force = (30 - dist) / 30 * 0.1
            positions[i3] += (distX / dist) * force
            positions[i3 + 1] += (distY / dist) * force
          }
          
          // Boundary check
          const radius = Math.sqrt(
            positions[i3] ** 2 + 
            positions[i3 + 1] ** 2 + 
            positions[i3 + 2] ** 2
          )
          
          if (radius > 60) {
            const scale = 55 / radius
            positions[i3] *= scale
            positions[i3 + 1] *= scale
            positions[i3 + 2] *= scale
          }
        }
        
        particles.geometry.attributes.position.needsUpdate = true
        particles.rotation.y += 0.0002
        particles.rotation.x += 0.0001
      }

      if (waveMesh) {
        const positions = waveMesh.geometry.attributes.position.array as Float32Array
        const count = positions.length / 3
        
        for (let i = 0; i < count; i++) {
          const x = positions[i * 3]
          const z = positions[i * 3 + 2]
          positions[i * 3 + 1] = Math.sin(x * 0.2 + elapsed) * Math.cos(z * 0.2 + elapsed) * 2
        }
        
        waveMesh.geometry.attributes.position.needsUpdate = true
        waveMesh.rotation.z += 0.0003
      }

      if (geometryGroup) {
        geometryGroup.children.forEach((mesh) => {
          const userData = mesh.userData as { rotationSpeed: { x: number; y: number; z: number }; floatOffset: number }
          mesh.rotation.x += userData.rotationSpeed.x
          mesh.rotation.y += userData.rotationSpeed.y
          mesh.rotation.z += userData.rotationSpeed.z
          
          mesh.position.y += Math.sin(elapsed + userData.floatOffset) * 0.01
        })
        geometryGroup.rotation.y += 0.0001
      }

      // Camera subtle movement
      camera.position.x += (mouseX - camera.position.x) * 0.02
      camera.position.y += (-mouseY - camera.position.y) * 0.02
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animate()
    // Signal the loading screen that the hero's first frame has rendered.
    markHeroReady()

    // Handle resize (observe the actual hero container, not just window)
    const handleResize = () => {
      const w = viewWidth()
      const h = viewHeight()
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    }

    window.addEventListener('resize', handleResize)
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      resizeObserver.disconnect()
      cancelAnimationFrame(animationId)
      visibilityObserver.disconnect()

      // Cleanup Three.js resources
      if (particles) {
        particles.geometry.dispose()
        ;(particles.material as THREE.Material).dispose()
      }
      if (waveMesh) {
        waveMesh.geometry.dispose()
        ;(waveMesh.material as THREE.Material).dispose()
      }
      if (geometryGroup) {
        geometryGroup.children.forEach((child) => {
          const mesh = child as THREE.Mesh
          mesh.geometry.dispose()
          ;(mesh.material as THREE.Material).dispose()
        })
      }
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [variant, color1, color2, color3, prefersReducedMotion])

  if (prefersReducedMotion) {
    return (
      <div 
        ref={containerRef} 
        className={className}
        style={{ 
          width: '100%', 
          height: '100%',
          background: `radial-gradient(ellipse at center, ${color1}22 0%, transparent 70%)`,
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