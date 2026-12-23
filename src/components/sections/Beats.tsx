'use client'

import { useRef, useEffect, useState, useMemo } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { StemVault } from '@/components/sections/StemVault'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

// Generate 200+ beats for catalog feel
const genres = [
  'Trap', 'Melodic Trap', 'Drill', 'West Coast', 'Boom Bap', 'R&B', 
  'Lo-Fi', 'Plugg', 'Jersey Club', 'Phonk', 'Dark Trap', 'Chill Trap',
  'Afrobeats', 'Reggaeton', 'Pop', 'Hyperpop', 'Cloud Rap', 'G-Funk'
]

const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const modes = ['Major', 'Minor']

// Deterministic PRNG (mulberry32) seeded per-beat, not Math.random(). This
// module-level catalog runs once during SSR and again during the client's
// initial render for hydration -- Math.random() gave each pass a different
// sequence, so titles/genres/bpm/etc. disagreed between server and client
// markup. That's a hydration mismatch (React regenerates the whole
// mismatched subtree on the client), and it was the actual cause of the
// catalog area going blank/dead in production. A seeded PRNG produces the
// exact same "random-looking" values every time, on server and client alike.
function mulberry32(seed: number) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function generateBeats(count: number) {
  const beats = []
  const adjectives = ['Midnight', 'Golden', 'Dark', 'Neon', 'Frozen', 'Electric', 'Velvet', 'Crystal', 'Shadow', 'Solar', 'Lunar', 'Cosmic', 'Urban', 'Savage', 'Divine', 'Raw', 'Pure', 'Heavy', 'Light', 'Deep']
  const nouns = ['Drive', 'Hour', 'Story', 'Sergeant', 'Nights', 'Flow', 'Dream', 'Vision', 'Mission', 'Session', 'Vibe', 'Zone', 'State', 'Mode', 'Phase', 'Wave', 'Pulse', 'Beat', 'Groove', 'Rhythm']

  for (let i = 0; i < count; i++) {
    const rand = mulberry32(i + 1)
    const genre = genres[Math.floor(rand() * genres.length)]
    const bpm = genre === 'Trap' || genre === 'Melodic Trap' || genre === 'Drill' || genre === 'Dark Trap' || genre === 'Phonk' 
      ? 130 + Math.floor(rand() * 30)
      : genre === 'Boom Bap' || genre === 'Lo-Fi' || genre === 'Chill Trap'
        ? 75 + Math.floor(rand() * 25)
        : genre === 'West Coast' || genre === 'G-Funk'
          ? 90 + Math.floor(rand() * 15)
          : 100 + Math.floor(rand() * 40)
    
    const key = keys[Math.floor(rand() * keys.length)]
    const mode = modes[Math.floor(rand() * modes.length)]
    const leasePrice = 20 + Math.floor(rand() * 40)
    const exclusivePrice = 150 + Math.floor(rand() * 350)
    
    beats.push({
      id: `beat-${i + 1}`,
      title: `${adjectives[Math.floor(rand() * adjectives.length)]} ${nouns[Math.floor(rand() * nouns.length)]}`,
      genre,
      bpm,
      key: `${key} ${mode}`,
      leasePrice: `$${leasePrice}`,
      exclusivePrice: `$${exclusivePrice}`,
      demo: `/demos/beat-${(i % 20) + 1}.mp3`,
      tags: [genre, ...(rand() > 0.5 ? ['Exclusive Available'] : [])],
      featured: rand() < 0.05,
      plays: Math.floor(rand() * 50000),
    })
  }
  return beats
}

const allBeats = generateBeats(200)

const genresList = ['All', ...genres.sort()]

const licensing = [
  { name: 'Basic Lease', price: '$25', features: ['MP3 + WAV', '5,000 streams', '1 music video', 'Non-exclusive', 'Credit required'], featured: false },
  { name: 'Premium Lease', price: '$50', features: ['Trackouts/Stems', '50,000 streams', 'Unlimited videos', 'Non-exclusive', 'Credit required', 'Radio play'], featured: true },
  { name: 'Unlimited Lease', price: '$100', features: ['Trackouts/Stems', 'Unlimited streams', 'Unlimited everything', 'Non-exclusive', 'No credit required', 'Sync licensing'], featured: false },
  { name: 'Exclusive Rights', price: '$300', features: ['Full ownership', 'Unlimited everything', 'Exclusive worldwide', 'No credit required', 'Full sync rights', 'Copyright transfer'], featured: false },
]

