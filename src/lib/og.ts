// Shared Open Graph card renderer. Builds a 1200×630 social preview with
// Satori (HTML/CSS → SVG) and rasterizes it with resvg (SVG → PNG). Used by
// the /og-default.png and /og/[slug].png endpoints so every page — and every
// future article — ships a branded share image with zero manual design work.
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { readFileSync } from 'node:fs'
import { AUTHOR, AUTHOR_ROLE } from '../consts'

// The site already ships Atkinson Hyperlegible; reuse it so the card matches
// the body typography and we avoid fetching a web font at build time.
const regular = readFileSync('public/fonts/atkinson-regular.woff')
const bold = readFileSync('public/fonts/atkinson-bold.woff')

const BG = '#18181b'
const FG = '#fafafa'
const MUTED = '#a1a1aa'
const ACCENT = '#5eead4'
const GRADIENT = 'linear-gradient(90deg, #00e1ff, #00ffc4)'

export interface OgCard {
  eyebrow?: string
  title: string
  subtitle?: string
  tagline?: string
}

// Satori accepts a plain React-element-shaped tree, so we build one by hand
// (no JSX / React dependency). Every node that holds children must declare
// `display: flex` — Satori enforces flexbox layout.
function tree({ eyebrow, title, subtitle, tagline }: OgCard) {
  const children: unknown[] = [
    // Brand accent bar across the top edge.
    {
      type: 'div',
      props: {
        style: {
          position: 'absolute',
          top: 0,
          left: 0,
          width: '1200px',
          height: '14px',
          backgroundImage: GRADIENT,
        },
      },
    },
  ]

  if (eyebrow) {
    children.push({
      type: 'div',
      props: {
        style: {
          display: 'flex',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: ACCENT,
        },
        children: eyebrow,
      },
    })
  }

  const block: unknown[] = [
    {
      type: 'div',
      props: {
        style: {
          display: 'flex',
          fontSize: title.length > 42 ? 68 : 96,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: FG,
        },
        children: title,
      },
    },
  ]
  if (subtitle) {
    block.push({
      type: 'div',
      props: {
        style: {
          display: 'flex',
          marginTop: 20,
          fontSize: 48,
          fontWeight: 700,
          color: ACCENT,
        },
        children: subtitle,
      },
    })
  }
  children.push({
    type: 'div',
    props: {
      style: { display: 'flex', flexDirection: 'column' },
      children: block,
    },
  })

  // Footer: optional tagline on the left, domain on the right.
  children.push({
    type: 'div',
    props: {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        fontSize: 30,
        color: MUTED,
      },
      children: [
        {
          type: 'div',
          props: { style: { display: 'flex' }, children: tagline ?? '' },
        },
        {
          type: 'div',
          props: {
            style: { display: 'flex', fontWeight: 700, color: FG },
            children: 'arshath.me',
          },
        },
      ],
    },
  })

  return {
    type: 'div',
    props: {
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '80px',
        background: BG,
        fontFamily: 'Atkinson',
      },
      children,
    },
  }
}

export async function renderOg(card: OgCard): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(tree(card) as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Atkinson', data: regular, weight: 400, style: 'normal' },
      { name: 'Atkinson', data: bold, weight: 700, style: 'normal' },
    ],
  })
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } })
    .render()
    .asPng()
  // Copy into a fresh ArrayBuffer-backed Uint8Array so the type is
  // Uint8Array<ArrayBuffer> — what the Response BodyInit type requires under
  // TypeScript's newer generic Buffer/Uint8Array definitions.
  const body = new Uint8Array(png.byteLength)
  body.set(png)
  return body
}

// The default card used by every non-article page.
export function defaultOg(): OgCard {
  return {
    title: AUTHOR,
    subtitle: AUTHOR_ROLE,
    tagline: 'Lover of learning · Chennai, India',
  }
}
