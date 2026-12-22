'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { clsx } from 'clsx'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = {
  music: [
    { label: 'All Releases', href: 'https://distrokid.com/hyperfollow/kiiingabundance' },
    { label: 'Spotify', href: 'https://open.spotify.com/artist/abxpression' },
    { label: 'Apple Music', href: 'https://music.apple.com/artist/abxpression' },
    { label: 'SoundCloud', href: 'https://soundcloud.com/abxpression' },
    { label: 'YouTube Music', href: 'https://music.youtube.com/channel/abxpression' },
  ],
  beats: [
    { label: 'Beat Store', href: 'https://beatstars.com/abundantbeatzz' },
    { label: 'Licensing', href: '#beats' },
    { label: 'Custom Beats', href: '#contact' },
    { label: 'Mixing & Mastering', href: '#contact' },
    { label: 'Stem Delivery', href: '#contact' },
  ],
  merch: [
    { label: 'XpressLyfe Store', href: 'https://xpresslyfebrand.com' },
    { label: 'Apparel', href: 'https://xpresslyfebrand.com' },
    { label: 'Accessories', href: 'https://xpresslyfebrand.com' },
    { label: 'Posters & Art', href: 'https://xpresslyfebrand.com' },
    { label: 'Limited Drops', href: 'https://xpresslyfebrand.com' },
  ],
  connect: [
    { label: 'Instagram', href: 'https://instagram.com/abxpression' },
    { label: 'YouTube', href: 'https://youtube.com/@abxpression' },
    { label: 'TikTok', href: 'https://tiktok.com/@ab_theartist' },
    { label: 'Twitter/X', href: 'https://twitter.com/abxpression' },
    { label: 'Beacons', href: 'https://beacons.ai/abxpression' },
  ],
}

const pressLinks = [
  { label: 'Press Kit', href: '/press-kit.pdf' },
  { label: 'Bio', href: '#about' },
  { label: 'Photos', href: '#videos' },
  { label: 'Logos', href: '/logos.zip' },
  { label: 'Contact Press', href: 'mailto:press@abxpression.com' },
]

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    const ctx = gsap.context(() => {
      gsap.fromTo('.footer-column',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      gsap.fromTo('.footer-bottom',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.3,
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, footer)

    return () => ctx.revert()
  }, [])

  return (
    <footer 
      ref={footerRef} 
      className="relative bg-ab-black border-t border-ab-white/10 overflow-hidden"
      role="contentinfo"
      aria-label="Footer"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-ab-gold/3 blur-[200px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Main Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-16">
          {/* Brand Column */}
          <div className="footer-column lg:col-span-1">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-ab-gold via-ab-teal to-ab-purple bg-clip-text text-transparent">
                AB XPRESSION
              </span>
              <span className="text-xs font-medium text-ab-gold tracking-widest uppercase">XpressLyfe</span>
            </div>
            <p className="text-ab-white/60 text-sm mb-6 leading-relaxed">
              Melodic Rap Artist • Producer • Engineer • Motivational Speaker
              <br />Abundance & Balance Xpressed
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com/abxpression" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl glass-gold flex items-center justify-center text-ab-white/70 hover:text-ab-gold hover:border-ab-gold/50 transition-all duration-300" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>
              </a>
              <a href="https://youtube.com/@abxpression" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl glass-gold flex items-center justify-center text-ab-white/70 hover:text-ab-gold hover:border-ab-gold/50 transition-all duration-300" aria-label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.592 0 12 0 12s0 4.408.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.408 24 12 24 12s0-4.408-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://tiktok.com/@ab_theartist" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl glass-gold flex items-center justify-center text-ab-white/70 hover:text-ab-gold hover:border-ab-gold/50 transition-all duration-300" aria-label="TikTok">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 1.5c2.61 0 4.75 2.03 4.85 4.58.06.18.1.46.03.69l-.45 1.48c-.08.27-.4.48-.75.38-.29-.08-2.01-.69-4.28-.69s-4.03.61-4.28.69c-.35.1-.67-.12-.75-.38l-.45-1.48c-.07-.23-.03-.51.03-.69C7.25 5.53 9.39 3.5 12 3.5z"/></svg>
              </a>
              <a href="https://twitter.com/abxpression" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl glass-gold flex items-center justify-center text-ab-white/70 hover:text-ab-gold hover:border-ab-gold/50 transition-all duration-300" aria-label="Twitter/X">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
            </div>
          </div>

          {/* Music */}
          <nav className="footer-column" aria-label="Music">
            <h4 className="font-bold text-white mb-4">Music</h4>
            <ul className="space-y-3">
              {footerLinks.music.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-ab-white/60 hover:text-ab-gold transition-colors text-sm flex items-center gap-2">
                    {link.href.includes('distrokid') && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.82-1.5 3.3-3.3 3.3H5.7C3.9 22.3 2.4 20.8 2.4 19V6.7c0-1.82 1.5-3.3 3.3-3.3H12c1.82 0 3.3 1.5 3.3 3.3v13z"/></svg>}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Beats */}
          <nav className="footer-column" aria-label="Beats & Production">
            <h4 className="font-bold text-white mb-4">Beats & Production</h4>
            <ul className="space-y-3">
              {footerLinks.beats.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-ab-white/60 hover:text-ab-teal transition-colors text-sm flex items-center gap-2">
                    {link.href.includes('beatstars') && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 15H6.5c-.83 0-1.5-.67-1.5-1.5v-4c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v4c0 .83-.67 1.5-1.5 1.5z"/></svg>}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Merch */}
          <nav className="footer-column" aria-label="Merch">
            <h4 className="font-bold text-white mb-4">Merch</h4>
            <ul className="space-y-3">
              {footerLinks.merch.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-ab-white/60 hover:text-ab-gold transition-colors text-sm flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a2 2 0 00-2-2H8a2 2 0 00-2 2v4m0 0H8m8 0v4m0-4l-4 4m4-4l4-4"/></svg>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <nav className="footer-column" aria-label="Connect">
            <h4 className="font-bold text-white mb-4">Connect</h4>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-ab-white/60 hover:text-ab-purple transition-colors text-sm flex items-center gap-2">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Press & Legal */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <nav className="footer-column" aria-label="Press">
            <h4 className="font-bold text-white mb-4">Press Kit</h4>
            <ul className="space-y-3">
              {pressLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-ab-white/60 hover:text-ab-gold transition-colors text-sm">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-column md:col-span-3" aria-label="Legal">
            <ul className="flex flex-wrap gap-6 text-sm text-ab-white/50">
              <li><a href="/privacy" className="hover:text-ab-gold transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-ab-gold transition-colors">Terms of Service</a></li>
              <li><a href="/cookies" className="hover:text-ab-gold transition-colors">Cookie Policy</a></li>
              <li><a href="/accessibility" className="hover:text-ab-gold transition-colors">Accessibility</a></li>
            </ul>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom pt-8 border-t border-ab-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm text-ab-white/50">
            <span>© {new Date().getFullYear()} AB Xpression / XpressLyfe Brand</span>
            <span className="font-mono text-ab-gold">All Rights Reserved</span>
          </div>
          
          <div className="flex items-center gap-6">
            <MagneticButton variant="ghost" size="sm" href="#contact">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              Contact
            </MagneticButton>
            <MagneticButton variant="ghost" size="sm" href="https://beacons.ai/abxpression" target="_blank" rel="noopener noreferrer">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
              Link in Bio
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  )
}