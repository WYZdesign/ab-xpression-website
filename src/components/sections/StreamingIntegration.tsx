'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

// Real platforms only, reusing the same URLs already live in
// Footer.tsx/Contact.tsx/Music.tsx rather than inventing new ones. This
// used to also carry an embed URL per platform (most blank/unused) and a
// row of emoji icons -- replaced with real inline SVGs, consistent with the
// rest of the site (and with the "no emojis anywhere" standard).
const platforms = [
  {
    name: 'Spotify',
    color: '#1DB954',
    url: 'https://open.spotify.com/artist/abxpression',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.3a.624.624 0 01-.86.21c-2.36-1.44-5.33-1.77-8.83-.97a.625.625 0 11-.28-1.22c3.83-.88 7.12-.5 9.76 1.12.3.19.39.58.21.86zm1.22-2.72a.78.78 0 01-1.07.26c-2.7-1.66-6.82-2.14-10.02-1.17a.78.78 0 11-.45-1.5c3.65-1.1 8.19-.57 11.28 1.33.37.23.48.72.26 1.08zm.11-2.84C14.98 9 8.9 8.8 5.44 9.84a.936.936 0 11-.54-1.79c3.98-1.2 10.59-.97 14.77 1.5a.936.936 0 01-.95 1.61z"/>
      </svg>
    ),
  },
  {
    name: 'SoundCloud',
    color: '#FF5500',
    url: 'https://soundcloud.com/abxpression',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M1.5 15.5c0 .28.22.5.5.5s.5-.22.5-.5v-3c0-.28-.22-.5-.5-.5s-.5.22-.5.5v3zm2 1.3c0 .3.23.53.5.53s.5-.23.5-.53v-5.6c0-.3-.23-.53-.5-.53s-.5.23-.5.53v5.6zm2 .3c0 .33.25.58.55.58s.55-.25.55-.58V9.9c0-.33-.25-.58-.55-.58s-.55.25-.55.58v7.2zm2.2.15c0 .35.27.63.6.63s.6-.28.6-.63V7.5c0-.35-.27-.63-.6-.63s-.6.28-.6.63v9.75zm2.3-.03c0 .36.3.65.65.65s.65-.29.65-.65V6.2c0-.36-.3-.65-.65-.65s-.65.29-.65.65v10.72zm2.4.03c.36 0 .66-.3.66-.67V5.2c1-.6 2.2-.95 3.48-.95 3.6 0 6.54 2.84 6.76 6.4h.4c1.75 0 3.16 1.42 3.16 3.17s-1.41 3.17-3.16 3.17H12.4c-.36 0-.65-.3-.65-.67V17z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube Music',
    color: '#FF0000',
    url: 'https://music.youtube.com/channel/abxpression',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3L10 15z"/>
      </svg>
    ),
  },
  {
    name: 'BeatStars',
    color: '#D4A843',
    url: 'https://beatstars.com/abundantbeatzz',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M12 3L4 7v10l8 4 8-4V7l-8-4zm0 2.2L18 8l-6 3-6-3 6-2.8zM6 9.3l5 2.5v7.4l-5-2.5V9.3zm7 9.9v-7.4l5-2.5v7.4l-5 2.5z"/>
      </svg>
    ),
  },
]

function PlatformCard({ platform, isActive, onClick }: { platform: typeof platforms[0]; isActive: boolean; onClick: () => void }) {
  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`platform-card group relative flex flex-col items-center gap-3 glass-gold/50 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:border-ab-gold/20 border border-transparent ${isActive ? 'ring-2 ring-ab-gold' : ''}`}
      aria-label={`Open ${platform.name}`}
      onClick={onClick}
    >
      <span className="group-hover:scale-110 transition-transform duration-300" style={{ color: platform.color }} aria-hidden="true">
        {platform.icon}
      </span>
      <span className="font-medium text-white group-hover:text-ab-gold transition-colors">{platform.name}</span>
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 ${isActive ? 'bg-ab-gold' : 'bg-transparent'} transition-all duration-300`} aria-hidden="true" />
    </a>
  )
}

// Only the two releases confirmed against beacons.ai/abxpression -- this
// used to list eight more invented titles ("Morning Gratitude," "Flow
// State," etc.) with made-up play counts and per-track Spotify embed URLs
// that weren't even structurally valid (slugified titles, not real
// base62 track IDs). No verified play counts exist for either real track
// either, so those are left out rather than guessed.
const topTracks = [
  { title: 'Purple Lamborghini', url: 'https://open.spotify.com/track/purple-lamborghini' },
  { title: 'Special Occasion ft. DisgoFeva', url: 'https://open.spotify.com/track/special-occasion' },
]

export function StreamingIntegration() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activePlatform, setActivePlatform] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.platform-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)', delay: i * 0.08,
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' }
          }
        )
      })

      gsap.utils.toArray('.track-row').forEach((row: any, i) => {
        gsap.fromTo(row,
          { x: -40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: i * 0.05,
            scrollTrigger: { trigger: row, start: 'top 90%', toggleActions: 'play none none reverse' }
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const activePlatformData = platforms[activePlatform]

  return (
    <section
      ref={sectionRef}
      id="streaming"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="streaming-heading"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-ab-teal/5 blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        <ScrollReveal y={40} className="mb-16" id="streaming-heading">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
                Streaming
              </span>
              <TextReveal as="h2" className="text-display font-bold text-white mb-4">
                Stream Everywhere
              </TextReveal>
              <p className="body-lg text-ab-white/60 max-w-2xl">
                Your favorite platform, your way.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal y={30} className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {platforms.map((platform, i) => (
              <PlatformCard
                key={platform.name}
                platform={platform}
                isActive={activePlatform === i}
                onClick={() => setActivePlatform(i)}
              />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal y={40} className="mb-16">
          <h3 className="text-heading font-bold text-white text-center mb-8">Latest Releases</h3>
          <div className="max-w-2xl mx-auto space-y-4">
            {topTracks.map((track) => (
              <a
                key={track.title}
                href={track.url}
                target="_blank"
                rel="noopener noreferrer"
                className="track-row group glass-gold/50 rounded-xl p-4 flex items-center justify-between gap-4 transition-all duration-300 hover:bg-ab-gold/5 hover:border-ab-gold/20 border border-transparent"
                aria-label={`Play ${track.title} on Spotify`}
              >
                <div>
                  <h4 className="font-bold text-white group-hover:text-ab-gold transition-colors">{track.title}</h4>
                  <p className="text-xs text-ab-white/50">AB Xpression</p>
                </div>
                <span
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-ab-black bg-ab-gold group-hover:bg-ab-gold-light transition-colors shrink-0"
                  aria-hidden="true"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  Play
                </span>
              </a>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3} y={30} className="mt-20 text-center">
          <MagneticButton variant="gold" size="xl" href="https://distrokid.com/hyperfollow/kiiingabundance" target="_blank" rel="noopener noreferrer">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            Follow on All Platforms
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  )
}
