/**
 * Real milestone data, carried over verbatim from the previous flat
 * timeline in About.tsx (not invented for this feature) -- Timeline
 * Tunnel is a new 3D presentation of the same verified journey, not new
 * content. If more milestones are added later, add them here and
 * TimelineTunnel.tsx picks them up automatically.
 */
export interface TimelineMilestone {
  year: number
  title: string
  description: string
}

export const timelineMilestones: TimelineMilestone[] = [
  { year: 2004, title: 'Started Writing', description: 'Began writing lyrics at 16, using music as therapy and self-expression.' },
  { year: 2008, title: 'First Studio Session', description: 'Recorded first tracks, learned production basics, fell in love with engineering.' },
  { year: 2012, title: 'Producer Journey', description: 'Spent 12+ years mastering production, mixing, and mastering for self and others.' },
  { year: 2016, title: 'Teen Health Expo', description: 'Performed and spoke at Teen Health Expo, combining music with mental health advocacy.' },
  { year: 2019, title: 'Sanctuary Fashion Week LA', description: 'Runway model for Sanctuary Fashion Week, merging music with fashion culture.' },
  { year: 2020, title: 'Kennedy Center', description: 'Performed at Kennedy Center Millennium Stage, Washington DC -- acting & music fusion.' },
  { year: 2024, title: 'XpressLyfe Brand Launch', description: 'Launched XpressLyfe brand -- merch, beats, content, motivational speaking.' },
  { year: 2025, title: 'Purple Lamborghini Release', description: 'Released "Purple Lamborghini" -- the single that found its own audience.' },
]
