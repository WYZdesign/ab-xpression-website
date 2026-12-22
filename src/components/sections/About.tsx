'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

const journeyData = [
  { year: '2004', title: 'Started Writing', desc: 'Began writing lyrics at 16, using music as therapy and self-expression' },
  { year: '2008', title: 'First Studio Session', desc: 'Recorded first tracks, learned production basics, fell in love with engineering' },
  { year: '2012', title: 'Producer Journey', desc: 'Spent 12+ years mastering production, mixing, and mastering for self and others' },
  { year: '2016', title: 'Teen Health Expo', desc: 'Performed and spoke at Teen Health Expo, combining music with mental health advocacy' },
  { year: '2019', title: 'Sanctuary Fashion Week LA', desc: 'Runway model for Sanctuary Fashion Week, merging music with fashion culture' },
  { year: '2020', title: 'Kennedy Center', desc: 'Performed at Kennedy Center Millennium Stage, Washington DC - acting & music fusion' },
  { year: '2024', title: 'XpressLyfe Brand Launch', desc: 'Launched XpressLyfe brand - merch, beats, content, motivational speaking' },
  { year: '2025', title: 'Purple Lamborghini Release', desc: 'Released viral hit "Purple Lamborghini" - millions of streams across platforms' },
]

const roles = [
  { icon: '🎤', title: 'Melodic Rap Artist', desc: '20+ years crafting authentic melodic hip-hop with conscious lyrics', color: 'ab-gold' },
  { icon: '🎹', title: 'Producer / Beat Maker', desc: '12+ years producing, 500+ beats crafted across genres', color: 'ab-teal' },
  { icon: '🎚️', title: 'Mix & Master Engineer', desc: 'Professional mixing/mastering for artists worldwide, radio-ready quality', color: 'ab-purple' },
  { icon: '🗣️', title: 'Motivational Speaker', desc: 'Mental health advocate, youth mentor, abundance mindset coach', color: 'ab-gold' },
  { icon: '💃', title: 'Dancer / Performer', desc: 'Dynamic stage presence, choreography, music video direction', color: 'ab-teal' },
  { icon: '📸', title: 'Model / Creative', desc: 'Runway, editorial, brand campaigns - visual storytelling', color: 'ab-purple' },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Pin the timeline
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=3000',
        pin: '.timeline-pin',
        pinSpacing: true,
        scrub: 1,
      })

      // Animate timeline items
      gsap.utils.toArray('.timeline-item').forEach((item: any, i) => {
        gsap.fromTo(item, 
          { x: i % 2 === 0 ? -100 : 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 75%',
              end: 'top 25%',
              scrub: 1,
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Progress line
      gsap.fromTo('.timeline-progress',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=3000',
            scrub: 1,
          },
        }
      )

      // Roles hover effect
      gsap.utils.toArray('.role-card').forEach((card: any) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { scale: 1.02, y: -8, duration: 0.3, ease: 'power2.out' })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out' })
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      id="about"
      className="relative min-h-screen bg-ab-black"
      aria-labelledby="about-heading"
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-ab-gold/5 blur-[200px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-ab-teal/5 blur-[200px]" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Section Header */}
        <ScrollReveal y={40} className="text-center mb-20">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-6">
            The Journey
          </span>
          <TextReveal as="h2" className="text-display font-bold text-white mb-4" duration={0.8}>
            Abundance &amp; Balance
            <br />
            <span className="text-ab-gold">Xpressed</span>
          </TextReveal>
          <p className="body-lg text-ab-white/60 max-w-3xl mx-0">
            From writing verses as therapy to building a multi-faceted creative empire. 
            Every chapter builds on the last — no shortcuts, just authentic growth.
          </p>
        </ScrollReveal>

        {/* Roles Grid */}
        <ScrollReveal stagger={0.1} y={30} className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role, i) => (
              <div
                key={role.title}
                ref={(el) => (el ? (document.querySelectorAll('.role-card')[i] = el) : null)}
                className={`role-card group relative glass-gold p-8 rounded-3xl overflow-hidden transition-all duration-500 hover:border-${role.color}/50`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-${role.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="text-5xl mb-4 filter drop-shadow-[0_0_20px_${role.color}]">{role.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{role.title}</h3>
                  <p className="text-ab-white/70 leading-relaxed">{role.desc}</p>
                </div>
                <div 
                  className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-${role.color} to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-pin relative">
            {/* Progress line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2" aria-hidden="true">
              <div className="timeline-progress h-full bg-gradient-to-b from-ab-gold via-ab-teal to-ab-purple rounded-full" />
            </div>

            <div className="relative space-y-16">
              {journeyData.map((item, i) => (
                <ScrollReveal key={item.year} className="timeline-item">
                  <div className="relative flex gap-8 md:gap-12">
                    {/* Year marker */}
                    <div className="relative flex-shrink-0 w-24 md:w-32 text-right pr-6">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-ab-black border-3 border-ab-gold z-10 
                        md:before:content-[''] md:before:absolute md:before:right-[-8px] md:before:top-1/2 md:before:-translate-y-1/2 md:before:w-3 md:before:h-3 md:before:bg-ab-gold md:before:rounded-full" 
                        aria-hidden="true"
                      />
                      <span className="text-2xl md:text-3xl font-bold text-ab-gold font-mono">{item.year}</span>
                    </div>

                    {/* Content */}
                    <div className={`flex-1 ${i % 2 === 0 ? 'md:ml-auto text-right' : ''} relative`}>
                      <div className={`glass-gold p-6 md:p-8 rounded-2xl ${i % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                        <h4 className="text-lg md:text-xl font-bold text-white mb-2">{item.title}</h4>
                        <p className="text-ab-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                      <div 
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-ab-gold"
                        style={{ left: i % 2 === 0 ? 'calc(100% + 20px)' : 'calc(-100% - 24px)' }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.5} y={30} className="mt-20 text-center">
          <MagneticButton variant="gold" size="xl" href="#contact" aria-label="Book AB Xpression for features, production, or speaking">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Book AB Xpression
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  )
}