'use client'

import { useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { WhenVisible } from '@/components/ui/WhenVisible'

gsap.registerPlugin(ScrollTrigger)

// Three.js-backed 3D hub -- split out of the initial bundle and mounted when
// the visitor nears it.
const Immersive3DWorld = dynamic(
  () => import('@/components/ui/Immersive3DWorld').then((m) => m.Immersive3DWorld),
  { ssr: false }
)

// Only the two releases confirmed against beacons.ai/abxpression. This used
// to also list "Abundance & Balance EP," "Xpress Lyfe Vol. 1," "The Write
// Path 2," and a "Weekly Drop Series" -- none of which exist on the real
// beacons page, along with invented stream counts and an "iTunes Top 20"
// claim. Trimmed to what's verified rather than guessing at a fuller
// discography. Add real entries back here once they're confirmed.
const contentDrops = [
  {
    id: 'drop-1',
    title: 'Purple Lamborghini',
    type: 'Single',
    color: 'from-purple-900 via-pink-700 to-red-900',
    links: { spotify: 'https://open.spotify.com/album/1OAbzTtrpfYyYao80Go9h7', soundcloud: 'https://soundcloud.com/user-497001632' },
    description: 'Heavy 808s, melodic hook, anthem energy.',
  },
  {
    id: 'drop-2',
    title: 'Special Occasion ft. DisgoFeva',
    type: 'Single',
    color: 'from-amber-800 via-amber-600 to-orange-800',
    links: { spotify: 'https://open.spotify.com/track/19fgvyjawsIcHQYrHcebkY', soundcloud: 'https://soundcloud.com/user-497001632' },
    description: 'Smooth collab with DisgoFeva. Melodic trap vibes, late-night drive energy.',
  },
]

export function ContentHub() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.drop-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', delay: i * 0.08,
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hub"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="hub-heading"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-ab-purple/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        <ScrollReveal y={40} className="mb-16 text-center" id="hub-heading">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
            The Vault
          </span>
          <TextReveal as="h2" className="text-display font-bold text-white mb-4">
            The Vault
          </TextReveal>
          <p className="body-lg text-ab-white/60 max-w-2xl mx-auto">
            Current drops, straight from the catalog.
          </p>
        </ScrollReveal>

        <ScrollReveal stagger={0.08} y={30}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {contentDrops.map((drop) => (
              <a
                key={drop.id}
                href={drop.links.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="drop-card group relative glass-gold rounded-3xl overflow-hidden"
                aria-label={`Listen to ${drop.title} on Spotify`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${drop.color} transition-transform duration-700 group-hover:scale-110`} />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 text-xs font-medium bg-black/80 backdrop-blur text-ab-gold rounded">{drop.type}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-white mb-1 group-hover:text-ab-gold transition-colors line-clamp-1">{drop.title}</h3>
                  <p className="text-ab-white/60 text-sm line-clamp-2">{drop.description}</p>
                </div>
              </a>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal y={40} className="mt-24">
          <WhenVisible minHeight={520}>
            <div className="h-[460px] md:h-[560px] rounded-3xl overflow-hidden glass-gold relative">
              <Immersive3DWorld />
            </div>
          </WhenVisible>
        </ScrollReveal>
      </div>
    </section>
  )
}
