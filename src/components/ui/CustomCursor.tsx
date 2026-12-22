'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

interface CursorProps {
  disabled?: boolean
}

export function CustomCursor({ disabled = false }: CursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const animationRef = useRef<number>()

  useEffect(() => {
    if (disabled || typeof window === 'undefined') return

    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    const updateMousePos = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    const animateFollower = () => {
      const ease = 0.15
      setFollowerPos((prev) => ({
        x: prev.x + (mousePos.x - prev.x) * ease,
        y: prev.y + (mousePos.y - prev.y) * ease,
      }))
      animationRef.current = requestAnimationFrame(animateFollower)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    document.addEventListener('mousemove', updateMousePos)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)
    animateFollower()

    return () => {
      document.removeEventListener('mousemove', updateMousePos)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [mousePos, disabled])

  useEffect(() => {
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
  }, [])

  if (disabled || typeof window === 'undefined') return null

  return (
    <>
      <div
        ref={cursorRef}
        className={`custom-cursor ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''} ${!isVisible ? 'hidden' : ''}`}
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      />
      <div
        ref={followerRef}
        className="custom-cursor-follower"
        style={{
          transform: `translate(${followerPos.x}px, ${followerPos.y}px) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      />
    </>
  )
}