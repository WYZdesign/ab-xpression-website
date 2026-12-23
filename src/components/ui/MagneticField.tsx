'use client'

import { ReactNode, useEffect, useId } from 'react'
import { useMagneticField, FieldPoint } from '@/hooks/useMagneticField'

/**
 * Declares an element as a magnetic source. Any element wrapped in this
 * (not just buttons) registers its position/strength into the shared
 * field so nearby particle systems can read `fields` each frame and bend
 * toward/away from it. Unlike MagneticButton (which moves itself), this
 * is purely a *declaration* -- it doesn't move the child, it just tells
 * the rest of the scene the child is a field source.
 */
export function MagneticField({
  strength = 0.6,
  radius = 160,
  className,
  children,
}: {
  strength?: number
  radius?: number
  className?: string
  children: ReactNode
}) {
  const id = useId()
  const { register, unregister } = useMagneticField()

  useEffect(() => {
    return () => unregister(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const point: FieldPoint = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      strength,
    }
    register(id, point)
  }

  return (
    <div
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={() => unregister(id)}
      data-magnetic-radius={radius}
    >
      {children}
    </div>
  )
}
