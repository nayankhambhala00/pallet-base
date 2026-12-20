/**
 * All Pallet Base copy, imagery and lists live here.
 * Swap an image by replacing the path (files live in /public/art) or pointing to any URL.
 */

export const images = {
  art1: '/art/art-1.png',
  art2: '/art/art-2.png',
  art3: '/art/art-3.png',
  art4: '/art/art-4.png',
  people: '/art/people-1.png',
  artist: '/art/artist-portrait.png',
} as const

export const brand = { name: 'Pallet Base' }

export const navLinks = [
  { label: 'Marketplace', href: '#marketplace' },
  { label: 'Membership', href: '#membership' },
  { label: 'Community', href: '#community' },
  { label: 'Showcase', href: '#showcase' },
]

export const navCta = { label: 'Join Pallet', href: '#membership' }

export const hero = {
  eyebrow: 'The marketplace for working artists',
  lines: ['You will find', 'yourself among us'],
  body: 'Show your work, sell it on your terms and collect pieces you love, all in one place built for people who make things.',
  primary: { label: 'Join the community', href: '#membership' },
  secondary: { label: 'Explore the marketplace', href: '#marketplace' },
}

export type TileColor = 'zest' | 'tangerine' | 'blush' | 'ice' | 'ink'
export type TileIcon = 'palette' | 'brush' | 'sparkle' | 'heart'

export type HeroTile = {
  /** left / top as % of the hero */
  x: number
  y: number
  /** size in hero units (--u) */
  w: number
  h: number
  depth: 1 | 2 | 3
  src?: string
  color?: TileColor
  icon?: TileIcon
  /** also shown on small screens */
  mobile?: boolean
}

export const heroTiles: HeroTile[] = [
  { x: 4, y: 11, w: 2.2, h: 2.2, depth: 3, src: images.art1, mobile: true },
  { x: 15, y: 5, w: 1.2, h: 1.2, depth: 1, color: 'zest', icon: 'sparkle' },
  { x: 23, y: 15, w: 1.6, h: 2, depth: 2, src: images.people, mobile: true },
  { x: 36, y: 4, w: 1, h: 1, depth: 1, color: 'blush' },
  { x: 49, y: 3, w: 0.8, h: 0.8, depth: 2, color: 'zest' },
  { x: 60, y: 5, w: 1.3, h: 1.3, depth: 2, color: 'tangerine', icon: 'brush' },
  { x: 72, y: 11, w: 2, h: 2.4, depth: 3, src: images.art2, mobile: true },
  { x: 87, y: 5, w: 1.4, h: 1.4, depth: 1, src: images.art3 },
  { x: 92, y: 22, w: 1.1, h: 1.1, depth: 2, color: 'ice', icon: 'heart', mobile: true },
  { x: 2, y: 35, w: 1.3, h: 1.6, depth: 1, color: 'tangerine' },
  { x: 5, y: 52, w: 2.2, h: 2.2, depth: 3, src: images.art4 },
  { x: 3, y: 76, w: 1.2, h: 1.2, depth: 2, color: 'zest', icon: 'palette' },
  { x: 15, y: 80, w: 1.6, h: 1.6, depth: 1, src: images.artist, mobile: true },
  { x: 19, y: 62, w: 1, h: 1, depth: 2, color: 'ice' },
  { x: 30, y: 27, w: 0.8, h: 0.8, depth: 1, color: 'tangerine' },
  { x: 65, y: 23, w: 0.9, h: 0.9, depth: 1, color: 'zest' },
  { x: 84, y: 37, w: 1.8, h: 2.2, depth: 2, src: images.art1 },
  { x: 93, y: 54, w: 1.2, h: 1.2, depth: 3, color: 'blush', icon: 'sparkle', mobile: true },
  { x: 77, y: 61, w: 1, h: 1, depth: 1, color: 'tangerine' },
  { x: 82, y: 72, w: 2.2, h: 2.2, depth: 3, src: images.people },
  { x: 72, y: 86, w: 1.1, h: 1.1, depth: 1, color: 'zest', mobile: true },
  { x: 95, y: 86, w: 1, h: 1.3, depth: 2, src: images.art2 },
  { x: 58, y: 88, w: 1.2, h: 1.2, depth: 2, src: images.art3, mobile: true },
  { x: 41, y: 90, w: 1.4, h: 1, depth: 1, color: 'ink', icon: 'palette' },
  { x: 28, y: 87, w: 1, h: 1, depth: 2, color: 'blush' },
  { x: 1, y: 92, w: 1, h: 1, depth: 1, color: 'blush', mobile: true },
]

