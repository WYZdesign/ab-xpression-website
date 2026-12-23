'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface AudioReactiveData {
  /** 0..1 overall loudness (RMS-ish, from the time-domain buffer). */
  level: number
  /** 0..1 per-band energy, coarse low/mid/high split of the frequency bins. */
  bands: { low: number; mid: number; high: number }
  isActive: boolean
}

const EMPTY: AudioReactiveData = { level: 0, bands: { low: 0, mid: 0, high: 0 }, isActive: false }

/**
 * Hook that exposes live Web Audio analyser data from an <audio> or
 * <video> element to any component, so any animation (particles, glow
 * intensity, geometry displacement) can be driven from whatever is
 * actually playing rather than a canned/looping fake.
 *
 * Call `attach(el)` with the media element once it exists. Playback
 * itself is controlled by the caller -- this hook only *reads* it.
 * Browsers require a user gesture before audio can be decoded, and
 * createMediaElementSource can only be called once per element, so
 * `attach` is idempotent per element instance.
 */
export function useAudioReactive() {
  const [data, setData] = useState<AudioReactiveData>(EMPTY)
  const ctxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null)
  const rafRef = useRef<number | null>(null)
  const attachedEl = useRef<HTMLMediaElement | null>(null)

  const attach = useCallback((el: HTMLMediaElement | null) => {
    if (!el || attachedEl.current === el || typeof window === 'undefined') return
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return

    try {
      const ctx = ctxRef.current ?? new AudioCtx()
      ctxRef.current = ctx
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.8
      const source = ctx.createMediaElementSource(el)
      source.connect(analyser)
      analyser.connect(ctx.destination)
      analyserRef.current = analyser
      sourceRef.current = source
      attachedEl.current = el
    } catch {
      // createMediaElementSource throws if called twice on the same
      // element (e.g. React strict-mode double-invoke, or a fast-refresh
      // remount) -- safe to ignore, the first attach already wired it up.
    }
  }, [])

  useEffect(() => {
    const analyser = analyserRef.current
    const bufferLength = 128
    const freqData = new Uint8Array(bufferLength)

    const tick = () => {
      const current = analyserRef.current
      if (!current) {
        rafRef.current = requestAnimationFrame(tick)
        return
      }
      current.getByteFrequencyData(freqData)

      let low = 0, mid = 0, high = 0
      const third = Math.floor(bufferLength / 3)
      for (let i = 0; i < third; i++) low += freqData[i]
      for (let i = third; i < third * 2; i++) mid += freqData[i]
      for (let i = third * 2; i < bufferLength; i++) high += freqData[i]
      low = low / third / 255
      mid = mid / third / 255
      high = high / (bufferLength - third * 2) / 255

      const level = (low + mid + high) / 3
      const isActive = attachedEl.current ? !attachedEl.current.paused : false

      setData({ level, bands: { low, mid, high }, isActive })
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return { data, attach }
}
