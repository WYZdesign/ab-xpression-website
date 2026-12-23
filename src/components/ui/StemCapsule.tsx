'use client'

import { StemFile } from '@/lib/vaultState'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const KIND_COLOR: Record<StemFile['kind'], string> = {
  kick: '#D4A843',
  snare: '#00BFA6',
  melody: '#6B3FA0',
  bass: '#E8C56D',
  vocal: '#33D9C1',
  fx: '#8B5FC4',
}

/**
 * One floating stem "capsule" inside an opened vault chamber. Gentle
 * orbital drift via CSS animation (cheap, GPU-composited) rather than a
 * per-frame JS/Three.js update -- these are simple labeled pills, not
 * full 3D meshes, which keeps an open chamber with 4-6 capsules well
 * within the frame budget on mobile.
 */
export function StemCapsule({ stem, index, onSelect }: { stem: StemFile; index: number; onSelect: (stem: StemFile) => void }) {
  const color = KIND_COLOR[stem.kind]
  const delay = `${index * 0.4}s`
  const duration = `${4 + (index % 3)}s`
  const reducedMotion = useReducedMotion()

  return (
    <button
      type="button"
      onClick={() => onSelect(stem)}
      className={`group relative px-4 py-2 rounded-full border text-xs font-mono uppercase tracking-wide transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ab-black ${
        reducedMotion ? '' : 'animate-[stemFloat_var(--dur)_ease-in-out_infinite]'
      }`}
      style={{
        borderColor: `${color}55`,
        color,
        backgroundColor: `${color}14`,
        animationDelay: delay,
        ['--dur' as string]: duration,
      }}
      aria-label={`Preview ${stem.label} stem`}
    >
      {stem.label}
    </button>
  )
}
