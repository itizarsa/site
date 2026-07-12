// One-off asset generator: rasterizes the brand favicon (public/favicon.svg)
// into the .ico, apple-touch-icon, and PWA manifest icons the site ships.
// The OG share cards are generated at build time by the /og-*.png endpoints,
// so they are intentionally NOT produced here.
// Run with: node scripts/gen-icons.mjs
import sharp from 'sharp'
import { readFileSync, writeFileSync } from 'node:fs'

const faviconSvg = readFileSync('public/favicon.svg')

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

// 180px apple touch icon + 192/512 PWA manifest icons.
writeFileSync('public/apple-touch-icon.png', await png(180))
writeFileSync('public/icon-192.png', await png(192))
writeFileSync('public/icon-512.png', await png(512))

console.log(
  'Generated favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png',
)
