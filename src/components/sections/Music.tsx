'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { NoteIcon, CloudIcon, BoxIcon, SpotifyIcon, AppleMusicIcon, YouTubeIcon, BeatStarsIcon, PlayBadgeIcon, type IconProps } from '@/components/ui/icons'
import { useTilt } from '@/hooks/useTilt'
import { useFocusTrap } from '@/hooks/useFocusTrap'

gsap.registerPlugin(ScrollTrigger)

// Only the two releases confirmed against beacons.ai/abxpression. This
// used to also list an "Abundance & Balance" EP and an "Xpress Lyfe Vol. 1"
// album -- complete with invented five- and seven-track listings and
// stream counts -- neither of which exists on the real beacons page.
// Trimmed to what's verified. Add real releases back here once confirmed,
// along with their real streams/tracklist rather than estimated figures.
const albums = [
  {
    id: 'purple-lamborghini',
    title: 'Purple Lamborghini',
    year: '2025',
    type: 'Single',
    color: 'from-purple-900 via-purple-700 to-teal-900',
    accent: 'ab-purple',
    links: {
      spotify: 'https://open.spotify.com/album/1OAbzTtrpfYyYao80Go9h7',
      apple: 'https://music.apple.com/us/artist/abxpression/1789775011',
      soundcloud: 'https://soundcloud.com/user-497001632',
    },
    tracks: ['Purple Lamborghini'],
  },
  {
    id: 'special-occasion',
    title: 'Special Occasion',
    year: '2024',
    type: 'Single (ft. DisgoFeva)',
    color: 'from-gold-900 via-amber-700 to-orange-900',
    accent: 'ab-gold',
    links: {
      spotify: 'https://open.spotify.com/track/19fgvyjawsIcHQYrHcebkY',
      apple: 'https://music.apple.com/us/album/special-occasion-feat-abxpression/1789775000?i=1789775010',
      soundcloud: 'https://soundcloud.com/user-497001632',
    },
    tracks: ['Special Occasion ft. DisgoFeva'],
  },
]

