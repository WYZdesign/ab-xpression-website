'use client'

import { ReactNode, RefObject } from 'react'
import { useAudioReactive, AudioReactiveData } from '@/hooks/useAudioReactive'

/**
 * Render-prop wrapper around useAudioReactive. Pass the ref of the
 * <audio>/<video> element to drive from; `attach` is called on mount
 * once the ref is populated.
 */
export function AudioReactive({
  mediaRef,
  children,
}: {
  mediaRef: RefObject<HTMLMediaElement | null>
  children: (data: AudioReactiveData) => ReactNode
}) {
  const { data, attach } = useAudioReactive()
  if (mediaRef.current) attach(mediaRef.current)
  return <>{children(data)}</>
}
