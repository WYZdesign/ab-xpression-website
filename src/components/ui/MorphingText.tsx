'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface MorphingTextProps {
  words: string[]
  /** ms each word is held before dissolving into the next. */
  holdMs?: number
  className?: string
  color?: string
  fontSize?: number
  fontFamily?: string
}

interface Particle {
  x: number
  y: number
  fromX: number
  fromY: number
  toX: number
  toY: number
  size: number
}

/**
 * Text that morphs between words via particle dissolution -- not a
 * simple cross-fade. Each word is sampled onto an offscreen canvas to
 * get the lit pixel positions of its glyphs, then those positions become
 * a particle cloud. Switching words re-targets every particle's
 * destination and a short animation eases each particle from its old
 * position to its new one, so letters visibly disassemble and reform
 * rather than just fading.
 *
 * Reduced-motion: skips the canvas entirely and renders plain static
 * text (first word), per the accessibility requirement that all 3D/
 * motion content has a static fallback.
 */
export function MorphingText({
  words,
  holdMs = 2600,
  className,
  color = '#D4A843',
  fontSize = 64,
  fontFamily = 'var(--font-space-grotesk), system-ui, sans-serif',
}: MorphingTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const canvas = canvasRef.current
    if (!canvas || words.length === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    canvas.width = width * dpr
    canvas.height = height * dpr

    // Canvas 2D's `font` property does not resolve CSS custom properties --
    // handing it `var(--font-space-grotesk), ...` literally falls back to
    // the browser's default 10px sans-serif, which is why the sampled
    // glyph extent used to come out a few pixels wide instead of the full
    // word. `getComputedStyle` on an element that actually has this
    // font-family applied *does* resolve the variable, so the canvas
    // itself carries `fontFamily` in its own inline style (see the JSX
    // below) purely so this effect can read the resolved value back off
    // it before building the font string used for sampling.
    const resolvedFamily = window.getComputedStyle(canvas).fontFamily || 'sans-serif'

    const SAMPLE_STEP = 4 // coarser step = fewer, cheaper particles

    // Auto-fit: `fontSize` is a fixed prop (e.g. 48px) tuned for a roomy
    // desktop canvas, but the longest word here ("PURPLE LAMBORGHINI") at
    // that size runs well past a narrow mobile canvas's width and gets
    // sampled (and therefore rendered) with both ends clipped off --
    // caught in a mobile-viewport visual audit. Each word now measures
    // itself at the requested fontSize and scales down (never up) just
    // enough to fit within the canvas with a small safety margin, so
    // short words on desktop stay full-size and long words on narrow
    // screens shrink to fit instead of overflowing.
    const fitFontSize = (ctx2d: CanvasRenderingContext2D, word: string): number => {
      ctx2d.font = `700 ${fontSize}px ${resolvedFamily}`
      const measured = ctx2d.measureText(word).width
      const available = width * 0.92
      if (measured <= available || measured === 0) return fontSize
      return Math.max(12, fontSize * (available / measured))
    }

    const sampleWord = (word: string): { x: number; y: number }[] => {
      const off = document.createElement('canvas')
      off.width = canvas.width
      off.height = canvas.height
      const octx = off.getContext('2d')
      if (!octx) return []
      octx.scale(dpr, dpr)
      octx.fillStyle = '#fff'
      const fitted = fitFontSize(octx, word)
      octx.font = `700 ${fitted}px ${resolvedFamily}`
      octx.textAlign = 'center'
      octx.textBaseline = 'middle'
      octx.fillText(word, width / 2, height / 2)
      const img = octx.getImageData(0, 0, off.width, off.height)
      const points: { x: number; y: number }[] = []
      for (let y = 0; y < off.height; y += SAMPLE_STEP * dpr) {
        for (let x = 0; x < off.width; x += SAMPLE_STEP * dpr) {
          const alpha = img.data[(y * off.width + x) * 4 + 3]
          if (alpha > 128) points.push({ x: x / dpr, y: y / dpr })
        }
      }
      return points
    }

    const sampledWords = words.map(sampleWord)
    let particles: Particle[] = sampledWords[0].map((p) => ({
      x: p.x, y: p.y, fromX: p.x, fromY: p.y, toX: p.x, toY: p.y, size: 1.6,
    }))

    let wordIndex = 0
    let morphStart = performance.now()
    const MORPH_MS = 900
    let morphing = false
    let rafId: number
    let holdTimer: number

    const scheduleNext = () => {
      holdTimer = window.setTimeout(() => {
        const nextIndex = (wordIndex + 1) % words.length
        const target = sampledWords[nextIndex]
        const count = Math.max(particles.length, target.length)

        // Grow/shrink the particle pool to match the target word's shape,
        // reusing existing particles as "from" positions so nothing pops.
        const grown: Particle[] = []
        for (let i = 0; i < count; i++) {
          const prev = particles[i % particles.length]
          const dest = target[i % target.length] ?? target[target.length - 1] ?? prev
          grown.push({
            x: prev.x, y: prev.y,
            fromX: prev.x, fromY: prev.y,
            toX: dest.x, toY: dest.y,
            size: 1.6,
          })
        }
        particles = grown
        wordIndex = nextIndex
        morphStart = performance.now()
        morphing = true
      }, holdMs)
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.scale(dpr, dpr)

      if (morphing) {
        const t = Math.min(1, (now - morphStart) / MORPH_MS)
        const eased = 1 - Math.pow(1 - t, 3)
        for (const p of particles) {
          // Each particle takes a slightly different arc via its own
          // pseudo-random bulge so the dissolve doesn't look like a
          // uniform slide.
          const bulge = Math.sin(eased * Math.PI) * 14
          p.x = p.fromX + (p.toX - p.fromX) * eased
          p.y = p.fromY + (p.toY - p.fromY) * eased - bulge * (0.5 - Math.abs(eased - 0.5))
        }
        if (t >= 1) {
          morphing = false
          scheduleNext()
        }
      }

      ctx.fillStyle = color
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    scheduleNext()

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(holdTimer)
    }
  }, [words, holdMs, color, fontSize, fontFamily, reducedMotion])

  if (reducedMotion) {
    return (
      <div
        className={className}
        style={{ fontSize, fontFamily, color, fontWeight: 700, textAlign: 'center' }}
      >
        {words[0]}
      </div>
    )
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={words.join(', ')}
      className={className}
      style={{ width: '100%', height: fontSize * 1.6, fontFamily }}
    />
  )
}
