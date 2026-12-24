'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { useFocusTrap } from '@/hooks/useFocusTrap'

export interface GalleryImage {
  src: string
  alt: string
  /** 'portrait' is 720x1080 (2:3); 'wide' is 1620x1080 (3:2). */
  shape?: 'portrait' | 'wide'
}

interface GalleryGridProps {
  images: GalleryImage[]
}

const DIMENSIONS: Record<'portrait' | 'wide', { width: number; height: number }> = {
  portrait: { width: 720, height: 1080 },
  wide: { width: 1620, height: 1080 },
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setActiveIndex(null), [])
  // Handles Escape-to-close, Tab focus trapping, initial focus, and
  // focus restore on close -- shared with the Music album modal and
  // Stem Vault preview dialog (see useFocusTrap.ts).
  useFocusTrap(dialogRef, activeIndex !== null, close)

  useEffect(() => {
    if (activeIndex === null) return
    // Escape is handled by useFocusTrap above; this listener only covers
    // the arrow-key image navigation, which is specific to this lightbox.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? i : (i + 1) % images.length))
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length))
    }
    window.addEventListener('keydown', onKey)
    // Lock scroll while the lightbox is open -- otherwise the pinned
    // sections elsewhere on this page fight the modal for scroll input.
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [activeIndex, close, images.length])

  return (
    <>
      {/* CSS-columns masonry collage: every frame uses the image's native
          aspect ratio (2:3 portrait / 3:2 wide) with h-auto, so nothing is
          ever cropped -- full image dimensions at every viewport. */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 md:gap-4">
        {images.map((img, i) => {
          const dims = DIMENSIONS[img.shape === 'wide' ? 'wide' : 'portrait']
          return (
            <ScrollReveal
              key={img.src}
              y={20}
              delay={Math.min(i, 6) * 0.04}
              className="mb-3 md:mb-4 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ab-gold"
                aria-label={`Open photo: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={dims.width}
                  height={dims.height}
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  quality={85}
                  className="block w-full h-auto transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ab-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </ScrollReveal>
          )
        })}
      </div>

      {activeIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          // Rendered via a portal straight onto <body> rather than in place:
          // this section's content column is `relative z-10`, which is its
          // own stacking context, so a z-index set here (however high)
          // would still lose to the fixed nav's z-50 -- the nav sits in a
          // sibling context with a higher base. Escaping to <body> avoids
          // that trap entirely.
          <div
            ref={dialogRef}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ab-black/95 backdrop-blur-sm p-4 md:p-10 focus:outline-none"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            tabIndex={-1}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute top-5 right-5 md:top-8 md:right-8 w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div
              className="relative w-full h-full max-w-4xl max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
