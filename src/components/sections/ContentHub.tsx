'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Immersive3DWorld } from '@/components/ui/Immersive3DWorld'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

const contentDrops = [
  {
    id: 'drop-1',
    title: 'Purple Lamborghini',
    type: 'Single',
    date: 'Nov 2025',
    status: 'Live',
    cover: '/covers/purple-lamborghini.jpg',
    color: 'from-purple-900 via-pink-700 to-red-900',
    streams: '2.4M+',
    links: { spotify: 'https://open.spotify.com/track/purple-lamborghini', apple: 'https://music.apple.com/album/purple-lamborghini', youtube: 'https://youtube.com/watch?v=FbUhuSptNn0' },
    description: 'The viral hit that started the movement. Heavy 808s, melodic hook, anthem energy.',
  },
  {
    id: 'drop-2',
    title: 'Special Occasion ft. DisgoFeva',
    type: 'Single',
    date: 'Oct 2024',
    status: 'Live',
    cover: '/covers/special-occasion.jpg',
    color: 'from-gold-900 via-amber-700 to-orange-900',
    streams: '890K+',
    links: { spotify: 'https://open.spotify.com/track/special-occasion', apple: 'https://music.apple.com/album/special-occasion', youtube: 'https://youtube.com/watch?v=Mo6AilFKsqU' },
    description: 'Smooth collab with DisgoFeva. Melodic trap vibes, late-night drive energy.',
  },
  {
    id: 'drop-3',
    title: 'Abundance & Balance EP',
    type: 'EP',
    date: 'Mar 2023',
    status: 'Live',
    cover: '/covers/abundance-balance.jpg',
    color: 'from-teal-900 via-emerald-700 to-cyan-900',
    streams: '1.2M+',
    links: { spotify: 'https://open.spotify.com/album/abundance-balance', apple: 'https://music.apple.com/album/abundance-balance' },
    description: '5-track journey: Morning Gratitude → Flow State → Abundance Mindset → Balance Restored → Evening Reflection.',
  },
  {
    id: 'drop-4',
    title: 'Xpress Lyfe Vol. 1',
    type: 'Album',
    date: 'Dec 2022',
    status: 'Live',
    cover: '/covers/xpress-lyfe.jpg',
    color: 'from-purple-900 via-purple-700 to-pink-900',
    streams: '3.1M+',
    links: { spotify: 'https://open.spotify.com/album/xpress-lyfe', apple: 'https://music.apple.com/album/xpress-lyfe' },
    description: '7 tracks. Intro: Xpress Yourself, Lyfe Lines, No Limits, Daily Bread, Grind Mode, Sunset Vibes, Outro: Balance.',
  },
  {
    id: 'drop-5',
    title: 'The Write Path 2',
    type: 'Album',
    date: 'Coming 2025',
    status: 'Soon',
    cover: '/covers/write-path-2.jpg',
    color: 'from-purple-900 via-purple-700 to-pink-900',
    streams: '—',
    links: { spotify: '#', apple: '#' },
    description: 'The sequel to the iTunes Top 20 charting "The Write Path". Major features. Lyricism for the true heads.',
  },
  {
    id: 'drop-6',
    title: 'Weekly Drop Series',
    type: 'Series',
    date: 'Every Friday',
    status: 'Active',
    cover: '/covers/weekly-drop.jpg',
    color: 'from-red-900 via-red-700 to-orange-900',
    streams: '—',
    links: { spotify: '#', apple: '#' },
    description: 'New beat, verse, or video every Friday. Join the Discord for early access + stems.',
  },
]

const easterEggs = [
  { id: 1, hint: 'Hidden in the Hero: Click the floating diamond 3 times', reward: 'Unreleased beat stem pack', found: false },
  { id: 2, hint: 'Scroll to the bottom of the Beat Store: Type "XPRESS" on your keyboard', reward: 'Exclusive lease discount code', found: false },
  { id: 3, hint: 'Gallery section: Hover the 7th image for 5 seconds', reward: 'Unreleased verse + acapella', found: false },
]