// Pulled out of the render loop because useTilt is a hook: calling it
// inside Array.map's callback would violate the rules of hooks (the
// number of hook calls has to stay tied to a component instance, not a
// loop iteration).
function AlbumCard({ album, onOpen }: { album: (typeof albums)[number]; onOpen: () => void }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLElement>(8)
  return (
    <article
      ref={ref}
      className="album-card group relative cursor-pointer will-change-transform"
      onClick={onOpen}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen())}
      aria-label={`View ${album.title} - ${album.year} ${album.type}`}
    >
      {/* Cover Art */}
      <div className="relative aspect-square overflow-hidden rounded-2xl mb-4">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${album.color} transition-transform duration-700 group-hover:scale-110`}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <PlayBadgeIcon className="w-12 h-12 text-white" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-center">
          <span className="text-xs font-medium text-ab-gold tracking-wider uppercase">{album.type}</span>
        </div>
      </div>

      {/* Info */}
      <div className="relative z-10 text-center">
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-ab-gold transition-colors">{album.title}</h3>
        <div className="flex items-center justify-center gap-3 text-sm text-ab-white/50">
          <span className="font-mono text-ab-gold">{album.year}</span>
          <span className="w-1 h-1 rounded-full bg-ab-white/30" aria-hidden="true" />
          <span>{album.type}</span>
        </div>
      </div>

      {/* Hover Actions */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4 pointer-events-none">
        <MagneticButton
          size="sm"
          variant="gold"
          className="pointer-events-auto"
          onClick={(e) => { e.stopPropagation(); window.open(album.links.spotify, '_blank') }}
          aria-label={`Play ${album.title} on Spotify`}
        >
          <SpotifyIcon className="w-4 h-4" />
        </MagneticButton>
        <MagneticButton
          size="sm"
          variant="outline"
          className="pointer-events-auto"
          onClick={(e) => { e.stopPropagation(); window.open(album.links.apple, '_blank') }}
          aria-label={`Open ${album.title} on Apple Music`}
        >
          <AppleMusicIcon className="w-4 h-4" />
        </MagneticButton>
      </div>
    </article>
  )
}

const platforms: { name: string; Icon: (props: IconProps) => ReturnType<typeof NoteIcon>; color: string; url: string }[] = [
  { name: 'Spotify', Icon: SpotifyIcon, color: '#1DB954', url: 'https://open.spotify.com/artist/3IGPq1TjPEeX6kSy3xYykc' },
  { name: 'Apple Music', Icon: AppleMusicIcon, color: '#FA233B', url: 'https://music.apple.com/us/artist/abxpression/1789775011' },
  { name: 'SoundCloud', Icon: CloudIcon, color: '#FF5500', url: 'https://soundcloud.com/user-497001632' },
  { name: 'YouTube', Icon: YouTubeIcon, color: '#FF0000', url: 'https://youtube.com/@abxpressland' },
  { name: 'BeatStars', Icon: BeatStarsIcon, color: '#D4A843', url: 'https://www.beatstars.com/abundantbeatzz' },
  { name: 'DistroKid', Icon: BoxIcon, color: '#00BFA6', url: 'https://beacons.ai/abxpression' },
]

export function Music() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeAlbum, setActiveAlbum] = useState<typeof albums[0] | null>(null)
  const albumModalRef = useRef<HTMLDivElement>(null)
  const closeAlbumModal = useCallback(() => setActiveAlbum(null), [])
  // This modal previously had no Escape handling, no focus trap, and no
  // scroll lock at all -- found during the post-build visual/interactive
  // audit. Shared with the Gallery lightbox and Stem Vault preview.
  useFocusTrap(albumModalRef, activeAlbum !== null, closeAlbumModal)

  useEffect(() => {
    if (!activeAlbum) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prevOverflow }
  }, [activeAlbum])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Album cards entrance
      gsap.utils.toArray('.album-card').forEach((card: any, i) => {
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

      // Platform cards
      gsap.utils.toArray('.platform-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 40, opacity: 0, rotateX: -15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.6,
            ease: 'back.out(1.5)',
            delay: i * 0.08,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Horizontal scroll for albums on mobile
      const albumsContainer = section.querySelector('.albums-scroll')
      if (albumsContainer && window.innerWidth < 1024) {
        gsap.to(albumsContainer, {
          x: () => -(albumsContainer.scrollWidth - window.innerWidth + 48),
          ease: 'none',
          scrollTrigger: {
            trigger: '.albums-scroll-wrapper',
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      id="music"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="music-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-ab-purple/5 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-ab-teal/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-15" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Header */}
        <ScrollReveal y={40} className="mb-16 text-center flex flex-col items-center">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
            Discography
          </span>
          <TextReveal as="h2" className="text-display font-bold text-white mb-6">
            Music Catalog
          </TextReveal>
          <p className="body-lg text-ab-white/60 max-w-2xl mb-8">
            Every release is a chapter — melodic hooks, conscious bars, and production that hits different.
          </p>
          <MagneticButton variant="ghost" href="https://beacons.ai/abxpression" target="_blank" rel="noopener noreferrer">
            View All Releases
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </MagneticButton>
        </ScrollReveal>

        {/* Albums Grid */}
        <ScrollReveal stagger={0.1} y={30} className="mb-24">
          <div className="albums-scroll-wrapper relative">
            <div className="albums-scroll grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10 pb-8 max-w-3xl mx-auto">
              {albums.map((album) => (
                <AlbumCard key={album.id} album={album} onOpen={() => setActiveAlbum(album)} />
              ))}
            </div>
            
            {/* Scroll indicator for mobile */}
            <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-ab-black to-transparent pointer-events-none" />
          </div>
        </ScrollReveal>

        {/* Platforms */}
        <ScrollReveal stagger={0.08} y={30} className="mb-24">
          <h3 className="text-heading font-bold text-white text-center mb-10">Stream Everywhere</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-card group relative glass-gold p-6 rounded-2xl text-center transition-all duration-500 hover:border-ab-gold/50 hover:scale-105"
                aria-label={`Open ${platform.name}`}
              >
                <span className="mb-3 flex justify-center drop-shadow-[0_0_20px_rgba(212,168,67,0.5)]" aria-hidden="true">
                  <platform.Icon className="w-8 h-8" style={{ color: platform.color }} />
                </span>
                <span className="font-medium text-white group-hover:text-ab-gold transition-colors">{platform.name}</span>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-ab-gold transition-all duration-300 group-hover:w-full" aria-hidden="true" />
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Featured Track Player */}
        <ScrollReveal y={30} className="glass-gold rounded-3xl p-6 md:p-8">
          <h3 className="text-heading font-bold text-white text-center mb-8">Featured: Purple Lamborghini</h3>
          <div className="max-w-2xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-700 to-teal-900" />
              <div className="relative z-10 flex items-center justify-center h-full">
                <MagneticButton
                  size="xl"
                  variant="gold"
                  href="https://open.spotify.com/track/6zA6MqolzXyFclhF1qJri8"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Play Purple Lamborghini on Spotify"
                >
                  <PlayBadgeIcon className="w-8 h-8 ml-1" />
                </MagneticButton>
              </div>
            </div>

            <div className="text-center">
              <h4 className="text-xl font-bold text-white mb-1">Purple Lamborghini</h4>
              <p className="text-ab-white/60 mb-4">The viral hit that started the movement.</p>
              
              <div className="flex flex-wrap items-center justify-center gap-3">
                {[
                  { name: 'Spotify', url: 'https://open.spotify.com/album/1OAbzTtrpfYyYao80Go9h7' },
                  { name: 'Apple Music', url: 'https://music.apple.com/us/artist/abxpression/1789775011' },
                  { name: 'SoundCloud', url: 'https://soundcloud.com/user-497001632' },
                ].map((link) => (
                  <MagneticButton 
                    key={link.name}
                    size="sm"
                    variant="outline"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Listen on ${link.name}`}
                  >
                    {link.name}
                  </MagneticButton>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Album Modal */}
      {activeAlbum && (
        <div
          ref={albumModalRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm focus:outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="album-title"
          tabIndex={-1}
          onClick={closeAlbumModal}
        >
          <div
            className="relative glass-gold rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center text-white hover:text-ab-gold transition-colors"
              onClick={closeAlbumModal}
              aria-label="Close album details"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
              <div className={`absolute inset-0 bg-gradient-to-br ${activeAlbum.color}`} />
            </div>

            <span className="text-xs font-medium text-ab-gold tracking-widest uppercase">{activeAlbum.type}</span>
            <h2 id="album-title" className="text-3xl font-bold text-white mt-2">{activeAlbum.title}</h2>
            <p className="text-ab-white/60 mt-1 font-mono">{activeAlbum.year}</p>

            <div className="mt-6 space-y-3">
              <h4 className="text-sm font-medium text-ab-white/50 uppercase tracking-wider">Tracklist</h4>
              <ol className="space-y-2">
                {activeAlbum.tracks.map((track, i) => (
                  <li key={track} className="flex items-center justify-between p-3 glass-gold rounded-xl">
                    <span className="font-mono text-ab-gold mr-3">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-white flex-1 text-left">{track}</span>
                    <MagneticButton
                      size="sm"
                      variant="ghost"
                      href={activeAlbum.links.spotify}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Play ${track} on Spotify`}
                    >
                      <PlayBadgeIcon className="w-4 h-4" />
                    </MagneticButton>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <MagneticButton variant="gold" href={activeAlbum.links.spotify} target="_blank" rel="noopener noreferrer">
                <SpotifyIcon className="w-4 h-4" />
                Spotify
              </MagneticButton>
              <MagneticButton variant="outline" href={activeAlbum.links.apple} target="_blank" rel="noopener noreferrer">
                <AppleMusicIcon className="w-4 h-4" />
                Apple Music
              </MagneticButton>
              <MagneticButton variant="outline" href={activeAlbum.links.soundcloud} target="_blank" rel="noopener noreferrer">
                <CloudIcon className="w-4 h-4" />
                SoundCloud
              </MagneticButton>
            </div>
          </div>
        </div>
      )}

    </section>
  )
}