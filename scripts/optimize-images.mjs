// One-off image optimization for page speed (run: node scripts/optimize-images.mjs).
// - Hero campaign slides: JPEG -> WebP at 1600w (popup) and 800w (card), served via srcset.
// - Oversized WebPs: resized to the largest size they are displayed at, recompressed in place.
// - Logo: 320px WebP for the navbar / preloader (PNG kept for favicons and social cards).
import sharp from 'sharp'
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'

sharp.cache(false) // don't hold file handles open (Windows), so files can be rewritten in place

const kb = (f) => `${Math.round(statSync(f).size / 1024)}KB`
const log = (from, to) => console.log(`${from} -> ${to} (${kb(to)})`)

mkdirSync('public/images/hero', { recursive: true })
const slides = [
  'public/images/WhatsApp-Image-2026-11-12-at-12.29.00-PM.jpeg',
  'public/images/WhatsApp-Image-2026-11-12-at-12.28.59-PM-1.jpeg',
  'public/images/WhatsApp-Image-2026-11-12-at-12.28.59-PM.jpeg',
]
for (const [i, src] of slides.entries()) {
  for (const w of [1600, 800]) {
    const out = `public/images/hero/slide-${i + 1}${w === 800 ? '-800' : ''}.webp`
    await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(out)
    log(src, out)
  }
}

// [file, max width, quality] — rewritten in place.
const inPlace = [
  ['public/media/about-runner.webp', 720, 78],
  ['public/media/about-group.webp', 600, 78],
  ['public/images/banner-new.webp', 1100, 78],
  ['public/images/New-Project-6.webp', 1100, 78],
]
for (const [file, width, quality] of inPlace) {
  const buf = await sharp(readFileSync(file)).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6 }).toBuffer()
  writeFileSync(file, buf)
  log(file, file)
}

const logoOut = 'public/images/mepzrun-2027-logo-320.webp'
await sharp('public/images/MEPZ-Run-2027_-11th-Edition-1-768x768.png').resize(320, 320).webp({ quality: 86, effort: 6 }).toFile(logoOut)
log('logo png', logoOut)
