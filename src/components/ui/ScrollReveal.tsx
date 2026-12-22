'use client'

import { useRef, useEffect, ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  as?: keyof JSX.IntrinsicElements
  delay?: number
  duration?: number
  y?: number
  x?: number
  scale?: number
  opacity?: number
  stagger?: number
  triggerOnce?: boolean
  rootMargin?: string
}

gsap.registerPlugin(ScrollTrigger)

export function ScrollReveal({
  children,
  className,
  as: Component = 'div',
  delay = 0,
  duration = 0.8,
  y = 40,
  x = 0,
  scale = 1,
  opacity = 0,
  stagger = 0,
  triggerOnce = true,
  rootMargin = '0px 0px -10% 0px',
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const childRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const childElements = Array.from(element.children) as HTMLElement[]
    childRefs.current = childElements

    if (stagger > 0 && childElements.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          childElements,
          {
            y,
            x,
            scale,
            opacity,
            force3D: true,
          },
          {
            y: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            duration,
            ease: 'power3.out',
            stagger,
            delay,
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
              once: triggerOnce,
              rootMargin,
            },
          }
        )
      }, element)

      return () => ctx.revert()
    } else {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          element,
          {
            y,
            x,
            scale,
            opacity,
            force3D: true,
          },
          {
            y: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            duration,
            ease: 'power3.out',
            delay,
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
              once: triggerOnce,
              rootMargin,
            },
          }
        )
      }, element)

      return () => ctx.revert()
    }
  }, [y, x, scale, opacity, duration, delay, stagger, triggerOnce, rootMargin])

  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  )
}

interface TextRevealProps {
  children: ReactNode
  className?: string
  as?: keyof JSX.IntrinsicElements
  delay?: number
  duration?: number
  stagger?: number
  triggerOnce?: boolean
}

export function TextReveal({
  children,
  className,
  as: Component = 'p',
  delay = 0,
  duration = 0.8,
  stagger = 0.05,
  triggerOnce = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const text = element.textContent || ''
    element.innerHTML = ''

    const words = text.split(' ')
    const spans = words.map((word, i) => {
      const span = document.createElement('span')
      span.style.display = 'inline-block'
      span.style.opacity = '0'
      span.style.transform = 'translateY(100%)'
      span.textContent = word + (i < words.length - 1 ? ' ' : '')
      element.appendChild(span)
      return span
    })

    const ctx = gsap.context(() => {
      gsap.to(spans, {
        y: 0,
        opacity: 1,
        duration,
        ease: 'power3.out',
        stagger,
        delay,
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
          once: triggerOnce,
        },
      })
    }, element)

    return () => ctx.revert()
  }, [delay, duration, stagger, triggerOnce])

  return <Component ref={ref} className={className} aria-hidden="true" />
}