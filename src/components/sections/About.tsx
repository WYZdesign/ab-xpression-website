'use client'

import { useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal, TextReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { WhenVisible } from '@/components/ui/WhenVisible'
import { MicIcon, KeysIcon, FaderIcon, MegaphoneIcon, DanceIcon, CameraIcon, EnvelopeIcon } from '@/components/ui/icons'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

// TimelineTunnel imports Three.js. Keep it out of the initial JS bundle and
// only fetch/mount it when the section nears the viewport.
const TimelineTunnel = dynamic(
  () => import('@/components/sections/TimelineTunnel').then((m) => m.TimelineTunnel),
  { ssr: false }
)

const BOOKING_SERVICES = [
  { title: 'Features & Verses', desc: 'Guest verses, hooks, songwriting', subject: 'Booking & Features', Icon: MicIcon },
  { title: 'Custom Beats', desc: 'Original production for your project', subject: 'Production & Beats', Icon: KeysIcon },
  { title: 'Mix & Master', desc: 'Mixing, mastering, stem delivery', subject: 'Mixing & Mastering', Icon: FaderIcon },
  { title: 'Speaking & Events', desc: 'Motivational speaking, live shows', subject: 'Speaking Engagement', Icon: MegaphoneIcon },
]
const BOOKING_EMAIL = 'abxpressionworkmusic@gmail.com'

// Tailwind's compiler only generates a utility class it can find as a
// literal string in source -- `hover:border-${role.color}/50` never
// matches anything because the concatenated class name never appears
// verbatim. This lookup gives it the full literal class string for
// each of the three brand accents instead, so the hover border, glow
// and underline actually render.
const ROLE_ACCENTS: Record<string, { border: string; via: string; viaFaint: string; glow: string }> = {
  'ab-gold': { border: 'hover:border-ab-gold/50', via: 'via-ab-gold', viaFaint: 'via-ab-gold/5', glow: 'drop-shadow-[0_0_20px_rgba(212,168,67,0.6)]' },
  'ab-teal': { border: 'hover:border-ab-teal/50', via: 'via-ab-teal', viaFaint: 'via-ab-teal/5', glow: 'drop-shadow-[0_0_20px_rgba(0,191,166,0.6)]' },
  'ab-purple': { border: 'hover:border-ab-purple/50', via: 'via-ab-purple', viaFaint: 'via-ab-purple/5', glow: 'drop-shadow-[0_0_20px_rgba(107,63,160,0.6)]' },
}

const roles = [
  { Icon: MicIcon, title: 'Melodic Rap Artist', desc: '20+ years crafting authentic melodic hip-hop with conscious lyrics', color: 'ab-gold' },
  { Icon: KeysIcon, title: 'Producer / Beat Maker', desc: '12+ years producing, 500+ beats crafted across genres', color: 'ab-teal' },
  { Icon: FaderIcon, title: 'Mix & Master Engineer', desc: 'Professional mixing/mastering for artists worldwide, radio-ready quality', color: 'ab-purple' },
  { Icon: MegaphoneIcon, title: 'Motivational Speaker', desc: 'Mental health advocate, youth mentor, abundance mindset coach', color: 'ab-gold' },
  { Icon: DanceIcon, title: 'Dancer / Performer', desc: 'Dynamic stage presence, choreography, music video direction', color: 'ab-teal' },
  { Icon: CameraIcon, title: 'Model / Creative', desc: 'Runway, editorial, brand campaigns - visual storytelling', color: 'ab-purple' },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // The old flat timeline's scroll-driven progress line and per-item
      // reveals lived here; that content now renders as the 3D
      // TimelineTunnel below, which drives its own scroll progress
      // directly off getBoundingClientRect (see TimelineTunnel.tsx) and
      // needs no GSAP ScrollTrigger wiring from this component.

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
      // overflow-x-hidden (not overflow-hidden) deliberately: this section
      // clips the horizontal overflow of the background blur circles below,
      // but a plain `overflow-hidden` ancestor also breaks CSS
      // `position: sticky` for TimelineTunnel nested inside it -- any
      // ancestor whose overflow isn't `visible` becomes the sticky
      // containing block, and since that ancestor itself never scrolls (the
      // page scrolls on <body>), the "sticky" element never actually
      // sticks -- it just scrolls past in lockstep with everything else.
      // `overflow-x-hidden` alone isn't enough either: per the CSS overflow
      // spec, setting overflow-x to anything but `visible` forces the
      // *computed* overflow-y to `auto` (browsers won't mix visible/
      // non-visible across axes), and `auto` still creates a scroll
      // container that breaks sticky the same way `hidden` did.
      // `overflow-x-clip` sidesteps this: CSS `clip` was specifically
      // designed to clip content without ever establishing a scroll
      // container, so it doesn't drag overflow-y along with it and
      // doesn't intercept TimelineTunnel's sticky containing block.
      // Found via a Playwright scroll-progress audit: TimelineTunnel's
      // "sticky" child was moving in exact lockstep with its tall wrapper
      // instead of pinning in place, so the 3D ring tunnel flew past in a
      // fraction of a second instead of the intended scroll-driven dolly.
      className="relative min-h-screen bg-ab-black overflow-x-clip"
      aria-labelledby="about-heading"
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-ab-gold/5 blur-[200px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-ab-teal/5 blur-[200px]" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-30">
        {/* Section Header */}
        <ScrollReveal y={40} className="text-center mb-20">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-6">
            The Journey
          </span>
          <TextReveal as="h2" className="text-display font-bold text-white mb-4 text-center" duration={0.8}>
            Abundance &amp; Balance
            <br />
            <span className="text-ab-gold">Xpressed</span>
          </TextReveal>
          <p className="body-lg text-ab-white/60 max-w-3xl mx-auto text-center">
            From writing verses as therapy to building a multi-faceted creative empire.{' '}
            Every chapter builds on the last, no shortcuts, just authentic growth.
          </p>
        </ScrollReveal>

        {/* Roles Grid */}
        <ScrollReveal stagger={0.1} y={30} className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role) => {
              const accent = ROLE_ACCENTS[role.color]
              return (
                <div
                  key={role.title}
                  className={clsx('role-card group relative glass-gold p-8 rounded-3xl overflow-hidden transition-all duration-500', accent.border)}
                >
                  <div className={clsx('absolute inset-0 bg-gradient-to-br from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500', accent.viaFaint)} />
                  <div className="relative z-10">
                    <div className={clsx('mb-4 inline-flex', accent.glow)}>
                      <role.Icon className={clsx('w-10 h-10', role.color === 'ab-gold' && 'text-ab-gold', role.color === 'ab-teal' && 'text-ab-teal', role.color === 'ab-purple' && 'text-ab-purple')} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{role.title}</h3>
                    <p className="text-ab-white/70 leading-relaxed">{role.desc}</p>
                  </div>
                  <div
                    className={clsx('absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left', accent.via)}
                    aria-hidden="true"
                  />
                </div>
              )
            })}
          </div>
        </ScrollReveal>
      </div>

      {/* Timeline Tunnel: 3D spatial memory palace replacing the old flat
          card timeline -- same verified milestones (lib/timelineData.ts),
          new presentation. Deliberately a sibling of the max-w-7xl content
          column above/below, not nested inside it: an immersive full-bleed
          fly-through reads as cramped and off-center when boxed into the
          same ~1232px content column as the text sections, so it breaks
          out to the section's full width before the content column
          resumes for the CTA. */}
      <WhenVisible minHeight="540vh">
        <TimelineTunnel />
      </WhenVisible>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-30">
        {/* Booking panel: replaces the old lone button + empty space */}
        <ScrollReveal delay={0.3} y={30} className="mt-20">
          <div className="relative glass-gold rounded-[2rem] p-8 md:p-12 overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-ab-gold/10 blur-[90px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-ab-teal/10 blur-[90px]" aria-hidden="true" />
            <div className="relative grid grid-cols-1 lg:grid-cols-[1.05fr_1.2fr] gap-10 items-center">
              <div>
                <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
                  Bookings Open
                </span>
                <h3 className="text-display-sm font-bold text-white mb-4">
                  Book AB Xpression
                </h3>
                <p className="text-ab-white/60 leading-relaxed mb-6 max-w-md">
                  Features, custom production, mixing and mastering, or speaking and live shows. Pick what you need and reach out directly.
                </p>
                <div className="flex flex-wrap gap-3">
                  <MagneticButton variant="gold" size="lg" href="#contact" aria-label="Book AB Xpression">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Book AB Xpression
                  </MagneticButton>
                  <MagneticButton variant="outline" size="lg" href={`mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent('Booking Inquiry')}`}>
                    <EnvelopeIcon className="w-5 h-5" />
                    Email Direct
                  </MagneticButton>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BOOKING_SERVICES.map((service) => (
                  <a
                    key={service.title}
                    href={`mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(service.subject)}`}
                    className="group flex items-start gap-3 rounded-2xl border border-ab-white/10 bg-black/30 p-4 hover:border-ab-gold/40 hover:bg-ab-gold/5 transition-all duration-300"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ab-gold/10 text-ab-gold group-hover:bg-ab-gold/20 transition-colors">
                      <service.Icon className="w-5 h-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-white group-hover:text-ab-gold transition-colors">{service.title}</span>
                      <span className="block text-xs text-ab-white/50 mt-0.5">{service.desc}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}