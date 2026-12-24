'use client'

import { useRef, useEffect, useState, useMemo } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

const BEATSTARS_URL = 'https://www.beatstars.com/abundantbeatzz'
// Small page size keeps the catalog to two short rows on desktop / four on
// mobile instead of a long waterfall scroll.
const PAGE_SIZE = 8

// StemVault pulls in Three.js for its particle backdrop -- only load that
// chunk when the visitor actually opens the Stem Vault tab.
const StemVault = dynamic(
  () => import('@/components/sections/StemVault').then((m) => m.StemVault),
  {
    ssr: false,
    loading: () => (
      <div className="glass-gold rounded-3xl p-12 text-center text-ab-white/40 text-sm font-mono">
        Loading Stem Vault...
      </div>
    ),
  }
)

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
      tags: [genre, ...(rand() > 0.5 ? ['Exclusive Available'] : [])],
      featured: rand() < 0.05,
    })
  }
  return beats
}

const allBeats = generateBeats(200)

// No "All" bucket: visitors always pick a specific category, so the catalog
// never dumps all 200 generated beats into one long waterfall scroll.
const genresList = Array.from(new Set(genres))

const licensing = [
  { name: 'Basic Lease', price: '$25', features: ['MP3 + WAV', '5,000 streams', '1 music video', 'Non-exclusive', 'Credit required'], featured: false },
  { name: 'Premium Lease', price: '$50', features: ['Trackouts/Stems', '50,000 streams', 'Unlimited videos', 'Non-exclusive', 'Credit required', 'Radio play'], featured: true },
  { name: 'Unlimited Lease', price: '$100', features: ['Trackouts/Stems', 'Unlimited streams', 'Unlimited everything', 'Non-exclusive', 'No credit required', 'Sync licensing'], featured: false },
  { name: 'Exclusive Rights', price: '$300', features: ['Full ownership', 'Unlimited everything', 'Exclusive worldwide', 'No credit required', 'Full sync rights', 'Copyright transfer'], featured: false },
]

const packs = [
  { name: 'Melodic Trap Essentials', desc: '50 premium melodic trap loops & one-shots', price: '$39', original: '$79', beats: 50, color: 'from-purple-900 via-pink-700 to-red-900', tags: ['Melodic', 'Trap', 'Loops', 'One-Shots'] },
  { name: 'West Coast Vibes', desc: '40 classic West Coast style beats', price: '$29', original: '$59', beats: 40, color: 'from-teal-900 via-emerald-700 to-cyan-900', tags: ['West Coast', 'G-Funk', 'Chill'] },
  { name: 'Dark Drill Arsenal', desc: '60 hard-hitting UK/NY drill beats', price: '$49', original: '$99', beats: 60, color: 'from-red-900 via-red-700 to-orange-900', tags: ['Drill', 'UK', 'NY'] },
  { name: 'R&B Soul Collection', desc: '35 smooth R&B/Soul beats', price: '$34', original: '$69', beats: 35, color: 'from-pink-900 via-rose-700 to-red-900', tags: ['R&B', 'Soul', 'Live Feel'] },
  { name: 'Golden Era Boom Bap', desc: '45 authentic 90s boom bap beats', price: '$29', original: '$59', beats: 45, color: 'from-amber-900 via-yellow-700 to-orange-900', tags: ['Boom Bap', '90s', 'Dusty'] },
  { name: 'Type Beat Bundle (100)', desc: '100 beats across 10 styles', price: '$99', original: '$299', beats: 100, color: 'from-gray-900 via-gray-700 to-gray-900', tags: ['Bundle', 'Type Beats', 'Best Value'] },
]

type BeatsTab = 'catalog' | 'packs' | 'licensing' | 'stems'

const TABS: { id: BeatsTab; label: string }[] = [
  { id: 'catalog', label: 'Beat Catalog' },
  { id: 'packs', label: 'Packs & Bundles' },
  { id: 'licensing', label: 'Licensing' },
  { id: 'stems', label: 'Stem Vault' },
]