export const story = {
  lines: ['Every piece of art', 'tells a story'],
  body: 'Behind each work is a person, a process and a moment. Pallet Base gives that story room to be seen.',
  cards: [
    {
      title: 'Made in the studio',
      text: 'Share sketches, process shots and the thinking behind every finished piece.',
      tag: 'Process',
      src: images.art1,
      alt: 'Abstract painting with lime, orange and pink organic shapes',
    },
    {
      title: 'Found by collectors',
      text: 'Collectors follow artists, not algorithms, and get notified when new work drops.',
      tag: 'Discovery',
      src: images.art2,
      alt: 'Surreal painting of an orange sun over pastel blue hills',
    },
    {
      title: 'Held in good hands',
      text: 'Every sale includes a certificate of authenticity and insured shipping.',
      tag: 'Trust',
      src: images.art3,
      alt: 'Pink ceramic vase still life in soft light',
    },
    {
      title: 'Carried forward',
      text: 'Resales pay royalties back to the original artist, automatically.',
      tag: 'Royalties',
      src: images.art4,
      alt: 'Collage portrait made of torn navy, lime and orange paper',
    },
  ],
}

export const marketplace = {
  lines: ['Marketplace for', 'Creativity'],
  hint: 'Keep scrolling to open this week’s featured drop.',
  featuredIndex: 1,
  artworks: [
    { title: 'Soft Riot', artist: 'Mira Okafor', price: '$840', medium: 'Gouache on paper', src: images.art1 },
    { title: 'Morning Over Ash Hills', artist: 'Leon Varga', price: '$2,400', medium: 'Oil on linen, 90 × 120 cm', src: images.art2 },
    { title: 'Vessel No. 4', artist: 'Aiko Brandt', price: '$620', medium: 'Glazed stoneware', src: images.art3 },
    { title: 'Paper Self', artist: 'Jonah Reyes', price: '$1,150', medium: 'Mixed media collage', src: images.art4 },
  ],
}

export const membership = {
  lines: ['Pick the plan', 'that fits your practice'],
  body: 'Every plan includes your own storefront, secure payouts and access to the Pallet Base community.',
  plans: [
    {
      name: 'Sketch',
      price: 9,
      blurb: 'For artists sharing their first pieces.',
      features: ['Up to 25 listed works', 'Artist profile page', '8% sales fee', 'Community events'],
      cta: 'Start with Sketch',
      tilt: -7,
      popular: false,
    },
    {
      name: 'Studio',
      price: 12,
      blurb: 'For working artists who sell regularly.',
      features: ['Unlimited listed works', 'Featured drop eligibility', '5% sales fee', 'Collector insights', 'Priority support'],
      cta: 'Choose Studio',
      tilt: 2,
      popular: true,
    },
    {
      name: 'Gallery',
      price: 19,
      blurb: 'For collectives and small galleries.',
      features: ['Up to 10 artist seats', 'Custom domain storefront', '3% sales fee', 'Exhibition tools'],
      cta: 'Go Gallery',
      tilt: 7,
      popular: false,
    },
  ],
}

export const marqueeItems = ['Showcase', 'Sell', 'Acquire', 'Collect', 'Connect', 'Create']
export const marqueeItemsAlt = ['Original works', 'Fair royalties', 'Real people', 'Insured shipping']

