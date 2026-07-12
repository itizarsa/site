// Per-article share card, served at /og/<slug>.png. One image is emitted for
// every entry in the `article` collection, so each post shares with its own
// title instead of the generic default card.
import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { renderOg } from '../../lib/og'
import { AUTHOR, AUTHOR_ROLE } from '../../consts'

export async function getStaticPaths() {
  const posts = await getCollection('article')
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { title: post.data.title },
  }))
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg({
    eyebrow: 'Article',
    title: (props as { title: string }).title,
    tagline: `${AUTHOR} · ${AUTHOR_ROLE}`,
  })
  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