export function Beats() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeGenre, setActiveGenre] = useState(genresList[0])
  const [activeTab, setActiveTab] = useState<BeatsTab>('catalog')
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'price-low' | 'price-high'>('newest')
  const [page, setPage] = useState(0)

  const filteredBeats = useMemo(() => {
    const beats = allBeats.filter(b => b.genre === activeGenre)
    switch (sortBy) {
      case 'popular':
        return [...beats].sort((a, b) => b.bpm - a.bpm)
      case 'price-low':
        return [...beats].sort((a, b) => parseInt(a.leasePrice.replace('$', '')) - parseInt(b.leasePrice.replace('$', '')))
      case 'price-high':
        return [...beats].sort((a, b) => parseInt(b.leasePrice.replace('$', '')) - parseInt(a.leasePrice.replace('$', '')))
      default:
        return beats
    }
  }, [activeGenre, sortBy])

  const pageCount = Math.max(1, Math.ceil(filteredBeats.length / PAGE_SIZE))

  // Reset to first page whenever the filtered/sorted result changes.
  useEffect(() => {
    setPage(0)
  }, [activeGenre, sortBy])

  // Guard against the current page falling out of range after filters change.
  useEffect(() => {
    setPage((p) => Math.min(p, pageCount - 1))
  }, [pageCount])

  const pageBeats = filteredBeats.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.beat-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 24, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', delay: Math.min(i, 8) * 0.03,
            scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none reverse' }
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [activeTab, page, activeGenre, sortBy])

  return (
    <section
      ref={sectionRef}
      className="relative bg-ab-black overflow-hidden"
      aria-labelledby="beats-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-ab-purple/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-24">
        {/* Header */}
        <ScrollReveal y={30} className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
                Beat Store
              </span>
              <h2 id="beats-heading" className="text-display font-bold text-white mb-3">
                500+ Beats Crafted
              </h2>
              <p className="body-lg text-ab-white/60 max-w-2xl">
                12+ years crafting sounds. Browse by category, license a beat, or dig into the Stem Vault.
              </p>
            </div>
            <MagneticButton variant="outline" href={BEATSTARS_URL} target="_blank" rel="noopener noreferrer">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 15H6.5c-.83 0-1.5-.67-1.5-1.5v-4c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v4c0 .83-.67 1.5-1.5 1.5z"/></svg>
              Full Catalog on BeatStars
            </MagneticButton>
          </div>
        </ScrollReveal>

        {/* Category Tabs -- keep the section compact by showing one category at a time */}
        <div className="no-scrollbar flex gap-2 bg-ab-dark-gray rounded-xl p-1 mb-8 overflow-x-auto" role="tablist" aria-label="Beat store categories">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              id={`beats-tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`beats-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[8.5rem] whitespace-nowrap px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                  : 'text-ab-white/60 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* CATALOG */}
        {activeTab === 'catalog' && (
          <div id="beats-panel-catalog" role="tabpanel" aria-labelledby="beats-tab-catalog">
            <ScrollReveal y={20} className="mb-6">
              {/* Genre chips: single horizontal scroll row instead of a huge wrapped block */}
              <div className="no-scrollbar flex gap-2 mb-4 overflow-x-auto pb-2 -mx-1 px-1" role="group" aria-label="Genre filters">
                {genresList.map((genre) => (
                  <button
                    key={genre}
                    role="tab"
                    aria-selected={activeGenre === genre}
                    onClick={() => setActiveGenre(genre)}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                      activeGenre === genre
                        ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                        : 'bg-ab-dark-gray text-ab-white/60 hover:text-white hover:bg-ab-white/5 border border-ab-white/10'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ab-white/60">
                <span className="font-mono text-xs">
                  Showing {filteredBeats.length === 0 ? 0 : page * PAGE_SIZE + 1}-{Math.min((page + 1) * PAGE_SIZE, filteredBeats.length)} of {filteredBeats.length} beats
                </span>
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
            </ScrollReveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4" role="list" aria-label="Beat catalog">
              {pageBeats.map((beat, i) => (
                <article
                  key={beat.id}
                  className="beat-card group relative glass-gold/50 rounded-2xl p-3 md:p-4 transition-all duration-300 hover:bg-ab-gold/5 hover:border-ab-gold/20 border border-transparent"
                  role="listitem"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl mb-3">
                    <div className={`absolute inset-0 bg-gradient-to-br ${['from-purple-900 via-pink-700 to-red-900', 'from-teal-900 via-emerald-700 to-cyan-900', 'from-purple-900 via-purple-700 to-pink-900', 'from-red-900 via-red-700 to-orange-900', 'from-amber-900 via-yellow-700 to-orange-900', 'from-gray-900 via-gray-700 to-gray-900'][i % 6]} group-hover:scale-105 transition-transform duration-500`} />
                    <div className="absolute inset-0 bg-black/30" />

                    {/* Preview opens the real BeatStars catalog (no fake local audio) */}
                    <a
                      href={BEATSTARS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
                      aria-label={`Preview ${beat.title} on BeatStars`}
                    >
                      <span className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-ab-gold/90 backdrop-blur flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 md:w-7 md:h-7 text-ab-black ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                      </span>
                    </a>

                    {beat.featured && (
                      <div className="absolute top-2 left-2 pointer-events-none">
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-ab-gold text-ab-black rounded-full">Featured</span>
                      </div>
                    )}
                    <div className="absolute top-2 right-2 pointer-events-none">
                      <span className="px-2 py-0.5 text-[10px] font-medium bg-black/70 backdrop-blur rounded-full text-ab-gold">{beat.genre}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-bold text-white text-sm md:text-base group-hover:text-ab-gold transition-colors truncate">{beat.title}</h4>
                    <div className="flex items-center gap-2 text-[11px] text-ab-white/50 flex-wrap">
                      <span className="font-mono text-ab-gold">{beat.bpm} BPM</span>
                      <span className="w-1 h-1 rounded-full bg-ab-white/20" aria-hidden="true" />
                      <span>{beat.key}</span>
                    </div>

                    <div className="pt-2 border-t border-ab-white/10 flex items-center justify-between gap-2">
                      <div className="flex flex-col leading-tight">
                        <span className="text-[10px] text-ab-white/40">Lease</span>
                        <span className="font-bold text-white text-sm">{beat.leasePrice}</span>
                      </div>
                      <MagneticButton
                        size="sm"
                        variant="gold"
                        href={BEATSTARS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`License ${beat.title} on BeatStars`}
                        className="!px-3 !py-1.5 !text-xs"
                      >
                        License
                      </MagneticButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredBeats.length === 0 && (
              <p className="text-center text-ab-white/50 py-12">No beats in this category yet.</p>
            )}

            {/* Compact pagination keeps the section height bounded */}
            {pageCount > 1 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-ab-white/10 text-ab-white/70 hover:text-ab-gold hover:border-ab-gold/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  Prev
                </button>
                <span className="font-mono text-xs text-ab-white/50 tabular-nums">
                  Page {page + 1} / {pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                  disabled={page >= pageCount - 1}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-ab-white/10 text-ab-white/70 hover:text-ab-gold hover:border-ab-gold/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* PACKS */}
        {activeTab === 'packs' && (
          <div id="beats-panel-packs" role="tabpanel" aria-labelledby="beats-tab-packs">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packs.map((pack) => (
                <article key={pack.name} className="pack-card group relative glass-gold rounded-3xl overflow-hidden">
                  <div className="relative aspect-video overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${pack.color} transition-transform duration-700 group-hover:scale-110`} />
                    <div className="absolute inset-0 bg-black/30 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <MagneticButton size="lg" variant="gold" href={BEATSTARS_URL} target="_blank" rel="noopener noreferrer" aria-label={`Preview ${pack.name} on BeatStars`}>
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                      </MagneticButton>
                    </div>
                    <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
                      <span className="px-3 py-1 text-xs font-medium bg-black/70 backdrop-blur rounded-full text-ab-gold">{pack.tags[0]}</span>
                      <span className="px-3 py-1 text-xs font-medium bg-black/70 backdrop-blur rounded-full text-ab-white/80">{pack.beats} Beats</span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between pointer-events-none">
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
                    <MagneticButton variant="gold" size="md" className="w-full" href={BEATSTARS_URL} target="_blank" rel="noopener noreferrer">
                      Get Pack
                    </MagneticButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* LICENSING */}
        {activeTab === 'licensing' && (
          <div id="beats-panel-licensing" role="tabpanel" aria-labelledby="beats-tab-licensing">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {licensing.map((license) => (
                <article
                  key={license.name}
                  className={`relative glass-gold rounded-3xl p-8 transition-all duration-500 ${
                    license.featured ? 'border-2 border-ab-gold scale-105 z-10' : 'border border-ab-white/10 hover:border-ab-gold/30'
                  }`}
                >
                  {license.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black text-xs font-bold rounded-full whitespace-nowrap">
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
                    href={BEATSTARS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get ${license.name} license on BeatStars`}
                  >
                    {license.featured ? 'Get This License' : 'Choose This'}
                  </MagneticButton>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* STEM VAULT */}
        {activeTab === 'stems' && (
          <div id="beats-panel-stems" role="tabpanel" aria-labelledby="beats-tab-stems">
            <StemVault />
          </div>
        )}
      </div>
    </section>
  )
}
