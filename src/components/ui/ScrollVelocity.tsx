'use client'

import { ReactNode } from 'react'
import { useScrollVelocity, ScrollVelocityState } from '@/hooks/useScrollVelocity'

/**
 * Render-prop wrapper around useScrollVelocity, for places that prefer a
 * component in the tree over importing the hook directly (keeps section
 * JSX declarative: `<ScrollVelocity>{(v) => ...}</ScrollVelocity>`).
 */
export function ScrollVelocity({ children }: { children: (v: ScrollVelocityState) => ReactNode }) {
  const velocity = useScrollVelocity()
  return <>{children(velocity)}</>
}
