'use client'

import { useRef, useEffect, ReactNode, MouseEvent as ReactMouseEvent } from 'react'
import { gsap } from 'gsap'
import { clsx } from 'clsx'

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: (e: ReactMouseEvent<HTMLElement>) => void
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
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
  target,
  rel,
  type = 'button',
  variant = 'gold',
  size = 'md',
  disabled = false,
  'aria-label': ariaLabel,
}: MagneticButtonProps) {
  // A single element ref typed as the union of both possible tags --
  // the ref callback below narrows it at attach time, so this stays
  // one ref no matter which tag actually renders.
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null)
  const boundsRef = useRef<DOMRect | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || disabled) return

    const handleMouseMove = (e: globalThis.MouseEvent) => {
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

    element.addEventListener('mousemove', handleMouseMove as EventListener)
    element.addEventListener('mouseleave', handleMouseLeave)
    element.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove as EventListener)
      element.removeEventListener('mouseleave', handleMouseLeave)
      element.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [disabled])

  const baseStyles = 'group relative inline-flex items-center justify-center font-medium transition-all duration-300 ease-out overflow-hidden magnetic cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ab-black disabled:opacity-50 disabled:cursor-not-allowed'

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

  const sharedProps = {
    onClick,
    'aria-label': ariaLabel,
    className: clsx(baseStyles, variantStyles[variant], sizeStyles[size], className),
    style: { willChange: 'transform' } as const,
  }

  const content = (
    <>
      {/* Inline-flex keeps icons beside label text (never wrapped underneath)
          and whitespace-nowrap keeps the whole label on one line so the
          button is always wide enough for its icon + text. */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap [&_svg]:shrink-0">
        {children}
      </span>
      <span className="absolute inset-0 bg-gradient-to-r from-ab-gold/20 to-ab-teal/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
      {/* Light sweep on hover. Scoped to .group-hover so it replays from
          scratch on every hover-enter (CSS animations restart when the
          triggering class is re-applied); motion-safe: keeps it off
          entirely under prefers-reduced-motion. Skipped for the
          low-emphasis ghost/outline variants -- a shimmer needs a solid
          fill to read against. */}
      {(variant === 'gold' || variant === 'teal' || variant === 'purple') && (
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 opacity-0 group-hover:opacity-100 motion-safe:group-hover:animate-shimmer-sweep"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    return (
      <a
        ref={(el) => { ref.current = el }}
        href={href}
        target={target}
        rel={rel}
        {...sharedProps}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={(el) => { ref.current = el }}
      type={type}
      disabled={disabled}
      {...sharedProps}
    >
      {content}
    </button>
  )
}
