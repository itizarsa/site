// One-off asset generator: rasterizes the brand SVGs (from .wayfinder/assets)
// into the favicon / apple-touch-icon / default OG image the site ships.
// Run with: node scripts/gen-icons.mjs
import sharp from 'sharp'
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs'

const faviconSvg = readFileSync('.wayfinder/assets/favicon.svg')
const ogSvg = readFileSync('.wayfinder/assets/og-card.svg')

// Multi-size PNGs from the "A" monogram.
const png = (size) =>
  sharp(faviconSvg, { density: 384 }).resize(size, size).png().toBuffer()

// Assemble a multi-image .ico (16/32/48) that wraps PNG frames.
function pngToIco(frames) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(frames.length, 4)
  let offset = 6 + frames.length * 16
  const entries = []
  const data = []
  for (const { size, buffer } of frames) {
    const e = Buffer.alloc(16)
    e.writeUInt8(size >= 256 ? 0 : size, 0)
    e.writeUInt8(size >= 256 ? 0 : size, 1)
    e.writeUInt16LE(1, 4) // planes
    e.writeUInt16LE(32, 6) // bpp
    e.writeUInt32LE(buffer.length, 8)
    e.writeUInt32LE(offset, 12)
    offset += buffer.length
    entries.push(e)
    data.push(buffer)
  }
  return Buffer.concat([header, ...entries, ...data])
}

const icoFrames = await Promise.all(
  [16, 32, 48].map(async (size) => ({ size, buffer: await png(size) })),
)
writeFileSync('public/favicon.ico', pngToIco(icoFrames))

// Crisp SVG favicon for modern browsers + 180px apple touch icon.
copyFileSync('.wayfinder/assets/favicon.svg', 'public/favicon.svg')
writeFileSync('public/apple-touch-icon.png', await png(180))

// Default social/OG share card.
await sharp(ogSvg, { density: 144 })
  .resize(1200, 630)
  .png()
  .toFile('public/og-default.png')

console.log(
  'Generated favicon.ico, favicon.svg, apple-touch-icon.png, og-default.png',
)
