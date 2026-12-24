'use client'

import { useEffect, useRef, useState } from 'react'

interface LoadState {
  hydrate: boolean
  fonts: boolean
  load: boolean
  hero: boolean
  imagesDone: number
  imagesTotal: number
}

const WEIGHTS = {
  hydrate: 0.12,
  fonts: 0.13,
  images: 0.12,
  hero: 0.3,
  load: 0.33,
}

/**
 * Full-page loader whose bar is driven by real page-load milestones:
 * React hydration, document.fonts.ready, in-view/eager image completion,
 * the hero Three.js scene's first rendered frame, and window load
 * (document.readyState === 'complete'). No fake timers advance it.
 */
export function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('Waking up')
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const stateRef = useRef<LoadState>({
    hydrate: false,
    fonts: false,
    load: false,
    hero: false,
    imagesDone: 0,
    imagesTotal: 0,
  })
  const finishedRef = useRef(false)
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    let cancelled = false
    const cleanups: Array<() => void> = []
    const root = document.documentElement

    // Reset per effect run (React StrictMode mounts effects twice in dev).
    finishedRef.current = false
    stateRef.current = {
      hydrate: false,
      fonts: false,
      load: false,
      hero: false,
      imagesDone: 0,
      imagesTotal: 0,
    }

    root.classList.add('is-loading')
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const unlockScroll = () => {
      root.classList.remove('is-loading')
      document.body.style.overflow = prevOverflow
    }

    const update = () => {
      if (cancelled) return
      const s = stateRef.current
      const hasImages = s.imagesTotal > 0
      const totalWeight =
        WEIGHTS.hydrate +
        WEIGHTS.fonts +
        WEIGHTS.hero +
        WEIGHTS.load +
        (hasImages ? WEIGHTS.images : 0)
      let done =
        (s.hydrate ? WEIGHTS.hydrate : 0) +
        (s.fonts ? WEIGHTS.fonts : 0) +
        (s.hero ? WEIGHTS.hero : 0) +
        (s.load ? WEIGHTS.load : 0)
      if (hasImages) {
        done += WEIGHTS.images * Math.min(1, s.imagesDone / s.imagesTotal)
      }
      const next = Math.min(100, Math.round((done / totalWeight) * 100))
      setProgress((prev) => Math.max(prev, next))

      if (!s.hydrate) setPhase('Waking up')
      else if (!s.fonts) setPhase('Loading typography')
      else if (hasImages && s.imagesDone < s.imagesTotal) setPhase('Loading photos')
      else if (!s.hero) setPhase('Starting 3D scene')
      else if (!s.load) setPhase('Finishing assets')
      else setPhase('Ready')

      const imagesOk = !hasImages || s.imagesDone >= s.imagesTotal
      if (s.hydrate && s.fonts && s.hero && s.load && imagesOk && !finishedRef.current) {
        finishedRef.current = true
        setProgress(100)
        setPhase('Ready')
        timersRef.current.push(
          window.setTimeout(() => {
            if (cancelled) return
            setLeaving(true)
            unlockScroll()
            timersRef.current.push(
              window.setTimeout(() => {
                if (!cancelled) setGone(true)
              }, 700)
            )
          }, 380)
        )
      }
    }

    // 1. Hydration (this effect runs after React hydrates the page)
    stateRef.current.hydrate = true
    update()

    // 2. Fonts
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        stateRef.current.fonts = true
        update()
      }).catch(() => {
        stateRef.current.fonts = true
        update()
      })
    } else {
      stateRef.current.fonts = true
      update()
    }

    // 3. Window load / readyState complete
    const onLoad = () => {
      stateRef.current.load = true
      update()
    }
    if (document.readyState === 'complete') onLoad()
    else {
      window.addEventListener('load', onLoad)
      cleanups.push(() => window.removeEventListener('load', onLoad))
      const onReadyChange = () => {
        if (document.readyState === 'complete') onLoad()
      }
      document.addEventListener('readystatechange', onReadyChange)
      cleanups.push(() => document.removeEventListener('readystatechange', onReadyChange))
    }

    // 4. Images that are eager or currently near the first viewport. Lazy
    // below-the-fold images intentionally stay deferred for performance.
    const imgs = Array.from(document.images).filter((img) => {
      const rect = img.getBoundingClientRect()
      const nearViewport = rect.top < window.innerHeight * 1.25 && rect.bottom > -window.innerHeight * 1.25
      return img.loading !== 'lazy' || nearViewport
    })
    stateRef.current.imagesTotal = imgs.length
    const onImgDone = () => {
      stateRef.current.imagesDone += 1
      update()
    }
    imgs.forEach((img) => {
      if (img.complete) {
        stateRef.current.imagesDone += 1
      } else {
        img.addEventListener('load', onImgDone, { once: true })
        img.addEventListener('error', onImgDone, { once: true })
        cleanups.push(() => {
          img.removeEventListener('load', onImgDone)
          img.removeEventListener('error', onImgDone)
        })
      }
    })
    update()

    // 5. Hero Three.js scene ready signal (also fires for reduced-motion /
    // WebGL-failure fallback paths in ThreeBackground).
    const onHeroReady = () => {
      stateRef.current.hero = true
      update()
    }
    if (root.dataset.heroReady === 'true') onHeroReady()
    else {
      window.addEventListener('wyz:hero-ready', onHeroReady, { once: true })
      cleanups.push(() => window.removeEventListener('wyz:hero-ready', onHeroReady))
    }
    // Safety net: never hold the site hostage if a canvas/network stalls.
    timersRef.current.push(
      window.setTimeout(() => {
        if (cancelled) return
        stateRef.current.load = true
        stateRef.current.fonts = true
        stateRef.current.hero = true
        stateRef.current.imagesDone = stateRef.current.imagesTotal
        update()
      }, 12000)
    )

    return () => {
      cancelled = true
      cleanups.forEach((fn) => fn())
      timersRef.current.forEach((id) => window.clearTimeout(id))
      timersRef.current = []
      unlockScroll()
    }
  }, [])

  if (gone) return null

  return (
    <div
      className={`loading-screen ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading AB Xpression"
    >
      <div className="loading-screen-glow" aria-hidden="true" />
      <div className="loading-screen-grid" aria-hidden="true" />
      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-ab-gold/80 mb-4">
          XpressLyfe · Est. 2004
        </p>
        <div className="loading-eq mb-5" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-ab-gold via-ab-teal to-ab-purple bg-clip-text text-transparent">
          AB XPRESSION
        </h1>
        <p className="mt-2 text-[11px] font-mono uppercase tracking-[0.3em] text-ab-white/40">
          Abundance &amp; Balance Xpressed
        </p>

        <div className="loading-bar mt-10" aria-hidden="true">
          <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-ab-white/45">
          <span>{phase}</span>
          <span className="tabular-nums text-ab-gold">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
