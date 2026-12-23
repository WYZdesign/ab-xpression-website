'use client'

import { useRef, useCallback, useMemo } from 'react'
import { gsap } from 'gsap'

/**
 * Subtle 3D tilt-on-hover for cards, driven by the pointer position.
 * Pointer-fine (mouse/trackpad) only -- skipped entirely on touch, where
 * there's no hover to react to and a "tilt" on tap would just look like a
 * glitch. Uses gsap.quickTo so it writes straight to the transform on
 * every pointer move without triggering a React re-render per frame,
 * matching the approach already used for CustomCursor/MagneticButton.
 */
export function useTilt<T extends HTMLElement>(strength = 10) {
  const ref = useRef<T | null>(null)
  const quickX = useRef<ReturnType<typeof gsap.quickTo> | null>(null)
  const quickY = useRef<ReturnType<typeof gsap.quickTo> | null>(null)

  const prefersFinePointer = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  )

  const ensureQuickSetters = useCallback((el: HTMLElement) => {
    if (!quickX.current) {
      // transformPerspective is GSAP's own property for this -- plain CSS
      // `perspective` has no effect set on the element itself (it only
      // governs how *that* element's own children render in 3D; it has
      // to live on the parent to affect how the element is viewed). This
      // avoids needing a wrapper element around every card just to carry
      // a `perspective` class.
      gsap.set(el, { transformPerspective: 800 })
      quickX.current = gsap.quickTo(el, 'rotationY', { duration: 0.4, ease: 'power3.out' })
      quickY.current = gsap.quickTo(el, 'rotationX', { duration: 0.4, ease: 'power3.out' })
    }
  }, [])

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      if (!prefersFinePointer) return
      const el = ref.current
      if (!el) return
      ensureQuickSetters(el)

      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5

      quickY.current?.(px * strength)
      quickX.current?.(-py * strength)
    },
    [strength, prefersFinePointer, ensureQuickSetters]
  )

  const onMouseLeave = useCallback(() => {
    if (!prefersFinePointer) return
    const el = ref.current
    if (!el) return
    gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'power3.out' })
  }, [prefersFinePointer])

  return { ref, onMouseMove, onMouseLeave }
}
