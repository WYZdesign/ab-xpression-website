'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { PLACEHOLDER_LYRICS, LyricLine } from '@/lib/lyricParser'
import { buildLyricSegment } from '@/components/ui/LyricWaveform'
import { MorphingText } from '@/components/ui/MorphingText'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const SEGMENT_SPACING = 6

// Wrapper height is driven by the *longest* track's line count, fixed
// across both tracks, rather than whichever track is currently selected.
// It used to be `(lines.length + 1) * 55vh`, which meant switching from
// Purple Lamborghini (6 lines) to Special Occasion (4 lines) shrank the
// section by ~2 screens' worth of height out from under the visitor's
// current scroll position -- a jarring page jump caught in the backend
// audit (offsetHeight 3866 -> 2884px on toggle). Using a shared max keeps
// the section's height, and the visitor's place on the page, stable when
// switching tracks. Reveal progress below is a 0..1 fraction of the
// wrapper's scroll range either way, so the shorter track still reveals
// all of its lines by the end of the section -- just a bit more gently
// spread across the same scroll distance -- rather than racing ahead.
const MAX_LINES = Math.max(...Object.values(PLACEHOLDER_LYRICS).map((l) => l.length))

/**
 * "Lyric Visualizer" -- a lyric topology, not a generic frequency-bar
 * audio visualizer. Each bar of a song becomes a displaced-icosahedron
 * segment (see LyricWaveform.tsx): rhyme density drives vertex
 * displacement, valence drives color temperature, syllable count drives
 * size. The geometry "writes itself" as you scroll through the section,
 * one segment revealing at a time; hovering a segment's matching text
 * row highlights it karaoke-style.
 *
 * Real-time audio sync to actual playback (per the original brief) isn't
 * wired up: the two verified tracks only have third-party streaming
 * links (DistroKid/Spotify pages), not a raw audio file this site can
 * decode with the Web Audio API -- the same constraint that was already
 * hit and fixed in Music.tsx earlier (that file used to call .play() on
 * a DistroKid *page* URL as if it were an audio file). If real audio
 * files become available, useAudioReactive.ts already exists to wire
 * live playback into this scene's displacement/color in place of the
 * scroll-driven reveal.
 *
 * Lyrics are PLACEHOLDER content (lib/lyricParser.ts) -- approved by
 * Torree as demo filler until the real lyric sheets are supplied.
 */
export function LyricVisualizer() {
  const [track, setTrack] = useState<'purple-lamborghini' | 'special-occasion'>('purple-lamborghini')
  const wrapperRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [activeLine, setActiveLine] = useState(0)
  const lines = PLACEHOLDER_LYRICS[track]

  useEffect(() => {
    if (reducedMotion) return
    const host = hostRef.current
    const wrapper = wrapperRef.current
    if (!host || !wrapper) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, host.clientWidth / host.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 8)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    host.appendChild(renderer.domElement)

    let groups = lines.map((line: LyricLine, i: number) => buildLyricSegment(line, i, -(i + 1) * SEGMENT_SPACING))
    groups.forEach((g) => { g.scale.setScalar(0); scene.add(g) })

    // One of five page-wide Three.js scenes -- see the matching comment
    // in TimelineTunnel.tsx. Paused while scrolled off-screen so it isn't
    // competing for the GPU with whichever scene is actually visible.
    let isVisible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { rootMargin: '200px 0px' }
    )
    visibilityObserver.observe(host)

    // Scroll progress used to be recomputed in its own native 'scroll'
    // listener, which forces a synchronous layout read
    // (getBoundingClientRect) on every single scroll event -- see the
    // matching comment in TimelineTunnel.tsx. Folded into the per-frame
    // loop below instead, so there's exactly one layout read per
    // rendered frame rather than one per raw scroll event.
    let lastActiveLine = -1
    let frame: number
    const clock = new THREE.Clock()
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!isVisible) return
      const rect = wrapper.getBoundingClientRect()
      const scrollable = wrapper.offsetHeight - window.innerHeight
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable)
      const progress = scrollable > 0 ? scrolled / scrollable : 0
      const idx = Math.min(lines.length - 1, Math.floor(progress * lines.length))
      if (idx !== lastActiveLine) {
        lastActiveLine = idx
        setActiveLine(idx)
      }
      const elapsed = clock.getElapsedTime()
      const revealedCount = progress * groups.length
      groups.forEach((g, i) => {
        const localReveal = Math.max(0, Math.min(1, revealedCount - i))
        const targetScale = localReveal
        g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, 0.08))
        g.rotation.y = elapsed * 0.15 + i
        g.rotation.x = Math.sin(elapsed * 0.2 + i) * 0.1
      })
      camera.position.z = 8 - progress * (groups.length + 1) * SEGMENT_SPACING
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
      groups.forEach((g) => {
        g.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose()
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
            else obj.material.dispose()
          }
        })
      })
      groups = []
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
  }, [lines, reducedMotion])

  return (
    <div data-trail-theme="purple" className="relative py-24 border-t border-ab-white/10">
      <div className="container mx-auto px-6 mb-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ab-purple/70 mb-4">Lyric Topology</p>
        <MorphingText
          words={['PURPLE LAMBORGHINI', 'SPECIAL OCCASION']}
          className="mx-auto"
          color="#8B5FC4"
          fontSize={48}
        />
        <div className="flex justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => setTrack('purple-lamborghini')}
            className={`text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full border transition-colors ${
              track === 'purple-lamborghini' ? 'border-ab-gold text-ab-gold' : 'border-ab-white/10 text-ab-white/40 hover:text-ab-white/70'
            }`}
          >
            Purple Lamborghini
          </button>
          <button
            type="button"
            onClick={() => setTrack('special-occasion')}
            className={`text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full border transition-colors ${
              track === 'special-occasion' ? 'border-ab-teal text-ab-teal' : 'border-ab-white/10 text-ab-white/40 hover:text-ab-white/70'
            }`}
          >
            Special Occasion
          </button>
        </div>
        <p className="text-[11px] text-ab-white/25 mt-3 font-mono">Lyrics shown are placeholder demo content</p>
      </div>

      {reducedMotion ? (
        <div className="container mx-auto px-6 max-w-xl space-y-3">
          {lines.map((line: LyricLine, i: number) => (
            <p key={i} className={i === activeLine ? 'text-ab-gold' : 'text-ab-white/50'}>{line.text}</p>
          ))}
        </div>
      ) : (
        <div ref={wrapperRef} style={{ height: `${(MAX_LINES + 1) * 55}vh` }} className="relative">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />
            <div className="relative z-10 h-full flex items-center justify-center px-6 pointer-events-none">
              <div className="max-w-lg text-center">
                {lines.map((line: LyricLine, i: number) => (
                  <p
                    key={i}
                    className={`text-lg md:text-2xl font-medium transition-all duration-500 ${
                      i === activeLine ? 'text-ab-gold opacity-100 scale-100' : 'text-ab-white/20 opacity-0 absolute inset-x-0 scale-95'
                    }`}
                  >
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
