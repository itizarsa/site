import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

// A short content hash of the sources that determine our branded / generated
// assets — the favicon (and the icons derived from it), and the OG card design
// and its text. It is appended as ?v= to those asset URLs in <BaseHead> so that
// any design or branding change produces new URLs on the next build, which
// automatically busts browser, CDN, and social-scraper caches — without any
// host-specific cache config. Unchanged assets keep a stable URL (and stay
// cacheable), so this only re-fetches what actually changed.
const SOURCES = ['public/favicon.svg', 'src/lib/og.ts', 'src/consts.ts']

const hash = createHash('sha1')
for (const file of SOURCES) hash.update(readFileSync(file))

export const ASSET_VERSION = hash.digest('hex').slice(0, 8)
