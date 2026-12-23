import * as Cloudflare from '@alchemy.run/cloudflare'
import * as Alchemy from 'alchemy'
import * as Effect from 'effect/Effect'

const ACCOUNT_ID = '9e844c5a52252b9b8acf442810977400'
const ZONE_ID = '61db4114cd8c331ade12af6e89e16e18' // arshath.me

/** Direct-upload Pages project on `host`, with its custom domain and CNAME. Content is uploaded by `npm run deploy` / `deploy:v1`. */
const pagesSite = (id: string, name: string, host: string) =>
  Effect.gen(function* () {
    const project = yield* Cloudflare.Pages.Project(id, {
      name,
      productionBranch: 'main',
    })
    yield* Cloudflare.Pages.Domain(`${id}Domain`, {
      projectName: project.name,
      name: host,
    })
    yield* Cloudflare.DNS.Record(`${id}Cname`, {
      zoneId: ZONE_ID,
      name: host,
      type: 'CNAME',
      content: project.subdomain,
      proxied: true,
    })
    return project.subdomain
  })

/** Zone-wide Proton Mail records. Values must match the live records exactly so they're adopted, never recreated. */
const PROTON =
  'dsidypoaq2fklwvj5wza23ca45efezfzruoazxi2d5g7qbibd7ela.domains.proton.ch'
const mail = Effect.gen(function* () {
  for (const key of ['protonmail', 'protonmail2', 'protonmail3']) {
    yield* Cloudflare.DNS.Record(`Dkim-${key}`, {
      zoneId: ZONE_ID,
      name: `${key}._domainkey.arshath.me`,
      type: 'CNAME',
      content: `${key}.domainkey.${PROTON}`,
    })
  }
  yield* Cloudflare.DNS.Record('Mx10', {
    zoneId: ZONE_ID,
    name: 'arshath.me',
    type: 'MX',
    content: 'mail.protonmail.ch',
    priority: 10,
  })
  yield* Cloudflare.DNS.Record('Mx20', {
    zoneId: ZONE_ID,
    name: 'arshath.me',
    type: 'MX',
    content: 'mailsec.protonmail.ch',
    priority: 20,
  })
  yield* Cloudflare.DNS.Record('Spf', {
    zoneId: ZONE_ID,
    name: 'arshath.me',
    type: 'TXT',
    content: '"v=spf1 include:_spf.protonmail.ch ~all"',
  })
  yield* Cloudflare.DNS.Record('ProtonVerification', {
    zoneId: ZONE_ID,
    name: 'arshath.me',
    type: 'TXT',
    content:
      '"protonmail-verification=e48fc883221aa32638b0340008edbb1c73662116"',
  })
  yield* Cloudflare.DNS.Record('Dmarc', {
    zoneId: ZONE_ID,
    name: '_dmarc.arshath.me',
    type: 'TXT',
    content: '"v=DMARC1; p=quarantine"',
  })
})

export default Alchemy.Stack(
  'site',
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state({ accountId: ACCOUNT_ID }),
  },
  Effect.gen(function* () {
    const site = yield* pagesSite('Site', 'arshath-site', 'arshath.me')
    const v1 = yield* pagesSite('SiteV1', 'arshath-site-v1', 'v1.arshath.me')
    yield* mail
    return { site, v1 }
  }),
)
