'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

interface WhenVisibleProps {
  children: ReactNode
  /** Placeholder height while the child hasn't mounted yet (prevents layout jump). */
  minHeight?: number | string
  /** Start loading slightly before the element scrolls into view. */
  rootMargin?: string
  className?: string
}

/**
 * Mounts potentially heavy children (Three.js scenes, big catalogs) only
 * once they're near the viewport. Cuts initial JS parse/eval, DOM size, and
 * WebGL context setup on first load without changing the rendered result.
 */
export function WhenVisible({
  children,
  minHeight = 400,
  rootMargin = '700px 0px',
  className,
}: WhenVisibleProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  return (
    <div ref={ref} className={className} style={!show ? { minHeight } : undefined}>
      {show ? children : null}
    </div>
  )
}
