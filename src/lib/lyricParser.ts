/**
 * PLACEHOLDER LYRICS -- explicitly approved by Torree (2026-12-23) as
 * demo filler. These bars are invented stand-ins, not the real lyrics to
 * "Purple Lamborghini" or "Special Occasion ft. DisgoFeva". Replace
 * `PLACEHOLDER_LYRICS` with the real lyric sheets and nothing else in
 * LyricVisualizer.tsx or LyricWaveform.tsx needs to change -- the shape
 * (`LyricLine[]`) is what both components actually consume.
 */
export interface LyricLine {
  text: string
  /** Rough syllable count -> drives bar-segment size in the 3D geometry. */
  syllables: number
  /** -1..1, invented "mood" score -> drives color temperature. */
  valence: number
  /** 0..1, invented rhyme-density score -> drives vertex displacement. */
  rhymeDensity: number
}

export const PLACEHOLDER_LYRICS: Record<string, LyricLine[]> = {
  'purple-lamborghini': [
    { text: 'Riding through the city, lights up on the dash', syllables: 11, valence: 0.6, rhymeDensity: 0.4 },
    { text: 'Purple on the paint job, money in the stash', syllables: 11, valence: 0.7, rhymeDensity: 0.8 },
    { text: 'Started from the bottom, never did it fast', syllables: 10, valence: 0.3, rhymeDensity: 0.5 },
    { text: 'Every single lesson from the last became the past', syllables: 13, valence: 0.4, rhymeDensity: 0.7 },
    { text: 'Abundance in the balance, that\u2019s the way I move', syllables: 10, valence: 0.8, rhymeDensity: 0.3 },
    { text: 'Nothing left to prove, I just do what I do', syllables: 10, valence: 0.9, rhymeDensity: 0.9 },
  ],
  'special-occasion': [
    { text: 'Every night feel like a special occasion', syllables: 11, valence: 0.7, rhymeDensity: 0.3 },
    { text: 'No reason needed, just a vibe and a vision', syllables: 11, valence: 0.6, rhymeDensity: 0.8 },
    { text: 'Smooth over the beat like a wave on the water', syllables: 11, valence: 0.5, rhymeDensity: 0.4 },
    { text: 'Got love for the city, love for my daughter', syllables: 10, valence: 0.8, rhymeDensity: 0.7 },
  ],
}

/** Parses a raw lyric sheet (one line per bar) into LyricLine[] with
 * computed syllable/valence/rhyme stand-ins, for whenever real lyric
 * text is available but not yet annotated. Naive syllable estimate via
 * vowel-group counting -- good enough for a visual driver, not meant to
 * be linguistically precise. */
export function parseLyricSheet(raw: string): LyricLine[] {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((text) => {
      const vowelGroups = text.toLowerCase().match(/[aeiouy]+/g) ?? []
      return {
        text,
        syllables: Math.max(1, vowelGroups.length),
        valence: 0,
        rhymeDensity: 0,
      }
    })
}
