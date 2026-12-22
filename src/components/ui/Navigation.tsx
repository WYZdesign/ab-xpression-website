'use client'

import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { clsx } from 'clsx'

const navLinks = [
  { label: 'Music', href: '#music' },
  { label: 'Beats', href: '#beats' },
  { label: 'Merch', href: '#merch' },
  { label: 'Videos', href: '#videos' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const ctx = gsap.context(() => {
      gsap.fromTo('.nav-link',
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.05,
          delay: 0.5,
        }
      )
    }, nav)

    return () => ctx.revert()
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <nav 
      ref={navRef}
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled 
          ? 'bg-ab-black/90 backdrop-blur-xl border-b border-ab-white/10 shadow-[0_4px_40px_rgba(0,0,0,0.3)]' 
          : 'bg-transparent'
      )}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-baseline gap-2" aria-label="AB Xpression - Home">
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-ab-gold via-ab-teal to-ab-purple bg-clip-text text-transparent">
              AB XPRESSION
            </span>
            <span className="text-xs font-medium text-ab-gold tracking-widest uppercase hidden md:inline">XpressLyfe</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="nav-link relative text-sm font-medium text-ab-white/80 hover:text-ab-gold transition-colors after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-ab-gold after:transition-all hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </div>
            
            <MagneticButton 
              variant="gold" 
              size="sm" 
              href="https://distrokid.com/hyperfollow/kiiingabundance/purple-lamborgini"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Play Purple Lamborghini"
            >
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              Play
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-12 h-12 rounded-xl glass-gold text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div 
            id="mobile-menu"
            className="md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-ab-black/95 backdrop-blur-xl border-t border-ab-white/10"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="py-6 px-2 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="block px-4 py-3 text-base font-medium text-ab-white/80 hover:text-ab-gold transition-colors rounded-xl hover:bg-ab-white/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-ab-white/10">
                <MagneticButton 
                  variant="gold" 
                  size="lg" 
                  className="w-full"
                  href="https://distrokid.com/hyperfollow/kiiingabundance/purple-lamborgini"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                  Play Purple Lamborghini
                </MagneticButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}