import * as THREE from 'three'
import { TimelineMilestone } from '@/lib/timelineData'

const RING_COLORS = [0xd4a843, 0x00bfa6, 0x6b3fa0]

/**
 * Builds one ring mesh (a torus) plus a small marker sprite-free "year"
 * indicator, for a given milestone at a given z-depth in the tunnel.
 * Pure Three.js construction, no React -- TimelineTunnel owns the scene
 * and calls this once per milestone when the scene is built.
 */
export function buildTimelineRing(milestone: TimelineMilestone, index: number, z: number): THREE.Group {
  const group = new THREE.Group()
  group.position.z = z

  const color = RING_COLORS[index % RING_COLORS.length]
  const geometry = new THREE.TorusGeometry(6, 0.08, 16, 48)
  const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })
  const ring = new THREE.Mesh(geometry, material)
  group.add(ring)

  // A few small accent points orbiting the ring, purely decorative.
  const dotCount = 12
  const dotGeometry = new THREE.SphereGeometry(0.05, 6, 6)
  const dotMaterial = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 })
  for (let i = 0; i < dotCount; i++) {
    const angle = (i / dotCount) * Math.PI * 2
    const dot = new THREE.Mesh(dotGeometry, dotMaterial)
    dot.position.set(Math.cos(angle) * 6, Math.sin(angle) * 6, 0)
    group.add(dot)
  }

  group.userData = { milestone, index }
  return group
}
