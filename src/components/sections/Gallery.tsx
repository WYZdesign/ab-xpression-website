import fs from 'fs'
import path from 'path'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { GalleryGrid, type GalleryImage } from './GalleryGrid'

// This section reads directly from `public/gallery/` at request/build time
// instead of hardcoding a file list. WYZMIND drops the Lightroom picks in
// there under the filenames below and this section picks them up with no
// code change -- if a file isn't there yet, that slot is just skipped, and
// if zero files are present the whole section renders nothing rather than
// a broken-image placeholder.
//
// Expected filenames (from the 2026-12-22 Lightroom picks handover),
// mapped to a brief alt/caption and a layout shape:
const EXPECTED: Array<{ file: string; alt: string; shape?: GalleryImage['shape'] }> = [
  { file: '01-window-silhouette.jpg', alt: 'AB Xpression backlit in a window, mid-stride', shape: 'wide' },
  { file: '02-window-portrait.jpg', alt: 'AB Xpression close portrait, backlit slat wall' },
  { file: '03-stool-studio.jpg', alt: 'AB Xpression seated studio portrait, white backdrop' },
  { file: '04-mail-truck-jump.jpg', alt: 'AB Xpression mid-jump off a mail truck, street shoot' },
  { file: '05-pointing-standing.jpg', alt: 'AB Xpression standing full body, white backdrop' },
  { file: '06-jacket-shoulder.jpg', alt: 'AB Xpression with jacket over shoulder, relaxed pose' },
  { file: '07-crouching-sunglasses.jpg', alt: 'AB Xpression crouching pose, sunglasses' },
  { file: '08-stool-wide-pose.jpg', alt: 'AB Xpression seated studio pose, white backdrop' },
  { file: '09-arms-crossed.jpg', alt: 'AB Xpression arms crossed, window-frame interior' },
  { file: '10-casual-stool.jpg', alt: 'AB Xpression casual seated portrait' },
  { file: '11-couch-candid.jpg', alt: 'AB Xpression candid lifestyle shot on a couch', shape: 'wide' },
  { file: '12-throne-chair.jpg', alt: 'AB Xpression seated in an ornate chair, yellow sweater' },
  { file: '13-throne-full-body.jpg', alt: 'AB Xpression full body portrait, studio set' },
  { file: '14-concrete-wall-action.jpg', alt: 'AB Xpression dynamic standing pose, concrete wall' },
  { file: '15-skateboard.jpg', alt: 'AB Xpression holding a skateboard, side profile' },
]

function getAvailableImages(): GalleryImage[] {
  const dir = path.join(process.cwd(), 'public', 'gallery')
  return EXPECTED.filter((item) => {
    try {
      return fs.existsSync(path.join(dir, item.file))
    } catch {
      return false
    }
  }).map((item) => ({ src: `/gallery/${item.file}`, alt: item.alt, shape: item.shape }))
}

export function Gallery() {
  const images = getAvailableImages()
  if (images.length === 0) return null

  return (
    <section
      id="gallery"
      className="relative bg-ab-black overflow-hidden"
      aria-labelledby="gallery-heading"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        <ScrollReveal id="gallery-heading" y={40} className="mb-16 text-center flex flex-col items-center">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
            The Lookbook
          </span>
          <TextReveal as="h2" className="text-display font-bold text-white mb-6">
            In Frame
          </TextReveal>
          <p className="body-lg text-ab-white/60 max-w-2xl">
            Behind the music — on set, in motion, off the cuff.
          </p>
        </ScrollReveal>

        <GalleryGrid images={images} />
      </div>
    </section>
  )
}
