/**
 * Edition photo archive and sponsor logos supplied by the organisers (December 2026).
 * Files live in public/images/editions and public/images/sponsors as WebP: `<base>.webp` (up to 1600px)
 * plus a `<base>-640.webp` thumbnail for each photo. No photos were supplied for the 4th Edition (2018),
 * so it is left out.
 */

const img = (name: string) => `/images/${name}`

export type EditionPhoto = { base: string; w: number; h: number }
export type Edition = { edition: number; label: string; year: number; photos: EditionPhoto[] }

export const editionPhoto = (base: string) => ({
  full: img(`editions/${base}.webp`),
  thumb: img(`editions/${base}-640.webp`),
})

export const editions: Edition[] = [
  {
    edition: 1,
    label: '1st Edition',
    year: 2015,
    photos: [
      { base: 'ed01-1', w: 836, h: 484 },
      { base: 'ed01-2', w: 669, h: 497 },
      { base: 'ed01-3', w: 862, h: 493 },
      { base: 'ed01-4', w: 906, h: 500 },
      { base: 'ed01-5', w: 759, h: 423 },
      { base: 'ed01-6', w: 535, h: 446 },
    ],
  },
  {
    edition: 2,
    label: '2nd Edition',
    year: 2016,
    photos: [
      { base: 'ed02-1', w: 1600, h: 1066 },
      { base: 'ed02-2', w: 1600, h: 1066 },
      { base: 'ed02-3', w: 1600, h: 1066 },
      { base: 'ed02-4', w: 1600, h: 1066 },
      { base: 'ed02-5', w: 1600, h: 1066 },
    ],
  },
  {
    edition: 3,
    label: '3rd Edition',
    year: 2017,
    photos: [{ base: 'ed03-1', w: 640, h: 758 }],
  },
  {
    edition: 5,
    label: '5th Edition',
    year: 2019,
    photos: [
      { base: 'ed05-2', w: 800, h: 600 },
      { base: 'ed05-3', w: 800, h: 600 },
      { base: 'ed05-1', w: 400, h: 267 },
    ],
  },
  {
    edition: 6,
    label: '6th Edition',
    year: 2022,
    photos: [
      { base: 'ed06-1', w: 800, h: 600 },
      { base: 'ed06-2', w: 821, h: 374 },
    ],
  },
  {
    edition: 7,
    label: '7th Edition',
    year: 2023,
    photos: [
      { base: 'ed07-2', w: 1000, h: 667 },
      { base: 'ed07-1', w: 800, h: 800 },
      { base: 'ed07-3', w: 800, h: 600 },
      { base: 'ed07-4', w: 638, h: 480 },
      { base: 'ed07-6', w: 638, h: 480 },
      { base: 'ed07-7', w: 1000, h: 667 },
      { base: 'ed07-5', w: 225, h: 225 },
    ],
  },
  {
    edition: 8,
    label: '8th Edition',
    year: 2024,
    photos: [
      { base: 'ed08-1', w: 1280, h: 720 },
      { base: 'ed08-2', w: 447, h: 447 },
    ],
  },
  {
    edition: 9,
    label: '9th Edition',
    year: 2025,
    photos: [
      { base: 'ed09-4', w: 678, h: 452 },
      { base: 'ed09-2', w: 629, h: 461 },
      { base: 'ed09-1', w: 456, h: 558 },
      { base: 'ed09-3', w: 399, h: 501 },
      { base: 'ed09-5', w: 447, h: 447 },
      { base: 'ed09-6', w: 447, h: 447 },
    ],
  },
  {
    edition: 10,
    label: '10th Edition',
    year: 2026,
    photos: [
      { base: 'ed10-1', w: 800, h: 533 },
      { base: 'ed10-2', w: 678, h: 452 },
      { base: 'ed10-3', w: 679, h: 452 },
      { base: 'ed10-4', w: 447, h: 447 },
      { base: 'ed10-5', w: 596, h: 335 },
      { base: 'ed10-6', w: 678, h: 452 },
    ],
  },
]

export type SponsorTier = { id: string; label: string; logos: { src: string; name: string; w: number; h: number }[] }

/** Tier names follow the organisers' folder names. */
export const sponsorTiers: SponsorTier[] = [
  { id: 'title', label: 'Title Sponsor', logos: [{ src: img('sponsors/rela.webp'), name: 'Rela Hospital', w: 700, h: 360 }] },
  {
    id: 'gold',
    label: 'Gold Sponsors',
    logos: [
      { src: img('sponsors/igarashi.webp'), name: 'Igarashi Motors India Ltd.', w: 640, h: 179 },
      { src: img('sponsors/e-con.webp'), name: 'e-con Systems', w: 640, h: 181 },
      { src: img('sponsors/mepz.webp'), name: 'MEPZ Special Economic Zone', w: 209, h: 124 },
    ],
  },
  {
    id: 'silver',
    label: 'Silver Sponsors',
    logos: [
      { src: img('sponsors/tvs-scs.webp'), name: 'TVS Supply Chain Solutions', w: 640, h: 267 },
      { src: img('sponsors/pmi-penn-aero.webp'), name: 'PMI, Penn Aero', w: 221, h: 61 },
      { src: img('sponsors/gislen.webp'), name: 'Gislen Software', w: 431, h: 166 },
    ],
  },
  {
    id: 'bronze',
    label: 'Bronze Sponsors',
    logos: [
      { src: img('sponsors/syrma-sgs.webp'), name: 'Syrma SGS', w: 483, h: 138 },
      { src: img('sponsors/hexagon-nutrition.webp'), name: 'Hexagon Nutrition', w: 357, h: 100 },
      { src: img('sponsors/swms.webp'), name: 'SWMS', w: 526, h: 140 },
      { src: img('sponsors/axplora.webp'), name: 'Axplora (PharmaZell)', w: 640, h: 208 },
    ],
  },
  {
    id: 'associate',
    label: 'Associate Sponsors',
    logos: [
      { src: img('sponsors/dr-agarwals.webp'), name: 'Dr Agarwal’s Eye Hospital', w: 386, h: 117 },
      { src: img('sponsors/kalavai.webp'), name: 'Kalavai Digital Pvt Ltd', w: 259, h: 320 },
      { src: img('sponsors/mainetti.webp'), name: 'Mainetti', w: 640, h: 113 },
      { src: img('sponsors/violin.webp'), name: 'Violin Technologies', w: 538, h: 320 },
      { src: img('sponsors/zen-linen.webp'), name: 'Zen Linen', w: 640, h: 224 },
      { src: img('sponsors/ideal.webp'), name: 'Ideal Fastener India Pvt Ltd', w: 320, h: 320 },
    ],
  },
]
