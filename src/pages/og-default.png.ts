// Site-wide default share card, served at /og-default.png. Referenced by
// <BaseHead> as the fallback og:image for every non-article page.
import type { APIRoute } from 'astro'
import { renderOg, defaultOg } from '../lib/og'

export const GET: APIRoute = async () => {
  const png = await renderOg(defaultOg())
  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
