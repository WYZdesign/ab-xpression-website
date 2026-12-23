'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { useTilt } from '@/hooks/useTilt'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

const beatPacks = [
  {
    id: 'melodic-trap',
    name: 'Melodic Trap Essentials',
    desc: '50 premium melodic trap loops & one-shots. Dark, emotional, radio-ready.',
    price: '$39',
    originalPrice: '$79',
    tags: ['Melodic', 'Trap', 'Loops', 'One-Shots'],
    color: 'from-purple-900 via-purple-700 to-pink-900',
    accent: 'ab-purple',
    cover: '/beats/melodic-trap.jpg',
    bpm: '130-150',
    key: 'Various',
    format: 'WAV + MIDI',
    demo: '/demos/melodic-trap.mp3',
  },
  {
    id: 'west-coast',
    name: 'West Coast Vibes',
    desc: '40 classic West Coast style beats. G-funk bass, smooth synths, laid-back grooves.',
    price: '$29',
    originalPrice: '$59',
    tags: ['West Coast', 'G-Funk', 'Chill', 'Sample-Free'],
    color: 'from-teal-900 via-emerald-700 to-cyan-900',
    accent: 'ab-teal',
    cover: '/beats/west-coast.jpg',
    bpm: '90-100',
    key: 'Various',
    format: 'WAV + STEMS',
    demo: '/demos/west-coast.mp3',
  },
  {
    id: 'drill-dark',
    name: 'Dark Drill Arsenal',
    desc: '60 hard-hitting UK/NY drill beats. Sliding 808s, menacing melodies, aggressive energy.',
    price: '$49',
    originalPrice: '$99',
    tags: ['Drill', 'UK', 'NY', 'Aggressive'],
    color: 'from-red-900 via-red-700 to-orange-900',
    accent: 'ab-gold',
    cover: '/beats/drill-dark.jpg',
    bpm: '140-150',
    key: 'Various',
    format: 'WAV + MIDI + STEMS',
    demo: '/demos/drill-dark.mp3',
  },
  {
    id: 'rnb-soul',
    name: 'R&B Soul Collection',
    desc: '35 smooth R&B/Soul beats. Live instrumentation feel, emotional chord progressions.',
    price: '$34',
    originalPrice: '$69',
    tags: ['R&B', 'Soul', 'Live Feel', 'Chord Progressions'],
    color: 'from-pink-900 via-rose-700 to-red-900',
    accent: 'ab-purple',
    cover: '/beats/rnb-soul.jpg',
    bpm: '70-90',
    key: 'Various',
    format: 'WAV + MIDI',
    demo: '/demos/rnb-soul.mp3',
  },
  {
    id: 'boom-bap',
    name: 'Golden Era Boom Bap',
    desc: '45 authentic 90s boom bap beats. Dusty samples, hard drums, nostalgic vibes only.',
    price: '$29',
    originalPrice: '$59',
    tags: ['Boom Bap', '90s', 'Dusty', 'Sample-Based'],
    color: 'from-amber-900 via-yellow-700 to-orange-900',
    accent: 'ab-gold',
    cover: '/beats/boom-bap.jpg',
    bpm: '85-95',
    key: 'Various',
    format: 'WAV + STEMS',
    demo: '/demos/boom-bap.mp3',
  },
  {
    id: 'type-beats',
    name: 'Type Beat Bundle (100)',
    desc: '100 beats across 10 styles. Drake, Travis, Kendrick, Future, Metro type beats.',
    price: '$99',
    originalPrice: '$299',
    tags: ['Bundle', 'Type Beats', 'Variety', 'Best Value'],
    color: 'from-gray-900 via-gray-700 to-gray-900',
    accent: 'ab-teal',
    cover: '/beats/type-beats.jpg',
    bpm: 'Various',
    key: 'Various',
    format: 'WAV + MIDI + STEMS',
    demo: '/demos/type-beats.mp3',
  },
]

