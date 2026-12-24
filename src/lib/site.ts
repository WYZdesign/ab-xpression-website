// Canonical site URL used by metadata, sitemap and JSON-LD.
// abxpression.com isn't registered yet (NXDOMAIN), so fall back to the live
// Vercel deployment until the custom domain is connected. Override with
// NEXT_PUBLIC_SITE_URL in Vercel env when the domain goes live.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ab-xpression-website.vercel.app').replace(/\/$/, '')

export const VERIFIED_LINKS = {
  spotifyArtist: 'https://open.spotify.com/artist/3IGPq1TjPEeX6kSy3xYykc',
  spotifyPurpleAlbum: 'https://open.spotify.com/album/1OAbzTtrpfYyYao80Go9h7',
  spotifyPurpleTrack: 'https://open.spotify.com/track/6zA6MqolzXyFclhF1qJri8',
  spotifySpecialOccasion: 'https://open.spotify.com/track/19fgvyjawsIcHQYrHcebkY',
  appleArtist: 'https://music.apple.com/us/artist/abxpression/1789775011',
  appleSpecialOccasion: 'https://music.apple.com/us/album/special-occasion-feat-abxpression/1789775000?i=1789775010',
  soundcloud: 'https://soundcloud.com/user-497001632',
  youtube: 'https://youtube.com/@abxpressland',
  youtubeSpecialOccasion: 'https://youtube.com/watch?v=Mo6AilFKsqU',
  youtubeXpressLyfe: 'https://youtube.com/watch?v=FbUhuSptNn0',
  instagram: 'https://instagram.com/abxpression',
  tiktok: 'https://tiktok.com/@ab_theartist',
  threads: 'https://www.threads.com/@abxpression',
  beatstars: 'https://www.beatstars.com/abundantbeatzz',
  beacons: 'https://beacons.ai/abxpression',
  distrokidPurple: 'https://distrokid.com/hyperfollow/kiiingabundance/purple-lamborgini',
  merchStore: 'https://xpresslyfebrand.com',
  email: 'abxpressionworkmusic@gmail.com',
} as const
