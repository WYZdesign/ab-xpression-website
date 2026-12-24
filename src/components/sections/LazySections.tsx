'use client'

import dynamic from 'next/dynamic'
import { WhenVisible } from '@/components/ui/WhenVisible'

// Heavy below-the-fold sections (Three.js scenes, large catalogs) are split
// into their own chunks and only fetched/mounted as they approach the
// viewport. The outer section ids stay in the DOM from first paint so nav
// anchors and the section indicator keep working.

const LyricVisualizer = dynamic(
  () => import('@/components/sections/LyricVisualizer').then((m) => m.LyricVisualizer),
  { ssr: false }
)
const PhilosophyGarden = dynamic(
  () => import('@/components/sections/PhilosophyGarden').then((m) => m.PhilosophyGarden),
  { ssr: false }
)
const Beats = dynamic(
  () => import('@/components/sections/Beats').then((m) => m.Beats),
  { ssr: false }
)
const BrandWorld = dynamic(
  () => import('@/components/sections/BrandWorld').then((m) => m.BrandWorld),
  { ssr: false }
)

export function LazyLyricVisualizer() {
  return (
    <section id="lyric-visualizer" aria-label="Lyric Visualizer">
      <WhenVisible minHeight="calc(385vh + 430px)">
        <LyricVisualizer />
      </WhenVisible>
    </section>
  )
}

export function LazyPhilosophyGarden() {
  return (
    <section id="philosophy-garden" aria-label="Philosophy Garden">
      <WhenVisible minHeight={670}>
        <PhilosophyGarden />
      </WhenVisible>
    </section>
  )
}

export function LazyBeats() {
  return (
    <section id="beats" aria-label="Beat Store">
      <WhenVisible minHeight="190vh">
        <Beats />
      </WhenVisible>
    </section>
  )
}

export function LazyBrandWorld() {
  return (
    <section id="brand-world" aria-label="XpressLyfe Brand World">
      <WhenVisible minHeight="calc(70vh + 390px)">
        <BrandWorld />
      </WhenVisible>
    </section>
  )
}