export const split = {
  title: 'Community and archive',
  people: {
    title: 'Meets new people',
    text: 'Weekly meetups, studio visits and critique circles in 40+ cities.',
    chips: ['Painters', 'Weekly meetups', '2.4k creators online'],
    src: images.people,
    alt: 'Two artists laughing together in a bright studio',
  },
  archive: {
    title: 'Archive of new arts',
    text: 'Thousands of new works every week, searchable by medium, mood and colour.',
    stat: '1,284 new works this week',
    href: '#showcase',
  },
}

export const masterpiece = {
  lines: ['A place to display', 'your masterpiece'],
  body: 'Curate your portfolio like an exhibition. Each piece gets its own spotlight.',
  cards: [
    { title: 'Paper Self', artist: 'Jonah Reyes', src: images.art4 },
    { title: 'Vessel No. 4', artist: 'Aiko Brandt', src: images.art3 },
    { title: 'Morning Over Ash Hills', artist: 'Leon Varga', src: images.art2 },
    { title: 'Soft Riot', artist: 'Mira Okafor', src: images.art1 },
    { title: 'Studio Friends', artist: 'Ines Duarte', src: images.people },
  ],
}

export const showcase = {
  lines: ['Showcase, Sell &', 'acquire arts to our', 'marketplace'],
  body: 'List a piece in minutes. We handle payments, shipping labels and certificates.',
  cta: { label: 'Sell your first piece', href: '#membership' },
  cards: [
    { src: images.art1, x: -36, y: -24, r: -11, s: 0.95, d: 1.2, alt: 'Abstract gouache painting' },
    { src: images.art2, x: 33, y: -28, r: 8, s: 0.88, d: 1.5 , alt: 'Painting of an orange sun over hills' },
    { src: images.art3, x: -38, y: 26, r: 6, s: 0.9, d: 0.8, alt: 'Ceramic vase still life' },
    { src: images.art4, x: 37, y: 25, r: -7, s: 1, d: 1.1, alt: 'Collage portrait artwork' },
    { src: images.people, x: -12, y: -40, r: 4, s: 0.72, d: 1.7, alt: 'Artists in a studio' },
    { src: images.artist, x: 14, y: 40, r: -4, s: 0.76, d: 0.6, alt: 'Portrait of a painter' },
  ],
}

export const gateway = {
  lines: ['Gateway to', 'artist people'],
  body: 'Find collaborators, mentors and collectors who care about the same things you do.',
  cta: { label: 'Find your people', href: '#membership' },
  src: images.artist,
  alt: 'Smiling painter holding a paintbrush',
}

export const trusted = {
  title: 'Trusted by studios, galleries and collectors',
  logos: [
    { name: 'Northwind', shape: 'circle' },
    { name: 'Atelier', shape: 'square' },
    { name: 'Canvasly', shape: 'triangle' },
    { name: 'Muse & Co', shape: 'ring' },
    { name: 'Gallery Nine', shape: 'diamond' },
    { name: 'Brushwork', shape: 'bars' },
  ] as const,
}

export const footer = {
  blurb: 'The art marketplace where creatives showcase, sell, acquire and meet.',
  newsletter: { label: 'Get new drops in your inbox', placeholder: 'you@studio.com', cta: 'Subscribe' },
  columns: [
    { title: 'Marketplace', links: ['Browse art', 'Featured drops', 'New arrivals', 'Sell your work'] },
    { title: 'Community', links: ['Meetups', 'Artist directory', 'Stories', 'Events'] },
    { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  ],
  socials: [
    { label: 'Instagram', short: 'IG' },
    { label: 'X', short: 'X' },
    { label: 'Behance', short: 'Be' },
    { label: 'Dribbble', short: 'Dr' },
  ],
  copyright: `© ${2026} Pallet Base. All rights reserved.`,
}
