import * as THREE from 'three'
import { LyricLine } from '@/lib/lyricParser'

/**
 * Builds one "lyric topology" segment: a ring of vertices displaced by
 * the line's rhyme density, colored by its valence (warm = positive,
 * cool = pensive), sized by syllable count. A sequence of these stacked
 * along the z-axis is the shape of the song, not a generic frequency
 * bar visualizer -- the geometry IS the lyrics, per the brief.
 */
export function buildLyricSegment(line: LyricLine, index: number, z: number): THREE.Group {
  const group = new THREE.Group()
  group.position.z = z

  const radius = 2 + line.syllables * 0.15
  const geometry = new THREE.IcosahedronGeometry(radius, 2)
  const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i)
    const vy = posAttr.getY(i)
    const vz = posAttr.getZ(i)
    const len = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1
    const displacement = 1 + (Math.sin(i * line.rhymeDensity * 10) * 0.5 + 0.5) * line.rhymeDensity * 0.6
    posAttr.setXYZ(i, (vx / len) * radius * displacement, (vy / len) * radius * displacement, (vz / len) * radius * displacement)
  }
  posAttr.needsUpdate = true
  geometry.computeVertexNormals()

  // valence -1..1 -> cool teal through warm gold.
  const hue = THREE.MathUtils.lerp(0.5, 0.11, (line.valence + 1) / 2)
  const color = new THREE.Color().setHSL(hue, 0.65, 0.55)
  const material = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.5 })
  const mesh = new THREE.Mesh(geometry, material)
  group.add(mesh)

  group.userData = { line, index }
  return group
}
