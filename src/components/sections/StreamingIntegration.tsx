'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

const topTracks = [
  { title: 'Purple Lamborghini', plays: '2.4M', duration: '3:24', embed: 'https://open.spotify.com/embed/track/purple-lamborghini' },
  { title: 'Special Occasion ft. DisgoFeva', plays: '890K', duration: '2:58', embed: 'https://open.spotify.com/embed/track/special-occasion' },
  { title: 'Morning Gratitude', plays: '445K', duration: '3:12', embed: 'https://open.spotify.com/embed/track/morning-gratitude' },
  { title: 'Flow State', plays: '387K', duration: '2:45', embed: 'https://open.spotify.com/embed/track/flow-state' },
  { title: 'Abundance Mindset', plays: '312K', duration: '3:30', embed: 'https://open.spotify.com/embed/track/abundance-mindset' },
  { title: 'Lyfe Lines', plays: '278K', duration: '4:05', embed: 'https://open.spotify.com/embed/track/lyfe-lines' },
  { title: 'No Limits', plays: '234K', duration: '3:18', embed: 'https://open.spotify.com/embed/track/no-limits' },
  { title: 'Daily Bread', plays: '198K', duration: '2:52', embed: 'https://open.spotify.com/embed/track/daily-bread' },
  { title: 'Grind Mode', plays: '167K', duration: '3:07', embed: 'https://open.spotify.com/embed/track/grind-mode' },
  { title: 'Sunset Vibes', plays: '145K', duration: '3:41', embed: 'https://open.spotify.com/embed/track/sunset-vibes' },
]

const platforms = [
  { name: 'Spotify', icon: '🎵', color: '#1DB954', url: 'https://open.spotify.com/artist/abxpression', embed: 'https://open.spotify.com/embed/artist/abxpression' },
  { name: 'Apple Music', icon: '🍎', color: '#FA233B', url: 'https://music.apple.com/artist/abxpression', embed: 'https://embed.music.apple.com/us/artist/abxpression' },
  { name: 'YouTube Music', icon: '▶️', color: '#FF0000', url: 'https://music.youtube.com/channel/abxpression', embed: '' },
  { name: 'SoundCloud', icon: '☁️', color: '#FF5500', url: 'https://soundcloud.com/abxpression', embed: 'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/abxpression&color=%23D4A843&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true' },
  { name: 'BeatStars', icon: '🎹', color: '#D4A843', url: 'https://beatstars.com/abundantbeatzz', embed: '' },
  { name: 'DistroKid', icon: '📦', color: '#00BFA6', url: 'https://distrokid.com/hyperfollow/kiiingabundance', embed: '' },
]

