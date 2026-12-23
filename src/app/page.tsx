import { Navigation } from '@/components/ui/Navigation'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { TrailCursor } from '@/components/ui/TrailCursor'
import { MarqueeBanner } from '@/components/ui/MarqueeBanner'
import { SectionIndicator } from '@/components/ui/SectionIndicator'
import { Hero } from '@/components/sections/Hero'
import { ABOperatingSystem } from '@/components/sections/ABOperatingSystem'
import { About } from '@/components/sections/About'
import { Gallery } from '@/components/sections/Gallery'
import { ContentHub } from '@/components/sections/ContentHub'
import { Music } from '@/components/sections/Music'
import { LyricVisualizer } from '@/components/sections/LyricVisualizer'
import { PhilosophyGarden } from '@/components/sections/PhilosophyGarden'
import { Beats } from '@/components/sections/Beats'
import { BrandWorld } from '@/components/sections/BrandWorld'
import { Merch } from '@/components/sections/Merch'
import { Videos } from '@/components/sections/Videos'
import { StreamingIntegration } from '@/components/sections/StreamingIntegration'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <TrailCursor />
      <Navigation />
      <SectionIndicator />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <ABOperatingSystem />
        <MarqueeBanner
          items={['XpressLyfe Brand', 'Melodic Rap', 'Producer', 'Engineer', 'Abundance & Balance', 'Los Angeles / DMV']}
        />
        <About />
        <Gallery />
        <ContentHub />
        <Music />
        <section id="lyric-visualizer" aria-label="Lyric Visualizer">
          <LyricVisualizer />
        </section>
        <section id="philosophy-garden" aria-label="Philosophy Garden">
          <PhilosophyGarden />
        </section>
        <Beats />
        <section id="brand-world" aria-label="XpressLyfe Brand World">
          <BrandWorld />
        </section>
        <Merch />
        <Videos />
        <StreamingIntegration />
        <Contact />
      </main>
      <Footer />
    </>
  )
}