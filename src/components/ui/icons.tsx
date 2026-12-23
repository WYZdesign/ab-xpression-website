'use client'

// Custom line-icon set, replacing every emoji on the site (brand rule:
// no emojis/emoticons anywhere, unique custom graphics instead). One
// consistent style: 24x24 viewBox, currentColor stroke, so each icon
// inherits whatever accent color its card/button already uses.

import type { SVGProps } from 'react'

export type IconProps = SVGProps<SVGSVGElement>

const base: IconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function MicIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v4M8 22h8" />
    </svg>
  )
}

export function KeysIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M7 5v9M11 5v9M15 5v9M19 5v9" />
      <rect x="5.2" y="5" width="2.4" height="6" fill="currentColor" stroke="none" />
      <rect x="9.2" y="5" width="2.4" height="6" fill="currentColor" stroke="none" />
      <rect x="13.2" y="5" width="2.4" height="6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function FaderIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" />
      <circle cx="8" cy="6" r="2" fill="currentColor" stroke="none" />
      <circle cx="16" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MegaphoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1Z" />
      <path d="M16 9a3 3 0 0 1 0 6M19 6a7 7 0 0 1 0 12" />
    </svg>
  )
}

export function DanceIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="4" r="2" />
      <path d="M12 6v6m0 0-4 7m4-7 4 7m-7-10 7-2" />
    </svg>
  )
}

export function CameraIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  )
}

export function NoteIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </svg>
  )
}

export function CloudIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4 4 0 0 1-1 8H7Z" />
    </svg>
  )
}

export function BoxIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m3 7 9-4 9 4-9 4-9-4Z" />
      <path d="M3 7v10l9 4 9-4V7M12 11v10" />
    </svg>
  )
}

export function NewspaperIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="14" height="15" rx="1" />
      <path d="M7 9h6M7 12.5h6M7 16h4" />
      <path d="M17 8h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2" />
    </svg>
  )
}

export function EnvelopeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m4 6.5 8 6.5 8-6.5" />
    </svg>
  )
}

export function HoodieIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 4h6l2 3 3 1v4h-3v9H7v-9H4V8l3-1 2-3Z" />
      <path d="M9 4a3 3 0 0 0 6 0" />
    </svg>
  )
}

export function TeeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8 4 3 7l2 3 2-1v11h10V9l2 1 2-3-5-3-2 2-2-2-4 0Z" />
    </svg>
  )
}

export function CapIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 13c0-4 4-7 9-7s9 3 9 7" />
      <path d="M3 13h13.5a5.5 5.5 0 0 0 5-3" />
      <circle cx="12" cy="6" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function BeanieIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 15a8 8 0 0 1 16 0" />
      <rect x="4" y="15" width="16" height="4" rx="1.5" />
      <path d="M12 4v3" />
    </svg>
  )
}

export function PosterIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="m7 15 3.5-4 3 3L17 10l3 8H4l3-3Z" />
      <circle cx="9" cy="8" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function XMarkIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  )
}

// Platform marks below are deliberately NOT redraws of each service's
// trademarked logo -- they're original glyphs in this site's own line-icon
// style that read as "that kind of platform" (a soundwave for streaming, a
// play badge for video) without reproducing anyone's protected mark.

export function SpotifyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M7 10.5c3-1 7-1 10 .8M6.5 13.5c2.6-.8 6-.8 8.5.6M7 16.3c2-.5 4.5-.5 6.3.5" />
    </svg>
  )
}

export function AppleMusicIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 17.5V7l8-1.6v10" />
      <circle cx="6.8" cy="17.8" r="2.3" />
      <circle cx="14.8" cy="15.6" r="2.3" />
    </svg>
  )
}

export function YouTubeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="3.5" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TikTokIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M11 3v11.5a3.5 3.5 0 1 1-2.8-3.43" />
      <path d="M11 3a5.5 5.5 0 0 0 5.5 5.5V11A8 8 0 0 1 11 9.3" />
    </svg>
  )
}

export function BeatStarsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m12 3 1.8 4.6L18.5 9l-3.6 3 1 5-3.9-2.6L8.1 17l1-5-3.6-3 4.7-1.4L12 3Z" />
    </svg>
  )
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m12 4 2.2 5.5 5.9.4-4.5 3.8 1.5 5.7L12 16.3l-5.1 3.1 1.5-5.7-4.5-3.8 5.9-.4L12 4Z" />
    </svg>
  )
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 8a3.5 3.5 0 0 0-3.5 3.5V16h4.5v-4.5H5.6A2 2 0 0 1 7.5 9.5V8H7Zm9.5 0a3.5 3.5 0 0 0-3.5 3.5V16H17.5v-4.5h-2.4A2 2 0 0 1 17 9.5V8h-.5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  )
}

// Original "linked loops" glyph for Threads -- not the real @-threads
// mark, just two interlocking open loops suggesting a conversation
// thread, in the same stroke style as the rest of this icon set.
export function ThreadsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 7.5c-2.5 0-4 1.8-4 4.5s1.5 4.5 4 4.5c2 0 3.2-1 3.6-2.8" />
      <path d="M15 16.5c2.5 0 4-1.8 4-4.5s-1.5-4.5-4-4.5c-2 0-3.2 1-3.6 2.8" />
      <path d="M9.5 10.2h5" />
    </svg>
  )
}

export function PlayBadgeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M10 8.5v7l6-3.5-6-3.5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

