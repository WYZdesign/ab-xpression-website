'use client'

import { useState } from 'react'
import { PLACEHOLDER_LYRICS } from '@/lib/lyricParser'

// Pulled from the same placeholder lyric set as LyricVisualizer so the
// Alley doesn't invent a third, disconnected set of invented bars.
const SNIPPETS = [
  PLACEHOLDER_LYRICS['purple-lamborghini'][1]?.text,
  PLACEHOLDER_LYRICS['purple-lamborghini'][4]?.text,
  PLACEHOLDER_LYRICS['special-occasion'][0]?.text,
].filter((s): s is string => Boolean(s))

/**
 * DOM overlay panel shown when the player approaches the Alley block.
 * Each tile is covered by a "paint" layer that drips away on hover
 * (clip-path transition) to reveal a lyric snippet underneath.
 */
export function GraffitiWall() {
  const [revealed, setRevealed] = useState<Set<number>>(new Set())

  return (
    <div className="glass-gold rounded-3xl p-6 max-w-xs pointer-events-auto">
      <p className="font-mono text-xs uppercase tracking-wider text-ab-purple mb-4">The Alley</p>
      <div className="space-y-3">
        {SNIPPETS.map((text, i) => {
          const isRevealed = revealed.has(i)
          return (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setRevealed((prev) => new Set(prev).add(i))}
              onFocus={() => setRevealed((prev) => new Set(prev).add(i))}
              className="relative block w-full text-left overflow-hidden rounded-xl border border-ab-purple/30 bg-ab-purple/10 px-3 py-3 min-h-[3rem]"
            >
              <span className={`text-sm italic transition-opacity duration-500 ${isRevealed ? 'text-ab-white/80 opacity-100' : 'opacity-0'}`}>
                &ldquo;{text}&rdquo;
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-b from-ab-purple/70 to-ab-purple-dark/70 transition-transform duration-700 ease-out origin-top ${
                  isRevealed ? 'scale-y-0' : 'scale-y-100'
                }`}
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 15% 95%, 0 100%)' }}
              />
            </button>
          )
        })}
      </div>
      <p className="text-[11px] text-ab-white/30 mt-3">Hover a tile -- lyrics shown are placeholder demo content</p>
    </div>
  )
}
