'use client'

import { ReactNode, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface ParticleTrailProps {
  children: ReactNode
  /** Section accent to match -- gold/teal/purple per the brand palette. */
  theme?: 'gold' | 'teal' | 'purple'
  className?: string
  /** Trail on hover (default) or on drag/pointer-down-move. */
  mode?: 'hover' | 'drag'
}

const THEME_RGB: Record<NonNullable<ParticleTrailProps['theme']>, string> = {
  gold: '212, 168, 67',
  teal: '0, 191, 166',
  purple: '107, 63, 160',
}

/**
 * Wraps any element so it leaves a small particle trail on hover (or
 * drag). Styled per-section via `theme`, unlike a one-size-fits-all
 * global trail. Renders its own absolutely-positioned canvas sized to
 * the wrapper so it can sit inline anywhere in the layout (a card, an
 * icon, a nav item) rather than only full-viewport.
 */
export function ParticleTrail({ children, theme = 'gold', className, mode = 'hover' }: ParticleTrailProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()
  const activeRef = useRef(false)
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; life: number }[]>([])
  const rafRef = useRef<number | null>(null)

  const ensureLoop = () => {
    if (rafRef.current != null) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const rgb = THEME_RGB[theme]
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0.03)
      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.03
        p.life *= 0.94
        ctx.fillStyle = `rgba(${rgb}, ${p.life})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2 * p.life + 0.5, 0, Math.PI * 2)
        ctx.fill()
      }
      if (particlesRef.current.length > 0 || activeRef.current) {
        rafRef.current = requestAnimationFrame(loop)
      } else {
        rafRef.current = null
      }
    }
    rafRef.current = requestAnimationFrame(loop)
  }

  const spawn = (x: number, y: number) => {
    for (let i = 0; i < 2; i++) {
      particlesRef.current.push({
        x, y,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2 - 0.3,
        life: 1,
      })
    }
    ensureLoop()
  }

  const syncCanvasSize = () => {
    const wrapper = wrapperRef.current
    const canvas = canvasRef.current
    if (!wrapper || !canvas) return
    canvas.width = wrapper.clientWidth
    canvas.height = wrapper.clientHeight
  }

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    if (mode === 'drag' && e.buttons !== 1) return
    const rect = e.currentTarget.getBoundingClientRect()
    spawn(e.clientX - rect.left, e.clientY - rect.top)
  }

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={wrapperRef}
      className={`relative ${className ?? ''}`}
      onMouseEnter={() => { activeRef.current = true; syncCanvasSize() }}
      onMouseLeave={() => { activeRef.current = false }}
      onMouseMove={handlePointerMove}
    >
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      />
    </div>
  )
}
