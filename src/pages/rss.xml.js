import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'
import { SITE_TITLE, SITE_DESCRIPTION, SITE_LOCALE } from '../consts'

export async function GET(context) {
  const site = context.site.href // e.g. https://arshath.me/
  const posts = (await getCollection('article')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  )

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    // Match the site's no-trailing-slash URLs (default is true).
    trailingSlash: false,
    // Namespaces for feed-reader artwork (Feedly/webfeeds) and per-item images.
    xmlns: {
      webfeeds: 'http://webfeeds.org/rss/1.0',
      media: 'http://search.yahoo.com/mrss/',
    },
    // Channel-level artwork so feed directories/finders show a logo instead
    // of a blank card, plus locale and accent colour for readers that use it.
    customData: [
      `<language>${SITE_LOCALE.replace('_', '-').toLowerCase()}</language>`,
      `<image><url>${site}icon-512.png</url><title>${SITE_TITLE}</title><link>${site}</link></image>`,
      `<webfeeds:icon>${site}icon-512.png</webfeeds:icon>`,
      `<webfeeds:accentColor>5eead4</webfeeds:accentColor>`,
    ].join(''),
    items: posts.map((post) => {
      const image = `${site}og/${post.id}.png`
      return {
        ...post.data,
        link: `/articles/${post.id}`,
        // Per-item artwork so feed displays show the article's preview image.
        enclosure: { url: image, type: 'image/png', length: 0 },
        customData: `<media:content medium="image" url="${image}" />`,
      }
    }),
  })
}