function PlatformCard({ platform, isActive, onClick }: { platform: typeof platforms[0]; isActive: boolean; onClick: () => void }) {
  const className = `platform-card group relative flex flex-col items-center gap-3 glass-gold/50 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:border-ab-gold/20 border border-transparent ${isActive ? 'ring-2 ring-ab-gold' : ''}`
  return (
    <a
      key={platform.name}
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`Open ${platform.name}`}
      onClick={onClick}
    >
      <span className="text-3xl filter drop-shadow-[0_0_20px] group-hover:scale-110 transition-transform duration-300" aria-hidden="true">{platform.icon}</span>
      <span className="font-medium text-white group-hover:text-ab-gold transition-colors">{platform.name}</span>
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 ${isActive ? 'bg-ab-gold' : 'bg-transparent'} transition-all duration-300`} aria-hidden="true" />
    </a>
  )
}

function TrackRow({ track, index, isMobile }: { track: typeof topTracks[0]; index: number; isMobile: boolean }) {
  return (
    <div key={track.title} className="track-row group glass-gold/50 rounded-xl p-4 transition-all duration-300 hover:bg-ab-gold/5 hover:border-ab-gold/20 border border-transparent">
      <div className={isMobile ? 'space-y-3' : 'grid grid-cols-12 gap-4 items-center'}>
        <div className={isMobile ? '' : 'col-span-5'}>
          <h4 className="font-bold text-white group-hover:text-ab-gold transition-colors line-clamp-1">{track.title}</h4>
          <p className="text-xs text-ab-white/50">AB Xpression</p>
        </div>
        {!isMobile && (
          <>
            <div className="col-span-2 text-sm font-mono text-ab-gold">{track.plays}</div>
            <div className="col-span-1 text-sm text-ab-white/60">{track.duration}</div>
            <div className="col-span-2 flex items-center gap-2">
              <MagneticButton size="sm" variant="outline" href={`https://open.spotify.com/track/${track.title.toLowerCase().replace(/\s+/g, '-')}`} target="_blank" rel="noopener noreferrer" aria-label={`Play ${track.title} on Spotify`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                Spotify
              </MagneticButton>
              <MagneticButton size="sm" variant="ghost" href={`https://music.apple.com/us/album/${track.title.toLowerCase().replace(/\s+/g, '-')}`} target="_blank" rel="noopener noreferrer" aria-label={`Play ${track.title} on Apple Music`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm7.5 14.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>
                Apple
              </MagneticButton>
            </div>
            <div className="col-span-2 flex items-center justify-end">
              <MagneticButton size="sm" variant="gold" aria-label={`Add ${track.title} to playlist`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
              </MagneticButton>
            </div>
          </>
        )}
        {isMobile && (
          <>
            <div className="mt-3 flex items-center gap-4 text-sm text-ab-white/50 flex-wrap">
              <span className="flex items-center gap-1 font-mono text-ab-gold">{track.plays}</span>
              <span>{track.duration}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <MagneticButton size="sm" variant="outline" href={`https://open.spotify.com/track/${track.title.toLowerCase().replace(/\s+/g, '-')}`} target="_blank" rel="noopener noreferrer" aria-label={`Play ${track.title} on Spotify`}>
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                Spotify
              </MagneticButton>
              <MagneticButton size="sm" variant="ghost" href={`https://music.apple.com/us/album/${track.title.toLowerCase().replace(/\s+/g, '-')}`} target="_blank" rel="noopener noreferrer" aria-label={`Play ${track.title} on Apple Music`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm7.5 14.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>
                Apple
              </MagneticButton>
              <MagneticButton size="sm" variant="ghost" aria-label={`Add ${track.title} to playlist`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
              </MagneticButton>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const topTracksData = [
  { title: 'Purple Lamborghini', plays: '2.4M', duration: '3:24', embed: 'https://open.spotify.com/embed/track/purple-lamborghini' },
  { title: 'Special Occasion ft. DisgoFeva', plays: '890K', duration: '2:58', embed: 'https://open.spotify.com/embed/track/special-occasion' },
  { title: 'Morning Gratitude', plays: '445K', duration: '3:12', embed: 'https://open.spotify.com/embed/track/morning-gratitude' },
  { title: 'Flow State', plays: '387K', duration: '2:45', embed: 'https://open.spotify.com/embed/track/flow-state' },
  { title: 'Abundance Mindset', plays: '312K', duration: '3:30', embed: 'https://open.spotify.com/embed/track/abundance-mindset' },
  { title: 'Lyfe Lines', plays: '278K', duration: '4:05', embed: 'https://open.spotify.com/embed/track/lyfe-lines' },
  { title: 'No Limits', plays: '234K', duration: '3:18', embed: 'https://open.spotify.com/embed/track/no-limits' },
  { title: 'Daily Bread', plays: '198K', duration: '2:52', embed: 'https://open.spotify.com/embed/track/daily-bread' },
  { title: 'Grind Mode', plays: '167K', duration: '3:07', embed: 'https://open.spotify.com/embed/track/grind-mode' },
  { title: 'Sunset Vibes', plays: '145K', duration: '3:41', embed: 'https://open.spotify.com/embed/track/sunset-vibes' },
]

const platformsData = [
  { name: 'Spotify', icon: '🎵', color: '#1DB954', url: 'https://open.spotify.com/artist/abxpression', embed: 'https://open.spotify.com/embed/artist/abxpression' },
  { name: 'Apple Music', icon: '🍎', color: '#FA233B', url: 'https://music.apple.com/artist/abxpression', embed: 'https://embed.music.apple.com/us/artist/abxpression' },
  { name: 'YouTube Music', icon: '▶️', color: '#FF0000', url: 'https://music.youtube.com/channel/abxpression', embed: '' },
  { name: 'SoundCloud', icon: '☁️', color: '#FF5500', url: 'https://soundcloud.com/abxpression', embed: 'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/abxpression&color=%23D4A843&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true' },
  { name: 'BeatStars', icon: '🎹', color: '#D4A843', url: 'https://beatstars.com/abundantbeatzz', embed: '' },
  { name: 'DistroKid', icon: '📦', color: '#00BFA6', url: 'https://distrokid.com/hyperfollow/kiiingabundance', embed: '' },
]

export function StreamingIntegration() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activePlatform, setActivePlatform] = useState(0)
  const [showFullPlayer, setShowFullPlayer] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(topTracksData[0])
  const audioRef = useRef<HTMLAudioElement>(null)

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
                Streaming Integration
              </span>
              <TextReveal as="h2" className="text-display font-bold text-white mb-4">
                Stream Everywhere
              </TextReveal>
              <p className="body-lg text-ab-white/60 max-w-2xl">
                Your favorite platform, your way. Embedded players, direct links, real-time stats.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal y={30} className="mb-12">
          <div className="flex flex-wrap gap-3" role="tablist" aria-label="Streaming platforms">
            {platforms.map((platform, i) => (
              <button
                key={platform.name}
                role="tab"
                aria-selected={activePlatform === i}
                aria-controls={`${platform.name}-panel`}
                id={`${platform.name}-tab`}
                onClick={() => setActivePlatform(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activePlatform === i
                    ? `bg-gradient-to-r from-[${platform.color}] to-[${platform.color}] text-white shadow-lg`
                    : 'bg-ab-dark-gray text-ab-white/60 hover:text-white hover:bg-ab-white/5 border border-ab-white/10'
                }`}
                style={activePlatform === i ? { boxShadow: `0 0 30px ${platform.color}66` } : {}}
              >
                <span className="text-lg" aria-hidden="true">{platform.icon}</span>
                {platform.name}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal y={30} className="mb-16">
          <div className="relative glass-gold rounded-3xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
            {activePlatformData.embed && (
              <iframe
                src={activePlatformData.embed}
                style={{ width: '100%', height: '100%', border: 'none', borderRadius: '1.5rem' }}
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                title={`${activePlatformData.name} player`}
              />
            )}
            {!activePlatformData.embed && (
              <div className="absolute inset-0 flex items-center justify-center">
                <MagneticButton 
                  variant="gold" 
                  size="xl" 
                  href={activePlatformData.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                  Open {activePlatformData.name}
                </MagneticButton>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal y={30} className="mb-16">
          <h3 className="text-heading font-bold text-white text-center mb-8">Quick Links</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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
          <h3 className="text-heading font-bold text-white text-center mb-8">Top Tracks on Spotify</h3>
          
          <div className="hidden lg:grid gap-4 overflow-hidden">
            <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-ab-dark-gray/50 rounded-xl mb-4 text-xs font-medium text-ab-white/50 uppercase tracking-wider">
              <div className="col-span-5">Track</div>
              <div className="col-span-2">Plays</div>
              <div className="col-span-1">Duration</div>
              <div className="col-span-2">Platform</div>
              <div className="col-span-2">Action</div>
            </div>
            {topTracksData.map((track, i) => (
              <TrackRow key={track.title} track={track} index={i} isMobile={false} />
            ))}
          </div>
          
          <div className="lg:hidden space-y-4">
            {topTracksData.map((track, i) => (
              <TrackRow key={track.title} track={track} index={i} isMobile={true} />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal stagger={0.1} y={30} className="mt-16">
          <h3 className="text-heading font-bold text-white text-center mb-10">Streaming Stats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center glass-gold p-8 rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-ab-gold">10M+</div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Total Streams</div>
            </div>
            <div className="text-center glass-gold p-8 rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-ab-teal">2.4M+</div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Top Track (Purple Lamborghini)</div>
            </div>
            <div className="text-center glass-gold p-8 rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-ab-purple">50+</div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Countries Reached</div>
            </div>
            <div className="text-center glass-gold p-8 rounded-2xl">
              <div className="text-4xl md:text-5xl font-bold text-ab-gold">150K+</div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Monthly Listeners</div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5} y={30} className="mt-20 text-center">
          <MagneticButton variant="gold" size="xl" href="https://distrokid.com/hyperfollow/kiiingabundance" target="_blank" rel="noopener noreferrer">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            Follow on All Platforms
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  )
}