'use client'

import { useRef, useEffect, MouseEvent, ReactNode } from 'react'
import { gsap } from 'gsap'
import { clsx } from 'clsx'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  variant?: 'gold' | 'teal' | 'purple' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  'aria-label'?: string
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  variant = 'gold',
  size = 'md',
  disabled = false,
  'aria-label': ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null)
  const boundsRef = useRef<DOMRect | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || disabled) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!boundsRef.current) return
      
      const { left, top, width, height } = boundsRef.current
      const centerX = left + width / 2
      const centerY = top + height / 2
      const deltaX = (e.clientX - centerX) * 0.3
      const deltaY = (e.clientY - centerY) * 0.3

      gsap.to(element, {
        x: deltaX,
        y: deltaY,
        duration: 0.4,
        ease: 'power3.out',
      })
    }

    const handleMouseLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      })
    }

    const handleMouseEnter = () => {
      boundsRef.current = element.getBoundingClientRect()
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)
    element.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
      element.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [disabled])

  const baseStyles = 'relative inline-flex items-center justify-center font-medium transition-all duration-300 ease-out overflow-hidden magnetic cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ab-black'
  
  const variantStyles = {
    gold: 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black hover:from-ab-gold-light hover:to-ab-gold focus-visible:ring-ab-gold shadow-lg shadow-ab-gold/20',
    teal: 'bg-gradient-to-r from-ab-teal to-ab-teal-light text-ab-black hover:from-ab-teal-light hover:to-ab-teal focus-visible:ring-ab-teal shadow-lg shadow-ab-teal/20',
    purple: 'bg-gradient-to-r from-ab-purple to-ab-purple-light text-white hover:from-ab-purple-light hover:to-ab-purple focus-visible:ring-ab-purple shadow-lg shadow-ab-purple/20',
    outline: 'border-2 border-ab-gold text-ab-gold hover:bg-ab-gold/10 hover:border-ab-gold-light focus-visible:ring-ab-gold',
    ghost: 'text-ab-gold hover:text-ab-gold-light hover:bg-ab-gold/5 focus-visible:ring-ab-gold',
  }

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-3',
    xl: 'px-10 py-5 text-xl gap-4',
  }

  const isLink = !!href
  const Component = isLink ? 'a' : 'button'

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      disabled={disabled && !isLink}
      aria-label={ariaLabel}
      className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      style={{ willChange: 'transform' }}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 bg-gradient-to-r from-ab-gold/20 to-ab-teal/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
    </Component>
  )
}