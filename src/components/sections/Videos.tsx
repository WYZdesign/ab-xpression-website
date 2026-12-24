'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { YouTubeIcon, CameraIcon, PlayBadgeIcon } from '@/components/ui/icons'
import { useFocusTrap } from '@/hooks/useFocusTrap'

gsap.registerPlugin(ScrollTrigger)

// Only the first two entries have a verified real YouTube video ID
// (confirmed via the artist's own beacons.ai/abxpression link-in-bio page)
// -- those get a real embedded player. The rest are placeholder slots
// until more real video IDs come in; they link out to the real channel
// instead of a fabricated per-video URL. No view/like counts are shown
// anywhere in this file -- those were invented placeholder numbers and
// there's no way to verify real ones from here.
const videos = [
  {
    id: 'special-occasion',
    title: 'Special Occasion ft. DisgoFeva',
    desc: 'Song drop w/ DisgoFeva. Smooth vibes, melodic flow.',
    videoId: 'Mo6AilFKsqU',
    duration: '',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=Mo6AilFKsqU',
    color: 'from-gold-900 via-amber-700 to-orange-900',
    featured: true,
  },
  {
    id: 'xpresslyfe-short',
    title: 'XpressLyfe',
    desc: 'New content from the XpressLyfe channel.',
    videoId: 'FbUhuSptNn0',
    duration: '',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=FbUhuSptNn0',
    color: 'from-teal-900 via-emerald-700 to-cyan-900',
    featured: false,
  },
  {
    id: 'abundance-mindset',
    title: 'Abundance Mindset (Visualizer)',
    desc: 'Motivation and behind-the-scenes content on the XpressLyfe channel.',
    videoId: undefined,
    duration: '',
    platform: 'YouTube',
    url: 'https://youtube.com/@abxpressland',
    color: 'from-purple-900 via-purple-700 to-pink-900',
    featured: false,
  },
  {
    id: 'beat-making',
    title: 'Behind the Beat',
    desc: 'Behind the scenes: crafting a melodic trap beat from scratch.',
    videoId: undefined,
    duration: '',
    platform: 'YouTube',
    url: 'https://youtube.com/@abxpressland',
    color: 'from-gray-900 via-gray-700 to-black',
    featured: false,
  },
]

const reels = [
  { id: 1, color: 'from-purple-900 via-pink-700 to-red-900', url: 'https://instagram.com/abxpression' },
  { id: 2, color: 'from-teal-900 via-emerald-700 to-cyan-900', url: 'https://instagram.com/abxpression' },
  { id: 3, color: 'from-amber-900 via-yellow-700 to-orange-900', url: 'https://instagram.com/abxpression' },
  { id: 4, color: 'from-purple-900 via-purple-700 to-pink-900', url: 'https://instagram.com/abxpression' },
]

export function Videos() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeVideo, setActiveVideo] = useState<typeof videos[0] | null>(null)
  const [activeTab, setActiveTab] = useState<'youtube' | 'reels'>('youtube')
  const videoModalRef = useRef<HTMLDivElement>(null)
  const closeVideoModal = useCallback(() => setActiveVideo(null), [])
  useFocusTrap(videoModalRef, activeVideo !== null, closeVideoModal)

  useEffect(() => {
    if (!activeVideo) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prevOverflow }
  }, [activeVideo])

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
        <ScrollReveal y={40} className="mb-16 text-center flex flex-col items-center">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
            Visual Content
          </span>
          <h2 id="videos-heading" className="text-display font-bold text-white mb-6">
            Videos &amp; Reels
          </h2>
          <p className="body-lg text-ab-white/60 max-w-2xl mb-8">
            Music videos, behind-the-scenes, live sessions, and daily motivation.
            New content dropping constantly on the XpressLyfe channel.
          </p>
          <MagneticButton variant="ghost" href="https://youtube.com/@abxpressland" target="_blank" rel="noopener noreferrer">
            <YouTubeIcon className="w-4 h-4" />
            YouTube Channel
          </MagneticButton>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal y={30} className="mb-12">
          <div className="video-tabs mx-auto flex gap-2 bg-ab-dark-gray rounded-xl p-1 max-w-md" role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'youtube'}
              aria-controls="youtube-panel"
              id="youtube-tab"
              onClick={() => setActiveTab('youtube')}
              className={`video-tab flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'youtube'
                  ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                  : 'text-ab-white/60 hover:text-white'
              }`}
            >
              <YouTubeIcon className="w-4 h-4 shrink-0" />
              YouTube
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'reels'}
              aria-controls="reels-panel"
              id="reels-tab"
              onClick={() => setActiveTab('reels')}
              className={`video-tab flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'reels'
                  ? 'bg-gradient-to-r from-ab-purple to-ab-purple-light text-white shadow-lg shadow-ab-purple/20'
                  : 'text-ab-white/60 hover:text-white'
              }`}
            >
              <PlayBadgeIcon className="w-4 h-4 shrink-0" />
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
                    {video.videoId ? (
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg)` }}
                      />
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${video.color} transition-transform duration-700 group-hover:scale-110`} />
                    )}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <PlayBadgeIcon className="w-12 h-12 text-white" />
                    </div>

                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 text-xs font-medium bg-black/80 backdrop-blur text-ab-gold rounded">{video.platform}</span>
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
                  <div className={`absolute inset-0 bg-gradient-to-br ${reel.color} group-hover:scale-110 transition-transform duration-700`} />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <PlayBadgeIcon className="w-10 h-10 text-white" />
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="px-2 py-1 text-xs font-medium bg-black/70 backdrop-blur text-ab-gold rounded">Reel</span>
                  </div>
                </a>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* CTA */}
        <ScrollReveal delay={0.5} y={30} className="mt-20 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton variant="gold" size="lg" href="https://youtube.com/@abxpressland" target="_blank" rel="noopener noreferrer">
              <YouTubeIcon className="w-5 h-5" />
              Subscribe on YouTube
            </MagneticButton>
            <MagneticButton variant="outline" size="lg" href="https://instagram.com/abxpression" target="_blank" rel="noopener noreferrer">
              <CameraIcon className="w-5 h-5" />
              Follow on Instagram
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          ref={videoModalRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm focus:outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-title"
          tabIndex={-1}
          onClick={closeVideoModal}
        >
          <div 
            className="relative glass-gold rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center text-white hover:text-ab-gold transition-colors z-10"
              onClick={closeVideoModal}
              aria-label="Close video"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>

            <div className="aspect-video relative">
              {activeVideo.videoId ? (
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <div className={`absolute inset-0 bg-gradient-to-br ${activeVideo.color}`} />
                  <div className="relative z-10 flex items-center justify-center h-full">
                    <a
                      href={activeVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-20 h-20 rounded-full bg-ab-gold/20 border-2 border-ab-gold flex items-center justify-center hover:bg-ab-gold/40 transition-all duration-300"
                      aria-label={`Watch ${activeVideo.title} on YouTube`}
                    >
                      <PlayBadgeIcon className="w-8 h-8 text-ab-gold ml-1" />
                    </a>
                  </div>
                </>
              )}
            </div>

            <div className="p-8">
              <span className="text-xs font-medium text-ab-gold tracking-widest uppercase mb-2 block">{activeVideo.platform}</span>
              <h2 id="video-title" className="text-3xl font-bold text-white mb-3">{activeVideo.title}</h2>
              <p className="text-ab-white/70 mb-6">{activeVideo.desc}</p>

              <MagneticButton
                variant="gold" 
                size="lg" 
                className="mt-6 w-full sm:w-auto"
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <YouTubeIcon className="w-5 h-5" />
                Watch on YouTube
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}