export function Beats() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeGenre, setActiveGenre] = useState('All')
  const [activeTab, setActiveTab] = useState<'catalog' | 'packs'>('catalog')
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'price-low' | 'price-high'>('newest')
  const audioRef = useRef<HTMLAudioElement>(null)
  const [showPlayer, setShowPlayer] = useState(false)
  const [currentBeat, setCurrentBeat] = useState<typeof allBeats[0] | null>(null)

  const filteredBeats = useMemo(() => {
    let beats = allBeats.filter(b => activeGenre === 'All' || b.genre === activeGenre)
    
    switch (sortBy) {
      case 'popular':
        return [...beats].sort((a, b) => b.plays - a.plays)
      case 'price-low':
        return [...beats].sort((a, b) => parseInt(a.leasePrice.replace('$', '')) - parseInt(b.leasePrice.replace('$', '')))
      case 'price-high':
        return [...beats].sort((a, b) => parseInt(b.leasePrice.replace('$', '')) - parseInt(a.leasePrice.replace('$', '')))
      default:
        return beats
    }
  }, [activeGenre, sortBy])

  const handlePlay = (beat: typeof allBeats[0]) => {
    if (audioRef.current) {
      if (playingId === beat.id && !audioRef.current.paused) {
        audioRef.current.pause()
        setPlayingId(null)
      } else {
        audioRef.current.src = beat.demo
        audioRef.current.play()
        setPlayingId(beat.id)
        setCurrentBeat(beat)
        setShowPlayer(true)
      }
    }
  }

  const handleAddToCart = (beat: typeof allBeats[0], license: string) => {
    // In real app, this would add to cart
    console.log('Add to cart:', beat.title, license)
    alert(`Added "${beat.title}" (${license}) to cart!`)
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.fromTo('.genre-filter',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.03,
          scrollTrigger: { trigger: '.filters-bar', start: 'top 85%', toggleActions: 'play none none reverse' }
        }
      )

      gsap.utils.toArray('.beat-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: i * 0.02,
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' }
          }
        )
      })

      gsap.utils.toArray('.pack-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out', delay: i * 0.05,
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play()
      } else {
        audioRef.current.pause()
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
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Header */}
        <ScrollReveal y={40} className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
                Beat Store
              </span>
              <h2 id="beats-heading" className="text-display font-bold text-white mb-4">
                {filteredBeats.length}+ Beats in the Vault
              </h2>
              <p className="body-lg text-ab-white/60 max-w-2xl">
                12+ years crafting sounds. Every track mixed & mastered for radio-ready quality. Lease or own exclusive rights.
              </p>
            </div>
            <MagneticButton variant="outline" href="https://beatstars.com/abundantbeatzz" target="_blank" rel="noopener noreferrer">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 15H6.5c-.83 0-1.5-.67-1.5-1.5v-4c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v4c0 .83-.67 1.5-1.5 1.5z"/></svg>
              Full Catalog on BeatStars
            </MagneticButton>
          </div>
        </ScrollReveal>

        {/* Filters Bar */}
        <ScrollReveal y={30} className="mb-8">
          <div className="filters-bar flex flex-wrap gap-3 mb-6" role="group" aria-label="Genre filters">
            {genresList.map((genre) => (
              <button
                key={genre}
                role="tab"
                aria-selected={activeGenre === genre}
                onClick={() => setActiveGenre(genre)}
                className={`genre-filter px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activeGenre === genre
                    ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                    : 'bg-ab-dark-gray text-ab-white/60 hover:text-white hover:bg-ab-white/5 border border-ab-white/10'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* Sort + Stats */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-ab-white/60">
            <div className="flex items-center gap-4">
              <span>{filteredBeats.length} beats</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-1.5 bg-ab-dark-gray border border-ab-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-ab-gold"
                aria-label="Sort beats"
              >
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </ScrollReveal>

        {/* Beat Catalog Grid */}
        <ScrollReveal stagger={0.02} y={30}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4" role="list" aria-label="Beat catalog">
            {filteredBeats.map((beat, i) => (
              <article
                key={beat.id}
                className="beat-card group relative glass-gold/50 rounded-2xl p-4 transition-all duration-300 hover:bg-ab-gold/5 hover:border-ab-gold/20 border border-transparent cursor-pointer"
                role="listitem"
              >
                {/* Cover / Play Area */}
                <div className="relative aspect-square overflow-hidden rounded-xl mb-3">
                  <div className={`absolute inset-0 bg-gradient-to-br ${['from-purple-900 via-pink-700 to-red-900', 'from-teal-900 via-emerald-700 to-cyan-900', 'from-purple-900 via-purple-700 to-pink-900', 'from-red-900 via-red-700 to-orange-900', 'from-amber-900 via-yellow-700 to-orange-900', 'from-gray-900 via-gray-700 to-gray-900'][i % 6]} group-hover:scale-105 transition-transform duration-500`} />
                  <div className="absolute inset-0 bg-black/30" />
                  
                  {/* Play Button Overlay */}
                  <button
                    onClick={(e) => { e.stopPropagation(); handlePlay(beat) }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-label={playingId === beat.id ? `Pause ${beat.title}` : `Play ${beat.title}`}
                  >
                    <div className="w-16 h-16 rounded-full bg-ab-gold/90 backdrop-blur flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      {playingId === beat.id ? (
                        <svg className="w-8 h-8 text-ab-black ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                      ) : (
                        <svg className="w-8 h-8 text-ab-black ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      )}
                    </div>
                  </button>

                  {/* Featured Badge */}
                  {beat.featured && (
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-1 text-xs font-bold bg-ab-gold text-ab-black rounded-full">Featured</span>
                    </div>
                  )}

                  {/* Genre Tag */}
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 text-xs font-medium bg-black/70 backdrop-blur rounded-full text-ab-gold">{beat.genre}</span>
                  </div>

                  {/* Exclusive Badge */}
                  {beat.tags.includes('Exclusive Available') && (
                    <div className="absolute bottom-2 left-2">
                      <span className="px-2 py-1 text-xs font-bold bg-ab-teal/90 text-white rounded-full">Exclusive</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h4 className="font-bold text-white group-hover:text-ab-gold transition-colors line-clamp-1">{beat.title}</h4>
                  <p className="text-xs text-ab-white/50 capitalize">{beat.genre}</p>
                  
                  <div className="flex items-center gap-3 text-xs text-ab-white/50 flex-wrap">
                    <span className="flex items-center gap-1 font-mono text-ab-gold">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      {beat.bpm} BPM
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      {beat.key}
                    </span>
                    <span className="flex items-center gap-1 text-ab-white/60">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                      {beat.plays.toLocaleString()}
                    </span>
                  </div>

                  {/* Pricing & Actions */}
                  <div className="pt-2 border-t border-ab-white/10 flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-ab-white/40">Lease</span>
                      <span className="font-bold text-white">{beat.leasePrice}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-ab-white/40">Exclusive</span>
                      <span className="font-bold text-ab-gold">{beat.exclusivePrice}</span>
                    </div>
                    <div className="flex gap-1">
                      <MagneticButton 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleAddToCart(beat, 'Basic Lease')}
                        aria-label={`Add ${beat.title} Basic Lease to cart`}
                        className="px-2 py-1 text-xs"
                      >
                        Lease
                      </MagneticButton>
                      <MagneticButton 
                        size="sm" 
                        variant="gold" 
                        onClick={() => handleAddToCart(beat, 'Exclusive Rights')}
                        aria-label={`Buy ${beat.title} Exclusive Rights`}
                        className="px-2 py-1 text-xs"
                      >
                        Buy
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>

        {/* Load More */}
        {filteredBeats.length > 50 && (
          <ScrollReveal y={30} className="mt-12 text-center">
            <MagneticButton variant="outline" size="lg" onClick={() => {}}>
              Load More Beats ({filteredBeats.length - 50} remaining)
            </MagneticButton>
          </ScrollReveal>
        )}

        {/* Beat Packs Section */}
        <ScrollReveal y={40} className="mt-24 pt-16 border-t border-ab-white/10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-heading font-bold text-white">Beat Packs & Bundles</h3>
            <MagneticButton variant="ghost" href="https://beatstars.com/abundantbeatzz" target="_blank" rel="noopener noreferrer">
              View All Packs
            </MagneticButton>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Melodic Trap Essentials', desc: '50 premium melodic trap loops & one-shots', price: '$39', original: '$79', beats: 50, color: 'from-purple-900 via-pink-700 to-red-900', tags: ['Melodic', 'Trap', 'Loops', 'One-Shots'] },
              { name: 'West Coast Vibes', desc: '40 classic West Coast style beats', price: '$29', original: '$59', beats: 40, color: 'from-teal-900 via-emerald-700 to-cyan-900', tags: ['West Coast', 'G-Funk', 'Chill'] },
              { name: 'Dark Drill Arsenal', desc: '60 hard-hitting UK/NY drill beats', price: '$49', original: '$99', beats: 60, color: 'from-red-900 via-red-700 to-orange-900', tags: ['Drill', 'UK', 'NY'] },
              { name: 'R&B Soul Collection', desc: '35 smooth R&B/Soul beats', price: '$34', original: '$69', beats: 35, color: 'from-pink-900 via-rose-700 to-red-900', tags: ['R&B', 'Soul', 'Live Feel'] },
              { name: 'Golden Era Boom Bap', desc: '45 authentic 90s boom bap beats', price: '$29', original: '$59', beats: 45, color: 'from-amber-900 via-yellow-700 to-orange-900', tags: ['Boom Bap', '90s', 'Dusty'] },
              { name: 'Type Beat Bundle (100)', desc: '100 beats across 10 styles', price: '$99', original: '$299', beats: 100, color: 'from-gray-900 via-gray-700 to-gray-900', tags: ['Bundle', 'Type Beats', 'Best Value'] },
            ].map((pack) => (
              <article key={pack.name} className="pack-card group relative glass-gold rounded-3xl overflow-hidden cursor-pointer">
                <div className="relative aspect-video overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${pack.color} transition-transform duration-700 group-hover:scale-110`} />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <MagneticButton size="lg" variant="gold" className="pointer-events-auto">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </MagneticButton>
                  </div>
                  <div className="absolute top-4 left-4 right-4 flex justify-between">
                    <span className="px-3 py-1 text-xs font-medium bg-black/70 backdrop-blur rounded-full text-ab-gold">{pack.tags[0]}</span>
                    <span className="px-3 py-1 text-xs font-medium bg-black/70 backdrop-blur rounded-full text-ab-white/80">{pack.beats} Beats</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                    <span className="text-sm text-ab-white/70">WAV + MIDI + STEMS</span>
                    <span className="text-lg font-bold text-ab-gold">{pack.price} <span className="text-sm font-normal text-ab-white/50 line-through">{pack.original}</span></span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-ab-gold transition-colors">{pack.name}</h3>
                  <p className="text-ab-white/60 text-sm mb-4 line-clamp-2">{pack.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pack.tags.slice(1).map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs bg-ab-gold/10 text-ab-gold/80 border border-ab-gold/20 rounded-full">{tag}</span>
                    ))}
                  </div>
                  <MagneticButton variant="gold" size="md" className="w-full" href="https://beatstars.com/abundantbeatzz" target="_blank" rel="noopener noreferrer">
                    Get Pack
                  </MagneticButton>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>

        {/* Licensing */}
        <ScrollReveal y={40} className="mt-24 pt-16 border-t border-ab-white/10">
          <h3 className="text-heading font-bold text-white text-center mb-10">Licensing Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {licensing.map((license) => (
              <article
                key={license.name}
                className={`relative glass-gold rounded-3xl p-8 transition-all duration-500 ${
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
                      <svg className="w-5 h-5 text-ab-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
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

      <StemVault />

      {/* Sticky Player */}
      {(showPlayer || playingId) && currentBeat && (
        <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up bg-ab-black/95 backdrop-blur-xl border-t border-ab-gold/30">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-purple-900 via-pink-700 to-red-900" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-white truncate">{currentBeat.title}</h4>
                  <p className="text-xs text-ab-white/50 capitalize">{currentBeat.genre}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-ab-white/60 hidden sm:flex">
                  <span className="font-mono text-ab-gold">{currentBeat.bpm} BPM</span>
                  <span>•</span>
                  <span>{currentBeat.key}</span>
                </div>
                <button
                  onClick={handlePlayPause}
                  className="w-12 h-12 rounded-full bg-ab-gold flex items-center justify-center text-ab-black hover:bg-ab-gold-light transition-colors"
                  aria-label={playingId === currentBeat.id ? 'Pause' : 'Play'}
                >
                  {playingId === currentBeat.id ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                  ) : (
                    <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>
                <button
                  onClick={() => { setShowPlayer(false); setPlayingId(null); if (audioRef.current) audioRef.current.pause() }}
                  className="p-2 text-ab-white/50 hover:text-white transition-colors"
                  aria-label="Close player"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <audio ref={audioRef} preload="metadata" onEnded={() => setPlayingId(null)} />
    </section>
  )
}