// Pulled out of the render loop -- useTilt is a hook, so it can't be
// called inside Array.map's callback (see the identical note in Music.tsx).
function BeatPackCard({ pack, onOpen }: { pack: (typeof beatPacks)[number]; onOpen: () => void }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLElement>(7)
  return (
    <article
      ref={ref}
      className="beat-pack-card group relative glass-gold rounded-3xl overflow-hidden cursor-pointer will-change-transform"
      onClick={onOpen}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      aria-label={`View ${pack.name} beat pack`}
    >
      <div className="relative aspect-video overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${pack.color} transition-transform duration-700 group-hover:scale-110`} />
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <MagneticButton size="lg" variant="gold" className="pointer-events-auto" onClick={(e) => e.stopPropagation()}>
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </MagneticButton>
        </div>
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <span className="px-3 py-1 text-xs font-medium bg-black/70 backdrop-blur rounded-full text-ab-gold">{pack.tags[0]}</span>
          <span className="px-3 py-1 text-xs font-medium bg-black/70 backdrop-blur rounded-full text-ab-white/80">{pack.bpm} BPM</span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between">
          <span className="text-sm text-ab-white/70">{pack.format}</span>
          <span className="text-lg font-bold text-ab-gold">{pack.price} <span className="text-sm font-normal text-ab-white/50 line-through">{pack.originalPrice}</span></span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-ab-gold transition-colors">{pack.name}</h3>
        <p className="text-ab-white/60 text-sm mb-4 line-clamp-2">{pack.desc}</p>
        <div className="flex flex-wrap gap-2">
          {pack.tags.slice(1).map((tag) => (
            <span key={tag} className="px-2 py-1 text-xs bg-ab-gold/10 text-ab-gold/80 border border-ab-gold/20 rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

const singleBeats = [
  { title: 'Midnight Drive', genre: 'Chill Trap', bpm: 140, key: 'F# Minor', price: '$25', lease: '$25', exclusive: '$250', demo: '/demos/midnight-drive.mp3' },
  { title: 'Golden Hour', genre: 'Melodic Trap', bpm: 150, key: 'C Minor', price: '$30', lease: '$30', exclusive: '$300', demo: '/demos/golden-hour.mp3' },
  { title: 'Westside Story', genre: 'West Coast', bpm: 95, key: 'G Major', price: '$25', lease: '$25', exclusive: '$200', demo: '/demos/westside-story.mp3' },
  { title: 'Drill Sergeant', genre: 'UK Drill', bpm: 142, key: 'D Minor', price: '$35', lease: '$35', exclusive: '$350', demo: '/demos/drill-sergeant.mp3' },
  { title: 'Soulful Nights', genre: 'R&B', bpm: 78, key: 'A Major', price: '$25', lease: '$25', exclusive: '$250', demo: '/demos/soulful-nights.mp3' },
  { title: '94 Flow', genre: 'Boom Bap', bpm: 92, key: 'E Minor', price: '$20', lease: '$20', exclusive: '$150', demo: '/demos/94-flow.mp3' },
]

const licensing = [
  { name: 'Basic Lease', price: '$20-35', features: ['MP3 + WAV', '5,000 streams', '1 music video', 'Non-exclusive', 'Credit required'], featured: false },
  { name: 'Premium Lease', price: '$40-60', features: ['Trackouts/Stems', '50,000 streams', 'Unlimited videos', 'Non-exclusive', 'Credit required', 'Radio play'], featured: true },
  { name: 'Unlimited Lease', price: '$80-120', features: ['Trackouts/Stems', 'Unlimited streams', 'Unlimited everything', 'Non-exclusive', 'No credit required', 'Sync licensing'], featured: false },
  { name: 'Exclusive Rights', price: '$150-500', features: ['Full ownership', 'Unlimited everything', 'Exclusive worldwide', 'No credit required', 'Full sync rights', 'Copyright transfer'], featured: false },
]

export function Beats() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activePack, setActivePack] = useState<typeof beatPacks[0] | null>(null)
  const [activeTab, setActiveTab] = useState<'packs' | 'singles'>('packs')
  const [playingDemo, setPlayingDemo] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Tab entrance
      gsap.fromTo('.tab-button',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.tabs-container',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Pack cards
      gsap.utils.toArray('.beat-pack-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Single beats
      gsap.utils.toArray('.single-beat-row').forEach((row: any, i) => {
        gsap.fromTo(row,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            delay: i * 0.08,
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Licensing cards
      gsap.utils.toArray('.license-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.5)',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handlePlayDemo = (url: string) => {
    if (audioRef.current) {
      if (playingDemo === url && !audioRef.current.paused) {
        audioRef.current.pause()
        setPlayingDemo(null)
      } else {
        audioRef.current.src = url
        audioRef.current.play()
        setPlayingDemo(url)
      }
    }
  }

  return (
    <section 
      ref={sectionRef} 
      id="beats"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="beats-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-ab-purple/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-15" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Header */}
        <ScrollReveal y={40} className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
                Beat Store
              </span>
              <h2 id="beats-heading" className="text-display font-bold text-white">
                Premium Beats &amp; Packs
              </h2>
            </div>
            <MagneticButton variant="outline" href="https://beatstars.com/abundantbeatzz" target="_blank" rel="noopener noreferrer">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 15H6.5c-.83 0-1.5-.67-1.5-1.5v-4c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v4c0 .83-.67 1.5-1.5 1.5z"/></svg>
              Full Catalog on BeatStars
            </MagneticButton>
          </div>
          <p className="body-lg text-ab-white/60 max-w-2xl">
            12+ years crafting sounds. 500+ beats in the vault. Every track mixed & mastered 
            for radio-ready quality. Lease or own exclusive rights.
          </p>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal y={30} className="mb-12">
          <div className="tabs-container flex gap-2 bg-ab-dark-gray rounded-xl p-1" role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'packs'}
              aria-controls="packs-panel"
              id="packs-tab"
              onClick={() => setActiveTab('packs')}
              className={`tab-button flex-1 py-3 px-6 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'packs'
                  ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                  : 'text-ab-white/60 hover:text-white'
              }`}
            >
              Beat Packs
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'singles'}
              aria-controls="singles-panel"
              id="singles-tab"
              onClick={() => setActiveTab('singles')}
              className={`tab-button flex-1 py-3 px-6 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'singles'
                  ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                  : 'text-ab-white/60 hover:text-white'
              }`}
            >
              Single Beats
            </button>
          </div>
        </ScrollReveal>

        {/* Beat Packs */}
        {activeTab === 'packs' && (
          <ScrollReveal stagger={0.1} y={30} id="packs-panel" role="tabpanel" aria-labelledby="packs-tab">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {beatPacks.map((pack) => (
                <BeatPackCard key={pack.id} pack={pack} onOpen={() => setActivePack(pack)} />
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Single Beats */}
        {activeTab === 'singles' && (
          <ScrollReveal stagger={0.08} y={30} id="singles-panel" role="tabpanel" aria-labelledby="singles-tab">
            <div className="space-y-4">
              <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-3 bg-ab-dark-gray/50 rounded-xl mb-4 text-xs font-medium text-ab-white/50 uppercase tracking-wider">
                <div className="col-span-3">Title</div>
                <div className="col-span-2">Genre</div>
                <div className="col-span-1">BPM</div>
                <div className="col-span-1">Key</div>
                <div className="col-span-2">Lease</div>
                <div className="col-span-2">Exclusive</div>
                <div className="col-span-1">Action</div>
              </div>
              {singleBeats.map((beat, i) => (
                <div key={beat.title} className="single-beat-row group glass-gold/50 rounded-xl p-4 transition-all duration-300 hover:bg-ab-gold/5 hover:border-ab-gold/20 border border-transparent">
                  <div className="md:grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-3">
                      <h4 className="font-medium text-white group-hover:text-ab-gold transition-colors">{beat.title}</h4>
                      <p className="text-xs text-ab-white/50">{beat.genre}</p>
                    </div>
                    <div className="hidden md:col-span-2 text-sm text-ab-white/60">{beat.genre}</div>
                    <div className="hidden md:col-span-1 text-sm font-mono text-ab-gold">{beat.bpm}</div>
                    <div className="hidden md:col-span-1 text-sm text-ab-white/60">{beat.key}</div>
                    <div className="hidden md:col-span-2 text-sm font-medium text-white">{beat.lease}</div>
                    <div className="hidden md:col-span-2 text-sm text-ab-gold">{beat.exclusive}</div>
                    <div className="col-span-1 md:col-span-1 flex justify-end">
                      <MagneticButton size="sm" variant="outline" onClick={() => handlePlayDemo(beat.demo)} aria-label={playingDemo === beat.demo ? `Pause ${beat.title}` : `Play ${beat.title}`}>
                        {playingDemo === beat.demo ? (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                        ) : (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        )}
                      </MagneticButton>
                    </div>
                  </div>
                  <div className="md:hidden mt-3 flex items-center justify-between pt-3 border-t border-ab-white/10">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="font-mono text-ab-gold">{beat.bpm} BPM</span>
                      <span className="text-ab-white/60">{beat.key}</span>
                      <span className="font-medium text-white">{beat.lease}</span>
                      <span className="text-ab-gold">{beat.exclusive}</span>
                    </div>
                    <MagneticButton size="sm" variant="outline" onClick={() => handlePlayDemo(beat.demo)} aria-label={playingDemo === beat.demo ? `Pause ${beat.title}` : `Play ${beat.title}`}>
                      {playingDemo === beat.demo ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                      ) : (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      )}
                    </MagneticButton>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Licensing */}
        <ScrollReveal y={40} className="mt-24">
          <h3 className="text-heading font-bold text-white text-center mb-10">Licensing Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {licensing.map((license) => (
              <article
                key={license.name}
                className={`license-card relative glass-gold rounded-3xl p-8 transition-all duration-500 ${
                  license.featured ? 'border-2 border-ab-gold scale-105 z-10' : 'border border-ab-white/10 hover:border-ab-gold/30'
                }`}
              >
                {license.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black text-xs font-bold rounded-full">
                    Most Popular
                  </div>
                )}
                <h4 className="text-xl font-bold text-white mb-2">{license.name}</h4>
                <div className="text-3xl font-bold text-ab-gold mb-6">{license.price}</div>
                <ul className="space-y-3 mb-8">
                  {license.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-ab-white/70 text-sm">
                      <svg className="w-5 h-5 text-ab-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <MagneticButton 
                  variant={license.featured ? 'gold' : 'outline'} 
                  className="w-full"
                  href="#contact"
                  aria-label={`Get ${license.name} license`}
                >
                  {license.featured ? 'Get This License' : 'Choose This'}
                </MagneticButton>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Pack Modal */}
      {activePack && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pack-title"
          onClick={() => setActivePack(null)}
        >
          <div 
            className="relative glass-gold rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center text-white hover:text-ab-gold transition-colors"
              onClick={() => setActivePack(null)}
              aria-label="Close pack details"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>

            <div className="aspect-video rounded-2xl overflow-hidden mb-6">
              <div className={`absolute inset-0 bg-gradient-to-br ${activePack.color}`} />
            </div>

            <span className="text-xs font-medium text-ab-gold tracking-widest uppercase">Beat Pack</span>
            <h2 id="pack-title" className="text-3xl font-bold text-white mt-2">{activePack.name}</h2>
            <p className="text-ab-white/60 mt-1">{activePack.bpm} BPM • {activePack.key} • {activePack.format}</p>
            <p className="text-ab-white/70 mt-4 leading-relaxed">{activePack.desc}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {activePack.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 text-sm bg-ab-gold/10 text-ab-gold border border-ab-gold/20 rounded-full">{tag}</span>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              <MagneticButton variant="gold" size="lg" href="https://beatstars.com/abundantbeatzz" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 15H6.5c-.83 0-1.5-.67-1.5-1.5v-4c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v4c0 .83-.67 1.5-1.5 1.5z"/></svg>
                Buy on BeatStars
              </MagneticButton>
              <MagneticButton variant="outline" size="lg" href="#contact" aria-label="Inquire about exclusive rights">
                Inquire Exclusive
              </MagneticButton>
            </div>
          </div>
        </div>
      )}

      <audio ref={audioRef} preload="metadata" onEnded={() => setPlayingDemo(null)} />
    </section>
  )
}