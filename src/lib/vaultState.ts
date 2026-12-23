/**
 * PLACEHOLDER DATA -- explicitly approved by Torree (2026-12-23). Stem
 * availability and filenames below are invented demo content, not real
 * stem files. When real stems exist, set `hasRealStems: true` and fill
 * `files` with the real asset list/links; StemVault.tsx renders whatever
 * is here as-is.
 */
export interface StemFile {
  label: string
  kind: 'kick' | 'snare' | 'melody' | 'bass' | 'vocal' | 'fx'
}

export interface VaultChamber {
  id: string
  packName: string
  hasRealStems: false
  isHidden?: boolean
  files: StemFile[]
}

// Pack names match the real Beat Packs grid in Beats.tsx so the vault
// reads as a 3D showcase of the actual catalog, not a parallel invented
// one -- only the per-stem file labels inside each chamber are placeholder.
export const vaultChambers: VaultChamber[] = [
  { id: 'chamber-01', packName: 'Melodic Trap Essentials', hasRealStems: false, files: [
    { label: 'Kick', kind: 'kick' }, { label: 'Snare', kind: 'snare' }, { label: 'Lead Melody', kind: 'melody' }, { label: '808 Bass', kind: 'bass' },
  ]},
  { id: 'chamber-02', packName: 'West Coast Vibes', hasRealStems: false, files: [
    { label: 'Kick', kind: 'kick' }, { label: 'Hat Pattern', kind: 'snare' }, { label: 'Lead Synth', kind: 'melody' }, { label: 'Sub Bass', kind: 'bass' },
  ]},
  { id: 'chamber-03', packName: 'Dark Drill Arsenal', hasRealStems: false, files: [
    { label: 'Kick', kind: 'kick' }, { label: 'Snare', kind: 'snare' }, { label: 'Keys', kind: 'melody' }, { label: 'Slide Bass', kind: 'bass' },
  ]},
  { id: 'chamber-04', packName: 'R&B Soul Collection', hasRealStems: false, files: [
    { label: 'Kick', kind: 'kick' }, { label: 'Brush Snare', kind: 'snare' }, { label: 'Vocal Chop', kind: 'vocal' }, { label: 'Bass', kind: 'bass' },
  ]},
  { id: 'chamber-05', packName: 'Golden Era Boom Bap', hasRealStems: false, files: [
    { label: 'Kick', kind: 'kick' }, { label: 'Snare', kind: 'snare' }, { label: 'Sample Loop', kind: 'fx' }, { label: 'Bass', kind: 'bass' },
  ]},
  { id: 'chamber-06', packName: 'Type Beat Bundle (100)', hasRealStems: false, files: [
    { label: 'Kick', kind: 'kick' }, { label: 'Snare', kind: 'snare' }, { label: 'Lead Melody', kind: 'melody' }, { label: 'Vocal Chop', kind: 'vocal' },
  ]},
  { id: 'chamber-07', packName: 'Unreleased Collab', hasRealStems: false, isHidden: true, files: [
    { label: '???', kind: 'fx' },
  ]},
]
