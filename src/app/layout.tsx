import type { Metadata, Viewport } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import { SITE_URL, VERIFIED_LINKS } from '@/lib/site'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

// Using system monospace font to avoid Google Fonts build issues
const jetbrainsMono = { variable: '--font-jetbrains-mono', className: 'font-mono' }

export const metadata: Metadata = {
  // Without this, Next.js falls back to http://localhost:3000 for every
  // relative URL in openGraph/twitter images below -- meaning every link
  // preview (iMessage, Twitter/X, Discord, Facebook) would point at a
  // localhost image and show nothing. Next's own build flagged this.
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AB Xpression | Melodic Rap Artist • Producer • Engineer',
    template: '%s | AB Xpression',
  },
  description: 'AB Xpression - Los Angeles based Melodic Rap Artist, Producer & Engineer with 20+ years experience. XpressLyfe Brand. Abundance & Balance Xpressed.',
  keywords: ['AB Xpression', 'melodic rap', 'hip hop artist', 'music producer', 'audio engineer', 'XpressLyfe', 'beats', 'Los Angeles'],
  authors: [{ name: 'AB Xpression' }],
  creator: 'AB Xpression',
  publisher: 'XpressLyfe Brand',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'AB Xpression',
    title: 'AB Xpression | Melodic Rap Artist • Producer • Engineer',
    description: 'Los Angeles based Melodic Rap Artist, Producer & Engineer with 20+ years experience. XpressLyfe Brand.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AB Xpression - Abundance & Balance Xpressed',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AB Xpression | Melodic Rap Artist',
    description: 'Los Angeles based Melodic Rap Artist, Producer & Engineer. XpressLyfe Brand.',
    images: ['/og-image.png'],
    creator: '@abxpression',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} lenis`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://distrokid.com" />
        <link rel="dns-prefetch" href="https://beatstars.com" />
        <link rel="dns-prefetch" href="https://beacons.ai" />
        <noscript>
          <style>{`.loading-screen { display: none !important; } html.is-loading, html.is-loading body { overflow: auto !important; }`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <LoadingScreen />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'MusicGroup',
              name: 'AB Xpression',
              alternateName: ['ABXpression', 'AB TheArtist'],
              url: SITE_URL,
              image: `${SITE_URL}/og-image.png`,
              genre: ['Hip-Hop/Rap', 'Melodic Rap'],
              description:
                'Los Angeles based Melodic Rap Artist, Producer & Engineer. XpressLyfe Brand. Abundance & Balance Xpressed.',
              sameAs: [
                VERIFIED_LINKS.spotifyArtist,
                VERIFIED_LINKS.appleArtist,
                VERIFIED_LINKS.youtube,
                VERIFIED_LINKS.instagram,
                VERIFIED_LINKS.tiktok,
                VERIFIED_LINKS.threads,
                VERIFIED_LINKS.soundcloud,
                VERIFIED_LINKS.beatstars,
                VERIFIED_LINKS.beacons,
              ],
            }),
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}