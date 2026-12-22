'use client'

import { useRef, useEffect, ReactNode, createElement, type JSX } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export interface ScrollRevealProps {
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
  /** Extra margin added to ScrollTrigger's "start"/"end" viewport thresholds, in px. Not an IntersectionObserver rootMargin string -- kept as a number for simplicity. */
  rootMargin?: string
  id?: string
  role?: string
  'aria-labelledby'?: string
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
  id,
  role,
  'aria-labelledby': ariaLabelledby,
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
            },
          }
        )
      }, element)

      return () => ctx.revert()
    }
  }, [y, x, scale, opacity, duration, delay, stagger, triggerOnce])

  // A dynamic `as` tag (section/div/h2/...) paired with a ref makes the
  // JSX prop-checking union explode across every possible intrinsic
  // element's attributes -- createElement sidesteps that entirely,
  // since its prop bag is just a plain object, not JSX-type-checked
  // per tag.
  return createElement(
    Component,
    { ref, className, id, role, 'aria-labelledby': ariaLabelledby },
    children
  )
}

export interface TextRevealProps {
  children: ReactNode
  className?: string
  as?: keyof JSX.IntrinsicElements
  delay?: number
  duration?: number
  stagger?: number
  triggerOnce?: boolean
  /** Set this to false for `bg-clip-text` / gradient headings. Splitting
   * text into per-word `inline-block` spans (the default, for the
   * word-by-word stagger reveal) triggers a real Chromium rendering bug
   * when the ancestor also has `background-clip: text`: the gradient
   * repaints per transformed child and the glyphs visibly double/ghost
   * on top of each other, confirmed by re-rendering the same heading
   * with a solid color (clean) vs. the gradient (ghosted) with
   * everything else identical. With this false, the heading animates
   * in as a single unit (opacity + the wrapping ScrollReveal's own
   * slide), which sidesteps the bug entirely at the cost of the
   * per-word stagger on that one heading. */
  splitWords?: boolean
}

// Wraps every word of every text node under `root` in its own <span>,
// for the stagger animation below, without touching element nodes
// (a <br>, a colored <span>, ...) -- those are recursed into and kept
// exactly as they were, just with their own text wordified in place.
// The previous version read root.textContent once and replaced the
// whole subtree with plain spans, which silently discarded any markup
// a caller passed as children (a line break, an inline accent color)
// and, combined with TextReveal never rendering {children} in the
// first place, meant every TextReveal heading on the site -- including
// the hero's own name/tagline -- rendered as an empty, invisible span.
function wordifyInPlace(root: HTMLElement): HTMLElement[] {
  const spans: HTMLElement[] = []
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent || ''
        if (!text.trim()) return
        const frag = document.createDocumentFragment()
        const words = text.split(/(\s+)/).filter((w) => w.length > 0)
        words.forEach((word) => {
          if (/^\s+$/.test(word)) {
            frag.appendChild(document.createTextNode(word))
            return
          }
          const span = document.createElement('span')
          span.style.display = 'inline-block'
          span.style.opacity = '0'
          span.style.transform = 'translateY(100%)'
          span.textContent = word
          spans.push(span)
          frag.appendChild(span)
        })
        node.replaceChild(frag, child)
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child)
      }
    })
  }
  walk(root)
  return spans
}

export function TextReveal({
  children,
  className,
  as: Component = 'p',
  delay = 0,
  duration = 0.8,
  stagger = 0.05,
  triggerOnce = true,
  splitWords = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const ctx = gsap.context(() => {
      if (splitWords) {
        const spans = wordifyInPlace(element)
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
      } else {
        // No per-word spans here on purpose: see the `splitWords` doc
        // comment on TextRevealProps -- splitting a `background-clip:
        // text` heading into transformed inline-block children causes
        // the gradient to visibly double/ghost in Chromium. Animate the
        // whole heading as one unit instead.
        gsap.fromTo(
          element,
          { opacity: 0 },
          {
            opacity: 1,
            duration,
            ease: 'power3.out',
            delay,
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
              once: triggerOnce,
            },
          }
        )
      }
    }, element)

    return () => ctx.revert()
    // Deliberately excludes `children` -- this effect runs once per mount
    // to wordify whatever was server-rendered; children don't change
    // after mount for any current caller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [delay, duration, stagger, triggerOnce, splitWords])

  return (
    <>
      {createElement(Component, { ref, className, 'aria-hidden': 'true' }, children)}
      {/* The animated version above is aria-hidden (when split into
          per-word spans it would otherwise read as nonsense to a screen
          reader); this keeps the real heading in the accessibility tree
          without showing it twice visually. */}
      {createElement(Component, { className: 'sr-only' }, children)}
    </>
  )
}