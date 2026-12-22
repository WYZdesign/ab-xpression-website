'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

const videos = [
  {
    id: 'purple-lamborghini',
    title: 'Purple Lamborghini (Official Video)',
    desc: 'The viral hit that started the movement. Shot in LA.',
    thumbnail: '/videos/purple-lamborghini-thumb.jpg',
    duration: '3:24',
    views: '2.4M',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=purple-lamborghini',
    color: 'from-purple-900 via-pink-700 to-red-900',
    featured: true,
  },
  {
    id: 'special-occasion',
    title: 'Special Occasion ft. DisgoFeva',
    desc: 'Collab with DisgoFeva. Smooth vibes, melodic flow.',
    thumbnail: '/videos/special-occasion-thumb.jpg',
    duration: '2:58',
    views: '890K',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=special-occasion',
    color: 'from-gold-900 via-amber-700 to-orange-900',
    featured: false,
  },
  {
    id: 'abundance-mindset',
    title: 'Abundance Mindset (Visualizer)',
    desc: 'From the Abundance & Balance EP. Morning motivation.',
    thumbnail: '/videos/abundance-mindset-thumb.jpg',
    duration: '3:12',
    views: '445K',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=abundance-mindset',
    color: 'from-teal-900 via-emerald-700 to-cyan-900',
    featured: false,
  },
  {
    id: 'lyfe-lines',
    title: 'Lyfe Lines (Live Session)',
    desc: 'Acoustic live performance from the Xpress Lyfe album.',
    thumbnail: '/videos/lyfe-lines-thumb.jpg',
    duration: '4:05',
    views: '312K',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=lyfe-lines',
    color: 'from-purple-900 via-purple-700 to-pink-900',
    featured: false,
  },
  {
    id: 'beat-making',
    title: 'Making "Golden Hour" Beat',
    desc: 'Behind the scenes: crafting a melodic trap beat from scratch.',
    thumbnail: '/videos/beat-making-thumb.jpg',
    duration: '12:30',
    views: '187K',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=beat-making',
    color: 'from-gray-900 via-gray-700 to-black',
    featured: false,
  },
  {
    id: 'motivation-speech',
    title: 'Abundance & Balance Motivation',
    desc: 'Speaking on mindset, mental health, and the artist journey.',
    thumbnail: '/videos/motivation-thumb.jpg',
    duration: '8:45',
    views: '256K',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=motivation-speech',
    color: 'from-amber-900 via-yellow-700 to-orange-900',
    featured: false,
  },
]

const reels = [
  { id: 1, thumbnail: '/reels/reel-1.jpg', views: '45K', likes: '3.2K', url: 'https://instagram.com/reel/1' },
  { id: 2, thumbnail: '/reels/reel-2.jpg', views: '78K', likes: '5.1K', url: 'https://instagram.com/reel/2' },
  { id: 3, thumbnail: '/reels/reel-3.jpg', views: '34K', likes: '2.8K', url: 'https://instagram.com/reel/3' },
  { id: 4, thumbnail: '/reels/reel-4.jpg', views: '92K', likes: '6.7K', url: 'https://instagram.com/reel/4' },
  { id: 5, thumbnail: '/reels/reel-5.jpg', views: '56K', likes: '4.3K', url: 'https://instagram.com/reel/5' },
  { id: 6, thumbnail: '/reels/reel-6.jpg', views: '67K', likes: '4.9K', url: 'https://instagram.com/reel/6' },
]

