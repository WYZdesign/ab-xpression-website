'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

interface CursorProps {
  disabled?: boolean
}

export function CustomCursor({ disabled = false }: CursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Raw mouse position lives in refs, not React state -- the dot/ring
  // are moved every frame with gsap.quickTo (direct style writes), so a
  // mousemove never triggers a React re-render. State is reserved for
  // the hover/click/visible flags, which only flip occasionally.
  useEffect(() => {
    if (disabled || typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    // GSAP composes xPercent/yPercent with the x/y quickTo updates below
    // into one transform, so this keeps both dots centered on the
    // cursor point (matching the CSS's static translate(-50%, -50%)
    // fallback) instead of GSAP's inline transform clobbering it.
    gsap.set([cursor, follower], { xPercent: -50, yPercent: -50 })

    const moveCursor = gsap.quickTo(cursor, 'x', { duration: 0.1, ease: 'power3.out' })
    const moveCursorY = gsap.quickTo(cursor, 'y', { duration: 0.1, ease: 'power3.out' })
    const moveFollower = gsap.quickTo(follower, 'x', { duration: 0.5, ease: 'power3.out' })
    const moveFollowerY = gsap.quickTo(follower, 'y', { duration: 0.5, ease: 'power3.out' })

    const updateMousePos = (e: MouseEvent) => {
      moveCursor(e.clientX)
      moveCursorY(e.clientY)
      moveFollower(e.clientX)
      moveFollowerY(e.clientY)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)
    const handleMouseLeaveDoc = () => setIsVisible(false)
    const handleMouseEnterDoc = () => setIsVisible(true)

    document.addEventListener('mousemove', updateMousePos)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.documentElement.addEventListener('mouseleave', handleMouseLeaveDoc)
    document.documentElement.addEventListener('mouseenter', handleMouseEnterDoc)

    return () => {
      document.removeEventListener('mousemove', updateMousePos)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveDoc)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnterDoc)
    }
  }, [disabled])

  useEffect(() => {
    if (disabled || typeof window === 'undefined') return

    const handleHover = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.matches('a, button, [role="button"], .cursor-pointer, input, textarea, select, .magnetic')) {
        setIsHovering(true)
      }
    }

    const handleHoverEnd = () => setIsHovering(false)

    document.addEventListener('mouseover', handleHover, true)
    document.addEventListener('mouseout', handleHoverEnd, true)

    return () => {
      document.removeEventListener('mouseover', handleHover, true)
      document.removeEventListener('mouseout', handleHoverEnd, true)
    }
  }, [disabled])

  // No `typeof window === 'undefined'` branch here -- that check is
  // always true during SSR and always false once this client component
  // actually mounts in the browser, so it was rendering `null` on the
  // server and the real markup on the client every single time: a
  // guaranteed hydration mismatch (this is React's own textbook example
  // of the bug, word for word). `disabled` is a prop, so it's identical
  // on both passes and safe to branch on.
  if (disabled) return null

  return (
    <>
      <div
        ref={cursorRef}
        className={`custom-cursor ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''} ${!isVisible ? 'hidden' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={followerRef}
        className={`custom-cursor-follower ${isHovering ? 'hover' : ''} ${!isVisible ? 'hidden' : ''}`}
        aria-hidden="true"
      />
    </>
  )
}
