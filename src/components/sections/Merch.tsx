'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { HoodieIcon, TeeIcon, CapIcon, BeanieIcon, PosterIcon, type IconProps } from '@/components/ui/icons'
import { useTilt } from '@/hooks/useTilt'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { scrollToId } from '@/lib/scrollTo'

function MerchItemIcon({ id, ...props }: IconProps & { id: string }) {
  if (id.includes('hoodie')) return <HoodieIcon {...props} />
  if (id.includes('tee')) return <TeeIcon {...props} />
  if (id.includes('hat')) return <CapIcon {...props} />
  if (id.includes('beanie')) return <BeanieIcon {...props} />
  if (id.includes('poster')) return <PosterIcon {...props} />
  return null
}

gsap.registerPlugin(ScrollTrigger)

const merchItems = [
  {
    id: 'hoodie-abundance',
    name: 'Abundance Hoodie',
    desc: 'Heavyweight 450gsm cotton, embroidered chest logo, custom drawstrings',
    price: '$85',
    color: 'from-gray-900 via-gray-700 to-black',
    images: ['/merch/hoodie-abundance-1.jpg', '/merch/hoodie-abundance-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    featured: true,
  },
  {
    id: 'tee-balance',
    name: 'Balance Tee',
    desc: 'Premium 200gsm organic cotton, screen printed front & back, relaxed fit',
    price: '$35',
    color: 'from-white via-gray-100 to-gray-200',
    images: ['/merch/tee-balance-1.jpg', '/merch/tee-balance-2.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    featured: false,
  },
  {
    id: 'tee-xpresslyfe',
    name: 'XpressLyfe Tee',
    desc: 'Vintage wash 180gsm cotton, distressed print, oversized boxy fit',
    price: '$40',
    color: 'from-amber-900 via-yellow-700 to-orange-900',
    images: ['/merch/tee-xpresslyfe-1.jpg', '/merch/tee-xpresslyfe-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    featured: false,
  },
  {
    id: 'hat-abundance',
    name: 'Abundance Dad Hat',
    desc: 'Unstructured cotton twill, embroidered 3D logo, adjustable strap, one size',
    price: '$28',
    color: 'from-gray-900 via-gray-700 to-black',
    images: ['/merch/hat-abundance-1.jpg', '/merch/hat-abundance-2.jpg'],
    sizes: ['OS'],
    featured: false,
  },
  {
    id: 'beanie-balance',
    name: 'Balance Beanie',
    desc: 'Rib-knit acrylic, cuffed style, woven label, one size fits most',
    price: '$25',
    color: 'from-teal-900 via-emerald-700 to-cyan-900',
    images: ['/merch/beanie-balance-1.jpg', '/merch/beanie-balance-2.jpg'],
    sizes: ['OS'],
    featured: false,
  },
  {
    id: 'poster-collection',
    name: 'Album Art Poster Set',
    desc: '3-pack 18x24 matte posters, album covers from full discography',
    price: '$45',
    color: 'from-purple-900 via-pink-700 to-red-900',
    images: ['/merch/poster-set-1.jpg', '/merch/poster-set-2.jpg'],
    sizes: ['OS'],
    featured: true,
  },
]

// Pulled out of the render loop -- useTilt is a hook, so it can't be
// called inside Array.map's callback (see the identical note in Music.tsx).
function MerchCard({ item, onOpen }: { item: (typeof merchItems)[number]; onOpen: () => void }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLElement>(7)
  return (
    <article
      ref={ref}
      className={`merch-card group relative glass-gold rounded-3xl overflow-hidden cursor-pointer will-change-transform ${item.featured ? 'featured border-ab-gold/30' : ''}`}
      onClick={onOpen}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      aria-label={`View ${item.name} - ${item.price}`}
    >
      <div className="relative aspect-square overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} transition-transform duration-700 group-hover:scale-110`} />
        <div className="absolute inset-0 bg-black/20" />

        {/* Placeholder for product image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="opacity-50 group-hover:opacity-100 transition-opacity" aria-hidden="true">
            <MerchItemIcon id={item.id} className="w-20 h-20 text-white" />
          </div>
        </div>

        {item.featured && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-bold bg-ab-gold text-ab-black rounded-full">Featured</span>
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div className="flex gap-1">
            {item.sizes.slice(0, 3).map((size) => (
              <span key={size} className="px-2 py-1 text-xs bg-black/70 backdrop-blur text-ab-white rounded">{size}</span>
            ))}
            {item.sizes.length > 3 && (
              <span className="px-2 py-1 text-xs bg-black/70 backdrop-blur text-ab-white/70 rounded">+{item.sizes.length - 3}</span>
            )}
          </div>
          <span className="text-2xl font-bold text-ab-gold">{item.price}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-ab-gold transition-colors">{item.name}</h3>
        <p className="text-ab-white/60 text-sm line-clamp-2">{item.desc}</p>
      </div>
    </article>
  )
}

export function Merch() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeItem, setActiveItem] = useState<typeof merchItems[0] | null>(null)
  const [currentImage, setCurrentImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const merchModalRef = useRef<HTMLDivElement>(null)
  const closeMerchModal = useCallback(() => setActiveItem(null), [])
  useFocusTrap(merchModalRef, activeItem !== null, closeMerchModal)

  useEffect(() => {
    if (!activeItem) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prevOverflow }
  }, [activeItem])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.merch-card').forEach((card: any, i) => {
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

      // NOTE: the old perpetual float on featured cards was removed -- an
      // infinite yoyo that never settles made the cards unstable to click
      // targets (and fought reduced-motion expectations). Featured state is
      // already carried by the gold border + badge.
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      id="merch"
      className="relative min-h-screen bg-ab-black overflow-hidden"
      aria-labelledby="merch-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-ab-gold/5 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-ab-teal/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-15" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-30">
        {/* Header */}
        <ScrollReveal y={40} className="mb-16 text-center flex flex-col items-center">
          <span className="inline-block px-4 py-2 text-xs font-medium tracking-widest uppercase text-ab-gold bg-ab-gold/10 border border-ab-gold/20 rounded-full mb-4">
            XpressLyfe Brand
          </span>
          <h2 id="merch-heading" className="text-display font-bold text-white mb-6">
            Official Merch
          </h2>
          <p className="body-lg text-ab-white/60 max-w-2xl mb-8">
            Premium streetwear meets artist merch. Heavy fabrics, custom details, limited runs.
            Wear the mindset.
          </p>
          <MagneticButton variant="ghost" href="#contact">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            Inquire to Order
          </MagneticButton>
        </ScrollReveal>

        {/* Merch Grid */}
        <ScrollReveal stagger={0.1} y={30}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {merchItems.map((item) => (
              <MerchCard
                key={item.id}
                item={item}
                onOpen={() => { setActiveItem(item); setCurrentImage(0); setSelectedSize(item.sizes[0]) }}
              />
            ))}
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal delay={0.5} y={30} className="mt-20 text-center">
          <MagneticButton variant="gold" size="xl" href="#contact">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            Inquire About Merch
          </MagneticButton>
        </ScrollReveal>
      </div>

      {/* Merch Modal */}
      {activeItem && (
        <div
          ref={merchModalRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm focus:outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="merch-title"
          tabIndex={-1}
          onClick={closeMerchModal}
        >
          <div
            className="relative glass-gold rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center text-white hover:text-ab-gold transition-colors"
              onClick={closeMerchModal}
              aria-label="Close product details"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>

            <div className="aspect-square rounded-2xl overflow-hidden mb-6 relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${activeItem.color}`} />
              <div className="relative z-10 flex items-center justify-center h-full">
                <div aria-hidden="true">
                  <MerchItemIcon id={activeItem.id} className="w-28 h-28 text-white" />
                </div>
              </div>
              
              {/* Image carousel indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {activeItem.images.map((_, i) => (
                  <button
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${i === currentImage ? 'w-6 bg-ab-gold' : 'bg-ab-white/40'}`}
                    onClick={(e) => { e.stopPropagation(); setCurrentImage(i); }}
                    aria-label={`View image ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <span className="text-xs font-medium text-ab-gold tracking-widest uppercase">XpressLyfe Brand</span>
            <h2 id="merch-title" className="text-3xl font-bold text-white mt-2">{activeItem.name}</h2>
            <p className="text-ab-white/60 mt-1">{activeItem.desc}</p>
            <p className="text-3xl font-bold text-ab-gold mt-4">{activeItem.price}</p>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-ab-white/50 uppercase tracking-wider mb-3">Select Size</h4>
              <div className="flex flex-wrap gap-2">
                {activeItem.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                    className={`px-4 py-2 text-sm font-medium glass-gold border rounded-lg transition-colors ${
                      selectedSize === size
                        ? 'border-ab-gold text-ab-gold bg-ab-gold/10'
                        : 'border-ab-white/10 hover:border-ab-gold/50 hover:text-ab-gold'
                    }`}
                    aria-label={`Select size ${size}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <MagneticButton
                variant="gold"
                size="lg"
                onClick={() => {
                  closeMerchModal()
                  window.setTimeout(() => scrollToId('contact'), 80)
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                Inquire About This Item
              </MagneticButton>
              <MagneticButton variant="outline" size="lg" href="#contact" aria-label="Inquire about custom orders">
                Custom Inquiry
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}