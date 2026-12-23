'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export type TrailTheme = 'gold' | 'teal' | 'purple'

const THEME_COLORS: Record<TrailTheme, string> = {
  gold: '212, 168, 67',
  teal: '0, 191, 166',
  purple: '107, 63, 160',
}

/**
 * A cursor trail rendered on a fixed full-viewport canvas. Unlike a
 * generic trail, its color reacts to which section is currently under
 * the pointer: each section opts in by adding
 * `data-trail-theme="gold" | "teal" | "purple"` to its root element, and
 * this component walks up from `elementFromPoint` to find the nearest
 * ancestor with that attribute. Desktop-only (hidden on touch devices,
 * where there's no persistent pointer to trail), and fully disabled
 * under prefers-reduced-motion.
 */
export function TrailCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    interface Point { x: number; y: number; life: number; theme: TrailTheme }
    let points: Point[] = []
    let currentTheme: TrailTheme = 'gold'

    const onMove = (e: MouseEvent) => {
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const themed = el?.closest('[data-trail-theme]') as HTMLElement | null
      if (themed) {
        const t = themed.dataset.trailTheme as TrailTheme
        if (t && THEME_COLORS[t]) currentTheme = t
      }
      points.push({ x: e.clientX, y: e.clientY, life: 1, theme: currentTheme })
      if (points.length > 40) points.shift()
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    let rafId: number
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      points = points.filter((p) => p.life > 0.02)
      for (const p of points) {
        p.life *= 0.92
        const radius = 10 * p.life
        const rgb = THEME_COLORS[p.theme]
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
        gradient.addColorStop(0, `rgba(${rgb}, ${0.35 * p.life})`)
        gradient.addColorStop(1, `rgba(${rgb}, 0)`)
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
      rafId = requestAnimationFrame(draw)
    }
    rafId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[55] hidden lg:block mix-blend-screen"
    />
  )
}