export function Videos() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeVideo, setActiveVideo] = useState<typeof videos[0] | null>(null)
  const [activeTab, setActiveTab] = useState<'youtube' | 'reels'>('youtube')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Tab entrance
      gsap.fromTo('.video-tab',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.video-tabs',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Video cards
      gsap.utils.toArray('.video-card').forEach((card: any, i) => {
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

      // Reels
      gsap.utils.toArray('.reel-card').forEach((reel: any, i) => {
        gsap.fromTo(reel,
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.5)',
            delay: i * 0.05,
            scrollTrigger: {
              trigger: reel,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      id="videos"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="videos-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-ab-purple/5 blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-15" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Header */}
        <ScrollReveal y={40} className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
                Visual Content
              </span>
              <h2 id="videos-heading" className="text-display font-bold text-white">
                Videos &amp; Reels
              </h2>
            </div>
            <MagneticButton variant="ghost" href="https://youtube.com/@abxpression" target="_blank" rel="noopener noreferrer">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.592 0 12 0 12s0 4.408.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.408 24 12 24 12s0-4.408-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              YouTube Channel
            </MagneticButton>
          </div>
          <p className="body-lg text-ab-white/60 max-w-2xl">
            Music videos, behind-the-scenes, live sessions, and daily motivation. 
            New content dropping constantly on the XpressLyfe channel.
          </p>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal y={30} className="mb-12">
          <div className="video-tabs flex gap-2 bg-ab-dark-gray rounded-xl p-1 max-w-md" role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'youtube'}
              aria-controls="youtube-panel"
              id="youtube-tab"
              onClick={() => setActiveTab('youtube')}
              className={`video-tab flex-1 py-3 px-6 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'youtube'
                  ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                  : 'text-ab-white/60 hover:text-white'
              }`}
            >
              <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.592 0 12 0 12s0 4.408.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.408 24 12 24 12s0-4.408-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              YouTube
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'reels'}
              aria-controls="reels-panel"
              id="reels-tab"
              onClick={() => setActiveTab('reels')}
              className={`video-tab flex-1 py-3 px-6 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'reels'
                  ? 'bg-gradient-to-r from-ab-purple to-ab-purple-light text-white shadow-lg shadow-ab-purple/20'
                  : 'text-ab-white/60 hover:text-white'
              }`}
            >
              <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>
              Reels
            </button>
          </div>
        </ScrollReveal>

        {/* YouTube Videos */}
        {activeTab === 'youtube' && (
          <ScrollReveal stagger={0.1} y={30} id="youtube-panel" role="tabpanel" aria-labelledby="youtube-tab">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <article
                  key={video.id}
                  className={`video-card group relative glass-gold rounded-3xl overflow-hidden cursor-pointer ${video.featured ? 'border-ab-gold/30' : ''}`}
                  onClick={() => setActiveVideo(video)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveVideo(video)}
                  aria-label={`Watch ${video.title}`}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${video.color} transition-transform duration-700 group-hover:scale-110`} />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 text-xs font-medium bg-black/80 backdrop-blur text-ab-gold rounded">{video.platform}</span>
                    </div>
                    
                    <div className="absolute bottom-3 right-3">
                      <span className="px-2 py-1 text-xs font-mono bg-black/80 backdrop-blur text-white rounded">{video.duration}</span>
                    </div>

                    {video.featured && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 text-xs font-bold bg-ab-gold text-ab-black rounded-full">Featured</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-white mb-1 group-hover:text-ab-gold transition-colors line-clamp-1">{video.title}</h3>
                    <p className="text-ab-white/60 text-sm mb-3 line-clamp-2">{video.desc}</p>
                    <div className="flex items-center gap-4 text-sm text-ab-white/50">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                        {video.views}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Reels */}
        {activeTab === 'reels' && (
          <ScrollReveal stagger={0.05} y={30} id="reels-panel" role="tabpanel" aria-labelledby="reels-tab">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {reels.map((reel) => (
                <a
                  key={reel.id}
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reel-card group relative glass-gold/50 rounded-2xl overflow-hidden aspect-square transition-all duration-500 hover:scale-105 hover:border-ab-gold/30 border border-transparent"
                  aria-label={`Watch Reel ${reel.id}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-700 to-red-900 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <span className="px-2 py-1 text-xs font-medium bg-black/70 backdrop-blur text-ab-gold rounded">Reel</span>
                    <div className="flex items-center gap-2 text-xs text-ab-white/70">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                        {reel.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                        {reel.likes}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* CTA */}
        <ScrollReveal delay={0.5} y={30} className="mt-20 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton variant="gold" size="lg" href="https://youtube.com/@abxpression" target="_blank" rel="noopener noreferrer">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.592 0 12 0 12s0 4.408.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.408 24 12 24 12s0-4.408-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              Subscribe on YouTube
            </MagneticButton>
            <MagneticButton variant="outline" size="lg" href="https://instagram.com/abxpression" target="_blank" rel="noopener noreferrer">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>
              Follow on Instagram
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-title"
          onClick={() => setActiveVideo(null)}
        >
          <div 
            className="relative glass-gold rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center text-white hover:text-ab-gold transition-colors z-10"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>

            <div className="aspect-video relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${activeVideo.color}`} />
              <div className="relative z-10 flex items-center justify-center h-full">
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-20 h-20 rounded-full bg-ab-gold/20 border-2 border-ab-gold flex items-center justify-center hover:bg-ab-gold/40 transition-all duration-300"
                  aria-label={`Watch ${activeVideo.title} on YouTube`}
                >
                  <svg className="w-8 h-8 text-ab-gold ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                </a>
              </div>
            </div>

            <div className="p-8">
              <span className="text-xs font-medium text-ab-gold tracking-widest uppercase mb-2 block">{activeVideo.platform}</span>
              <h2 id="video-title" className="text-3xl font-bold text-white mb-3">{activeVideo.title}</h2>
              <p className="text-ab-white/70 mb-6">{activeVideo.desc}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-ab-white/50">
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                  {activeVideo.views} views
                </span>
                <span className="flex items-center gap-2 font-mono text-ab-gold">{activeVideo.duration}</span>
              </div>

              <MagneticButton 
                variant="gold" 
                size="lg" 
                className="mt-6 w-full sm:w-auto"
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.592 0 12 0 12s0 4.408.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.408 24 12 24 12s0-4.408-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                Watch on YouTube
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}