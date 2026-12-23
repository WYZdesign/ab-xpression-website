'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ThreeBackground } from '@/components/ui/ThreeBackground'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { CountUp } from '@/components/ui/CountUp'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const titleLinesRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const ctx = gsap.context(() => {
      // Title lines animation
      const titleLines = titleLinesRef.current.filter(Boolean) as HTMLDivElement[]
      
      gsap.fromTo(
        titleLines,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.15,
          delay: 0.3,
        }
      )

      // Subtitle animation
      gsap.fromTo(
        '.hero-subtitle',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: 1,
        }
      )

      // CTA buttons animation
      gsap.fromTo(
        '.hero-cta',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: 1.2,
          stagger: 0.1,
        }
      )

      // Stats animation
      gsap.fromTo(
        '.hero-stat',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: 1.5,
          stagger: 0.08,
        }
      )

      // Scroll indicator
      gsap.fromTo(
        '.scroll-indicator',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: 2,
          repeat: -1,
          yoyo: true,
        }
      )

      // Parallax on scroll
      gsap.to('.hero-bg-layer', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Title parallax
      gsap.to('.hero-title-container', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Fade out hero content on scroll
      gsap.to('.hero-content', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'center center',
          end: 'bottom center',
          scrub: 1,
        },
      })
    }, hero)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={heroRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Three.js Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <ThreeBackground variant="particles" color1="#D4A843" color2="#00BFA6" color3="#6B3FA0" />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-ab-black/80 via-ab-black/40 to-ab-black/80" aria-hidden="true" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 z-10 grid-pattern opacity-30" aria-hidden="true" />

      {/* Noise texture */}
      <div className="absolute inset-0 z-10 noise-overlay" aria-hidden="true" />

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-7xl px-6 py-20">
        <div className="hero-content">
          {/* Top badge */}
          <ScrollReveal delay={0.1} y={20} duration={0.6}>
            <div className="flex items-center gap-3 mb-8">
              <span className="px-4 py-1.5 text-xs font-medium tracking-widest uppercase bg-gradient-to-r from-ab-gold/20 to-ab-teal/20 border border-ab-gold/30 rounded-full text-ab-gold">
                XpressLyfe Brand
              </span>
              <span className="text-ab-gold/50 font-mono text-xs tracking-wider">EST. 2004</span>
            </div>
          </ScrollReveal>

          {/* Main Title */}
          <div className="hero-title-container mb-6">
            <div className="flex flex-col gap-2 md:gap-3">
              <ScrollReveal as="div" delay={0.3} y={0} duration={1.2} className="overflow-hidden">
                <TextReveal
                  as="h1"
                  className="text-hero font-bold tracking-tight leading-[0.9] text-white"
                  duration={1}
                  stagger={0.03}
                >
                  AB XPRESSION
                </TextReveal>
              </ScrollReveal>

              <ScrollReveal as="div" delay={0.45} y={0} duration={1.2} className="overflow-hidden">
                {/* splitWords=false: the real bug here wasn't spacing --
                    it was this gradient/bg-clip-text heading getting torn
                    into per-word inline-block spans by the default
                    word-stagger reveal. Chromium visibly double-paints
                    (ghosts) a background-clip:text gradient once it has
                    multiple transformed children; confirmed by swapping
                    this to a solid color with everything else identical,
                    which rendered perfectly clean. See the splitWords doc
                    comment on TextRevealProps for the full explanation. */}
                <TextReveal
                  as="h1"
                  className="text-hero font-bold tracking-tight leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-ab-gold via-ab-teal to-ab-purple"
                  duration={1}
                  splitWords={false}
                >
                  ABUNDANCE &amp; BALANCE
                </TextReveal>
              </ScrollReveal>

              <ScrollReveal as="div" delay={0.6} y={0} duration={1.2} className="overflow-hidden">
                <TextReveal
                  as="h1"
                  className="text-hero-sm font-bold tracking-tight leading-[0.95] text-ab-gold/80"
                  duration={1}
                  stagger={0.03}
                >
                  XPRESSED
                </TextReveal>
              </ScrollReveal>
            </div>
          </div>

          {/* Subtitle */}
          <ScrollReveal delay={0.9} y={30} duration={0.8} className="max-w-2xl">
            <p className="hero-subtitle body-lg text-ab-white/70 leading-relaxed">
              Melodic Rap Artist • Producer • Engineer • 20+ Years Crafting Sound
              <br />
              <span className="text-ab-gold font-medium">Los Angeles / DMV</span>
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={1.1} y={30} duration={0.8} className="hero-cta flex flex-wrap gap-4 mb-16">
            <MagneticButton 
              variant="gold" 
              size="lg" 
              href="https://distrokid.com/hyperfollow/kiiingabundance/purple-lamborgini"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Listen to Purple Lamborghini on all platforms"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Play Purple Lamborghini
            </MagneticButton>
            <MagneticButton 
              variant="outline" 
              size="lg" 
              href="#music"
              aria-label="Explore music catalog"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.82-1.5 3.3-3.3 3.3H5.7C3.9 22.3 2.4 20.8 2.4 19V6.7c0-1.82 1.5-3.3 3.3-3.3H12c1.82 0 3.3 1.5 3.3 3.3v13z" />
              </svg>
              Explore Music
            </MagneticButton>
            <MagneticButton 
              variant="ghost" 
              size="lg" 
              href="#beats"
              aria-label="Browse beat store"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Beat Store
            </MagneticButton>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal delay={1.3} stagger={0.08} className="hero-stats grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="hero-stat text-center glass-gold p-6 rounded-2xl">
              <div className="text-3xl md:text-4xl font-bold text-ab-gold"><CountUp value="20+" /></div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Years Artist</div>
            </div>
            <div className="hero-stat text-center glass-gold p-6 rounded-2xl">
              <div className="text-3xl md:text-4xl font-bold text-ab-teal"><CountUp value="12+" /></div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Years Producer</div>
            </div>
            <div className="hero-stat text-center glass-gold p-6 rounded-2xl">
              <div className="text-3xl md:text-4xl font-bold text-ab-purple"><CountUp value="3" duration={0.8} /></div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Albums Released</div>
            </div>
            <div className="hero-stat text-center glass-gold p-6 rounded-2xl">
              <div className="text-3xl md:text-4xl font-bold text-ab-gold"><CountUp value="500+" /></div>
              <div className="text-sm text-ab-white/60 mt-1 tracking-wide uppercase">Beats Crafted</div>
            </div>
          </ScrollReveal>

          {/* Scroll indicator */}
          <div className="scroll-indicator flex flex-col items-center gap-2 text-ab-white/40">
            <span className="text-xs tracking-widest uppercase">Scroll to Explore</span>
            <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}