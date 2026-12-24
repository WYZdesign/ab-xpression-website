import { Navigation } from '@/components/ui/Navigation'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { TrailCursor } from '@/components/ui/TrailCursor'
import { MarqueeBanner } from '@/components/ui/MarqueeBanner'
import { SectionIndicator } from '@/components/ui/SectionIndicator'
import { BackToTop } from '@/components/ui/BackToTop'
import { Hero } from '@/components/sections/Hero'
import { ABOperatingSystem } from '@/components/sections/ABOperatingSystem'
import { About } from '@/components/sections/About'
import { Gallery } from '@/components/sections/Gallery'
import { ContentHub } from '@/components/sections/ContentHub'
import { Music } from '@/components/sections/Music'
import { LazyLyricVisualizer, LazyPhilosophyGarden, LazyBeats, LazyBrandWorld } from '@/components/sections/LazySections'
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
      <BackToTop />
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
        <LazyLyricVisualizer />
        <LazyPhilosophyGarden />
        <LazyBeats />
        <LazyBrandWorld />
        <Merch />
        <Videos />
        <StreamingIntegration />
        <Contact />
      </main>
      <Footer />
    </>
  )
}