export function ContentHub() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeDrop, setActiveDrop] = useState<typeof contentDrops[0] | null>(null)
  const [activeTab, setActiveTab] = useState<'drops' | 'easter-eggs' | 'community'>('drops')
  const [foundEggs, setFoundEggs] = useState<Set<number>>(new Set())
  const [keySequence, setKeySequence] = useState('')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Tab entrance
      gsap.fromTo('.hub-tab',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.hub-tabs', start: 'top 85%', toggleActions: 'play none none reverse' }
        }
      )

      // Drop cards
      gsap.utils.toArray('.drop-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', delay: i * 0.08,
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
          }
        )
      })

      // Easter egg cards
      gsap.utils.toArray('.egg-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { x: -40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: i * 0.1,
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' }
          }
        )
      })

      // Keyboard easter egg listener
      const handleKeyDown = (e: KeyboardEvent) => {
        setKeySequence(prev => (prev + e.key.toUpperCase()).slice(-6))
        if (keySequence.includes('XPRESS')) {
          setFoundEggs(prev => new Set([...prev, 2]))
          alert('🎉 Easter Egg Found! Code: XPRESS25 for 25% off any lease')
        }
      }

      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }, section)

    return () => ctx.revert()
  }, [keySequence])

  const handleEggClick = (id: number) => {
    setFoundEggs(prev => new Set([...prev, id]))
    const egg = easterEggs.find(e => e.id === id)
    if (egg) {
      alert(`🎉 Easter Egg Found!\n\n${egg.reward}\n\nCode will be emailed to you.`)
    }
  }

  return (
    <section 
      ref={sectionRef} 
      id="hub"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="hub-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-ab-purple/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Header */}
        <ScrollReveal y={40} className="mb-16 text-center" id="hub-heading">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
            Content Hub
          </span>
          <TextReveal as="h2" className="text-display font-bold text-white mb-4">
            The Vault
          </TextReveal>
          <p className="body-lg text-ab-white/60 max-w-2xl mx-auto">
            Every drop, every easter egg, every community moment. Updated weekly.
          </p>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal y={30} className="mb-12">
          <div className="hub-tabs flex gap-2 bg-ab-dark-gray rounded-xl p-1 max-w-md mx-auto" role="tablist">
            {[
              { id: 'drops', label: 'Drops', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> },
              { id: 'easter-eggs', label: 'Easter Eggs', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg> },
              { id: 'community', label: 'Community', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg> },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`${tab.id}-panel`}
                id={`${tab.id}-tab`}
                onClick={() => setActiveTab(tab.id)}
                className={`hub-tab flex-1 py-3 px-6 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-ab-gold to-ab-gold-light text-ab-black shadow-lg shadow-ab-gold/20'
                    : 'text-ab-white/60 hover:text-white'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Drops Panel */}
        {activeTab === 'drops' && (
          <ScrollReveal stagger={0.08} y={30} id="drops-panel" role="tabpanel" aria-labelledby="drops-tab">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contentDrops.map((drop) => (
                <article
                  key={drop.id}
                  className="drop-card group relative glass-gold rounded-3xl overflow-hidden cursor-pointer"
                  onClick={() => setActiveDrop(drop)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveDrop(drop)}
                  aria-label={`View ${drop.title} - ${drop.type}`}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${drop.color} transition-transform duration-700 group-hover:scale-110`} />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 text-xs font-medium bg-black/80 backdrop-blur text-ab-gold rounded">{drop.type}</span>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <span className="px-2 py-1 text-xs font-mono bg-black/80 backdrop-blur text-white rounded">{drop.status === 'Soon' ? 'Coming Soon' : drop.streams}</span>
                    </div>
                    {drop.status === 'Soon' && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 text-xs font-bold bg-ab-purple text-white rounded-full">Coming</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-white mb-1 group-hover:text-ab-gold transition-colors line-clamp-1">{drop.title}</h3>
                    <p className="text-ab-white/60 text-sm mb-3 line-clamp-2">{drop.description}</p>
                    <div className="flex items-center gap-4 text-sm text-ab-white/50">
                      <span className="flex items-center gap-1 font-mono text-ab-gold">{drop.date}</span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                        {drop.streams}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Easter Eggs Panel */}
        {activeTab === 'easter-eggs' && (
          <ScrollReveal stagger={0.1} y={30} id="easter-eggs-panel" role="tabpanel" aria-labelledby="easter-eggs-tab">
            <div className="max-w-2xl mx-auto space-y-4">
              <p className="text-center text-ab-white/60 mb-8">
                Three secrets hidden across the site. Find them all for exclusive rewards.
              </p>
              {easterEggs.map((egg) => (
                <article
                  key={egg.id}
                  className={`egg-card group relative glass-gold rounded-2xl p-6 transition-all duration-500 ${foundEggs.has(egg.id) ? 'border-ab-gold/50 bg-ab-gold/5' : 'border-ab-white/10 hover:border-ab-gold/20'}`}
                  onClick={() => handleEggClick(egg.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleEggClick(egg.id)}
                  aria-label={foundEggs.has(egg.id) ? `Found: ${egg.reward}` : `Find easter egg ${egg.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${foundEggs.has(egg.id) ? 'bg-ab-gold/20' : 'bg-ab-dark-gray'} transition-all duration-300`}>
                      {foundEggs.has(egg.id) ? (
                        <svg className="w-6 h-6 text-ab-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                      ) : (
                        <svg className="w-6 h-6 text-ab-white/50" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-ab-gold tracking-widest uppercase">Easter Egg #{egg.id}</span>
                        {foundEggs.has(egg.id) && (
                          <span className="px-2 py-0.5 text-xs font-bold bg-ab-gold text-ab-black rounded-full">FOUND</span>
                        )}
                      </div>
                      <p className="text-ab-white/70 text-sm mb-2">{egg.hint}</p>
                      {foundEggs.has(egg.id) && (
                        <div className="px-3 py-1.5 bg-ab-gold/10 border border-ab-gold/20 rounded-lg text-sm text-ab-gold">
                          🎁 <span className="font-medium">{egg.reward}</span>
                        </div>
                      )}
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${foundEggs.has(egg.id) ? 'bg-ab-gold text-ab-black' : 'bg-ab-white/5 text-ab-white/40 group-hover:bg-ab-gold/10 group-hover:text-ab-gold'}`}>
                      {foundEggs.has(egg.id) ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                      ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>
                      )}
                    </div>
                  </div>
                </article>
              ))}
              <div className="text-center mt-8 pt-8 border-t border-ab-white/10">
                <p className="text-ab-white/50 text-sm mb-4">
                  Found <span className="font-bold text-ab-gold">{foundEggs.size}</span> of {easterEggs.length} secrets
                </p>
                {foundEggs.size === easterEggs.length && (
                  <div className="px-6 py-3 bg-gradient-to-r from-ab-gold/20 to-ab-teal/20 border border-ab-gold/30 rounded-xl text-ab-gold font-medium">
                    🎉 All secrets found! Master key unlocked. Check your email for the vault access.
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Community Panel */}
        {activeTab === 'community' && (
          <ScrollReveal y={30} id="community-panel" role="tabpanel" aria-labelledby="community-tab">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="glass-gold rounded-3xl p-8 text-center hover:border-ab-gold/30 transition-all duration-500">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-900 via-pink-700 to-red-900 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15A2.5 2.5 0 0 1 4.5 2h15A2.5 2.5 0 0 1 20 4.5zM8 13h8M8 7h12M8 17h8M4 7.5v10M20 7.5v10"/></svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Discord Community</h3>
                <p className="text-ab-white/60 mb-6">Join 2,000+ producers & artists. Early drops, stem sharing, feedback sessions, collab matching.</p>
                <MagneticButton variant="gold" size="lg" className="w-full" href="https://discord.gg/abxpression" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M20 13.54V20.07c0 2.08-2.52 3.02-4.39 1.78C12.04 20.2 9.46 19.31 8 17.65c-1.16 1.42-2.95 2.56-5.06 3.17-2.22 0.64-3.63-1.15-3.07-3.07C2.02 16.12 2 14.23 2 12.29V5.99c0-2.08 2.52-3.02 4.39-1.78C11.96 3.8 14.54 4.69 16 6.35c1.16-1.42 2.95-2.56 5.06-3.17 2.22-0.64 3.63 1.15 3.07 3.07C21.98 7.88 22 9.77 22 11.71V20.07zM10.19 15.84c-0.97 0-1.76-0.79-1.76-1.76s0.79-1.76 1.76-1.76 1.76 0.79 1.76 1.76-0.79 1.76-1.76 1.76zm5.62 0c-0.97 0-1.76-0.79-1.76-1.76s0.79-1.76 1.76-1.76 1.76 0.79 1.76 1.76-0.79 1.76-1.76 1.76z"/></svg>
                  Join Discord
                </MagneticButton>
              </article>

              <article className="glass-gold rounded-3xl p-8 text-center hover:border-ab-gold/30 transition-all duration-500">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-900 via-emerald-700 to-cyan-900 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Weekly Drop Fridays</h3>
                <p className="text-ab-white/60 mb-6">New beat, verse, or video every Friday. Discord gets 24hr early access + stems.</p>
                <MagneticButton variant="outline" size="lg" className="w-full" href="#beats">
                  Browse Beat Store
                </MagneticButton>
              </article>

              <article className="glass-gold rounded-3xl p-8 text-center hover:border-ab-gold/30 transition-all duration-500">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-900 via-yellow-700 to-orange-900 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Easter Egg Hunt</h3>
                <p className="text-ab-white/60 mb-6">3 secrets hidden across the site. Find them all for vault access + unreleased content.</p>
                <MagneticButton variant="ghost" size="lg" className="w-full" onClick={() => setActiveTab('easter-eggs')}>
                  Start Hunting
                </MagneticButton>
              </article>
            </div>
          </ScrollReveal>
        )}

        {/* Immersive 3D World */}
        <ScrollReveal y={40} className="mt-24">
          <div className="aspect-video rounded-3xl overflow-hidden glass-gold relative">
            <Immersive3DWorld />
            <div className="absolute bottom-6 left-6 right-6 text-center text-ab-white/50 text-sm">
              Click hotspots to explore • Drag to rotate • Scroll to zoom
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}