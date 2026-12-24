'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { MicIcon, KeysIcon, NewspaperIcon, EnvelopeIcon, CameraIcon, ThreadsIcon, YouTubeIcon, TikTokIcon, BeatStarsIcon, SpotifyIcon } from '@/components/ui/icons'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

// Same fix as About.tsx's ROLE_ACCENTS: Tailwind can't see a class name
// built by concatenating a prefix with a runtime variable, so each
// brand accent needs its full literal class string here.
const CONTACT_ACCENTS: Record<string, { viaFaint: string; via: string }> = {
  'ab-gold': { viaFaint: 'via-ab-gold/5', via: 'via-ab-gold' },
  'ab-teal': { viaFaint: 'via-ab-teal/5', via: 'via-ab-teal' },
  'ab-purple': { viaFaint: 'via-ab-purple/5', via: 'via-ab-purple' },
}

// Only one inbox is confirmed for the artist: abxpressionworkmusic@gmail.com
// (given by Torree). The old booking@/beats@/press@abxpression.com addresses
// lived on a domain that doesn't exist yet (NXDOMAIN), so every card points
// at the real inbox with a category-specific subject line instead.
const CONTACT_EMAIL = 'abxpressionworkmusic@gmail.com'
const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`

const contactMethods = [
  {
    id: 'booking',
    title: 'Booking & Features',
    desc: 'Verses, hooks, live performances, speaking engagements',
    Icon: MicIcon,
    email: CONTACT_EMAIL,
    color: 'ab-gold',
    href: mailto('Booking & Features'),
  },
  {
    id: 'production',
    title: 'Production & Beats',
    desc: 'Custom beats, mixing, mastering, stem delivery',
    Icon: KeysIcon,
    email: CONTACT_EMAIL,
    color: 'ab-teal',
    href: mailto('Production & Beats'),
  },
  {
    id: 'press',
    title: 'Press & Media',
    desc: 'Interviews, features, press kit, media inquiries',
    Icon: NewspaperIcon,
    email: CONTACT_EMAIL,
    color: 'ab-purple',
    href: mailto('Press & Media'),
  },
  {
    id: 'general',
    title: 'General Inquiries',
    desc: 'Collabs, sync licensing, brand partnerships, other',
    Icon: EnvelopeIcon,
    email: CONTACT_EMAIL,
    color: 'ab-gold',
    href: mailto('General Inquiry'),
  },
]

const socialLinks = [
  { name: 'Instagram', Icon: CameraIcon, url: 'https://instagram.com/abxpression', color: 'from-purple-600 via-pink-600 to-orange-600' },
  { name: 'YouTube', Icon: YouTubeIcon, url: 'https://youtube.com/@abxpressland', color: 'from-red-600 to-red-700' },
  { name: 'TikTok', Icon: TikTokIcon, url: 'https://tiktok.com/@ab_theartist', color: 'from-pink-600 via-purple-600 to-blue-600' },
  { name: 'Threads', Icon: ThreadsIcon, url: 'https://www.threads.com/@abxpression', color: 'from-slate-700 to-slate-900' },
  { name: 'BeatStars', Icon: BeatStarsIcon, url: 'https://beatstars.com/abundantbeatzz', color: 'from-yellow-600 to-amber-700' },
  { name: 'Spotify', Icon: SpotifyIcon, url: 'https://open.spotify.com/artist/3IGPq1TjPEeX6kSy3xYykc', color: 'from-green-600 to-green-700' },
]

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formError, setFormError] = useState<string | null>(null)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterState, setNewsletterState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'booking',
    message: '',
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Contact methods
      gsap.utils.toArray('.contact-method').forEach((card: any, i) => {
        gsap.fromTo(card,
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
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

      // Form
      gsap.fromTo('.contact-form',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.3,
          scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Social links
      gsap.utils.toArray('.social-link').forEach((link: any, i) => {
        gsap.fromTo(link,
          { y: 40, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.5)',
            delay: i * 0.05,
            scrollTrigger: {
              trigger: link,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Input focus animations
      gsap.utils.toArray('.form-input').forEach((input: any) => {
        input.addEventListener('focus', () => {
          gsap.to(input, { scale: 1.01, duration: 0.2, ease: 'power2.out' })
        })
        input.addEventListener('blur', () => {
          gsap.to(input, { scale: 1, duration: 0.2, ease: 'power2.out' })
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')
    setFormError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, kind: 'contact' }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.ok) {
        setFormError(result.error || 'Something went wrong. Please email abxpressionworkmusic@gmail.com directly.')
        setFormState('error')
        return
      }
      setFormState('success')
      setFormData({ name: '', email: '', subject: 'booking', message: '' })
      setTimeout(() => setFormState('idle'), 5000)
    } catch {
      setFormError('Network error. Please email abxpressionworkmusic@gmail.com directly.')
      setFormState('error')
    }
  }

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setNewsletterState('submitting')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail.trim(), kind: 'newsletter' }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.ok) {
        setNewsletterState('error')
        return
      }
      setNewsletterState('success')
      setNewsletterEmail('')
      setTimeout(() => setNewsletterState('idle'), 5000)
    } catch {
      setNewsletterState('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section 
      ref={sectionRef} 
      id="contact"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-ab-teal/5 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-15" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Header */}
        <ScrollReveal y={40} className="mb-16 text-center">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
            Get In Touch
          </span>
          <h2 id="contact-heading" className="text-display font-bold text-white mb-4">
            Let's Work
            <br />
            <span className="text-ab-gold">Together</span>
          </h2>
          <p className="body-lg text-ab-white/60 max-w-2xl mx-auto">
            Whether you need a verse, a custom beat, a mix/master, or a motivational speaker for your event — 
            let's make something happen.
          </p>
        </ScrollReveal>

        {/* Contact Methods */}
        <ScrollReveal stagger={0.1} y={30} className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method) => (
              <article
                key={method.id}
                className="contact-method group relative glass-gold rounded-3xl p-8 transition-all duration-500 hover:border-ab-gold/30 hover:scale-[1.02]"
              >
                <div className={clsx('absolute inset-0 bg-gradient-to-br from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl', CONTACT_ACCENTS[method.color].viaFaint)} />
                <div className="relative z-10">
                  <div className="mb-4 inline-flex drop-shadow-[0_0_20px_rgba(212,168,67,0.5)]">
                    <method.Icon className="w-9 h-9 text-ab-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
                  <p className="text-ab-white/60 text-sm mb-4">{method.desc}</p>
                  <a
                    href={method.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ab-gold hover:text-ab-gold-light transition-colors"
                  >
                    {method.email}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
                  </a>
                </div>
                <div className={clsx('absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left', CONTACT_ACCENTS[method.color].via)} aria-hidden="true" />
              </article>
            ))}
          </div>
        </ScrollReveal>

        {/* Form & Social */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <ScrollReveal y={30} className="lg:col-span-2">
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form glass-gold rounded-3xl p-8" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="relative">
                  <label htmlFor="name" className="block text-sm font-medium text-ab-white/70 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input w-full px-4 py-3 bg-ab-dark-gray border border-ab-white/10 rounded-xl text-white placeholder-ab-white/30 focus:outline-none focus:ring-2 focus:ring-ab-gold focus:border-transparent transition-all"
                    placeholder="Your name"
                    aria-required="true"
                    disabled={formState === 'submitting'}
                  />
                </div>
                <div className="relative">
                  <label htmlFor="email" className="block text-sm font-medium text-ab-white/70 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input w-full px-4 py-3 bg-ab-dark-gray border border-ab-white/10 rounded-xl text-white placeholder-ab-white/30 focus:outline-none focus:ring-2 focus:ring-ab-gold focus:border-transparent transition-all"
                    placeholder="your@email.com"
                    aria-required="true"
                    disabled={formState === 'submitting'}
                  />
                </div>
              </div>
              
              <div className="relative mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-ab-white/70 mb-2">Inquiry Type</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input w-full px-4 py-3 bg-ab-dark-gray border border-ab-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-ab-gold focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-10"
                  disabled={formState === 'submitting'}
                >
                  <option value="booking">Booking & Features</option>
                  <option value="production">Production & Beats</option>
                  <option value="press">Press & Media</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>
              
              <div className="relative mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-ab-white/70 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="form-input w-full px-4 py-3 bg-ab-dark-gray border border-ab-white/10 rounded-xl text-white placeholder-ab-white/30 focus:outline-none focus:ring-2 focus:ring-ab-gold focus:border-transparent transition-all resize-none"
                  placeholder="Tell me about your project, timeline, budget, and what you're looking for..."
                  aria-required="true"
                  disabled={formState === 'submitting'}
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <MagneticButton 
                  type="submit" 
                  variant="gold" 
                  size="lg" 
                  className="w-full sm:w-auto"
                  disabled={formState === 'submitting'}
                >
                  {formState === 'submitting' ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-ab-black" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                      Sending...
                    </>
                  ) : formState === 'success' ? (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                      Message Sent!
                    </>
                  ) : (
                    <>
                      {/* Paper-airplane "send" icon -- the previous icon here
                          (an up-arrow with a vertical stem, no arrowhead) was
                          visually indistinguishable from a caution/warning
                          triangle on the site's primary CTA button, caught
                          in a visual audit. */}
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12 3.269 3.125A59.769 59.769 0 0121.485 12 59.768 59.768 0 013.27 20.875L5.999 12Zm0 0h7.5"/></svg>
                      Send Message
                    </>
                  )}
                </MagneticButton>
                
                {formState === 'success' && (
                  <div className="flex items-center gap-2 text-sm text-ab-teal animate-fade-in">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                    We'll get back to you within 24-48 hours
                  </div>
                )}
              </div>
              {formState === 'error' && formError && (
                <div role="alert" className="mt-4 flex items-start gap-2 text-sm text-red-400">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
                  <span>
                    {formError}{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Website Inquiry: ${formData.subject}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`}
                      className="underline hover:text-ab-gold transition-colors"
                    >
                      Open a pre-filled email draft
                    </a>{' '}
                    or write to{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-ab-gold transition-colors">{CONTACT_EMAIL}</a>
                  </span>
                </div>
              )}
            </form>
          </ScrollReveal>

          {/* Social Links */}
          <ScrollReveal stagger={0.08} y={30}>
            <div className="space-y-3">
              <h3 className="text-heading font-bold text-white mb-6">Follow the Movement</h3>
              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link group relative flex items-center gap-4 glass-gold rounded-2xl p-4 overflow-hidden transition-all duration-300 hover:scale-105"
                    aria-label={`Follow on ${social.name}`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    <div className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center bg-ab-dark-gray group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                      <social.Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="relative z-10 flex-1">
                      <span className="font-medium text-white group-hover:text-ab-gold transition-colors">{social.name}</span>
                      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-ab-gold transition-all duration-300 group-hover:w-full" aria-hidden="true" />
                    </div>
                    <svg className="relative z-10 w-5 h-5 text-ab-white/40 group-hover:text-ab-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
                  </a>
                ))}
              </div>
              
              {/* Newsletter */}
              <div className="mt-8 pt-8 border-t border-ab-white/10 glass-gold rounded-2xl p-6">
                <h4 className="text-lg font-bold text-white mb-2">Stay Updated</h4>
                <p className="text-ab-white/60 text-sm mb-4">New music, beats, merch drops, and exclusive content. No spam.</p>
                <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
                  {/* min-w-0 is load-bearing here: a flex item's default
                      min-width is `auto`, which for an <input> is its
                      intrinsic content width (the browser's default ~20
                      character minimum), not 0 -- so without this,
                      flex-1 can't actually shrink the input to fit a
                      narrow mobile card, and the submit button gets
                      pushed past the card's edge and clipped. Found via
                      a mobile-viewport visual audit. */}
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 min-w-0 px-4 py-3 bg-ab-dark-gray border border-ab-white/10 rounded-xl text-white placeholder-ab-white/30 focus:outline-none focus:ring-2 focus:ring-ab-gold focus:border-transparent"
                    aria-label="Email for newsletter"
                    disabled={newsletterState === 'submitting'}
                  />
                  <MagneticButton type="submit" variant="gold" size="md" aria-label="Subscribe to newsletter" disabled={newsletterState === 'submitting'}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12 3.269 3.125A59.769 59.769 0 0121.485 12 59.768 59.768 0 013.27 20.875L5.999 12Zm0 0h7.5"/></svg>
                  </MagneticButton>
                </form>
                {newsletterState === 'success' && (
                  <p className="mt-2 text-sm text-ab-teal">You're on the list.</p>
                )}
                {newsletterState === 'error' && (
                  <p role="alert" className="mt-2 text-sm text-red-400">
                    Couldn't subscribe. Email{' '}
                    <a href="mailto:abxpressionworkmusic@gmail.com" className="underline hover:text-ab-gold transition-colors">abxpressionworkmusic@gmail.com</a>
                  </p>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}