import { site, sitePhoneE164 } from './site'
import { team, plainName, type Attorney } from '@/content/team'

// Title / meta description length limits used across the site.
export const MAX_TITLE = 60
export const MAX_DESCRIPTION = 160

// Builds "prefix item1, item2, … suffix" adding as many list items as fit
// within `max` characters; appends `more` (e.g. "vb.") when items are dropped.
export function fitList(
  prefix: string,
  items: string[],
  suffix: string,
  max = MAX_DESCRIPTION,
  more = '',
): string {
  for (let n = items.length; n > 0; n--) {
    const list = items.slice(0, n).join(', ') + (n < items.length && more ? ` ${more}` : '')
    const out = `${prefix}${list}${suffix}`
    if (out.length <= max) return out
  }
  return clip(`${prefix.trim()}${suffix}`, max)
}

// Shortens text to `max` characters at a word boundary, adding "…".
export function clip(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:·—–-]+$/, '')}…`
}

// "<title> | <brand>" — keeps the full brand suffix when it fits within
// MAX_TITLE, otherwise drops it; the title itself is never rewritten, only
// clipped at a word boundary as a last resort.
export function titleWithBrand(title: string, brand: string): string {
  const full = `${title} | ${brand}`
  if (full.length <= MAX_TITLE) return full
  return clip(title, MAX_TITLE)
}

// Compact <title> for a karar page: drops the etken madde parenthetical
// ("IMFINZI (Durvalumab) İçin" → "IMFINZI İçin") and "Hakkında Verilen",
// abbreviates the court suffix, then adds the brand only if it still fits.
// The on-page H1 keeps the full title.
export function kararSeoTitle(title: string): string {
  const short = title
    .replace(/\s*\([^)]*\)(?=\s+(İçin|Hakkında)\b)/u, '')
    .replace(' Hakkında Verilen ', ' ')
    .replace('(İş Mahkemesi)', '(İş Mah.)')
    .replace('(İdare Mahkemesi)', '(İdare Mah.)')
  return titleWithBrand(short, 'VGS Hukuk')
}

// ── Site-wide entity graph (schema.org @id) ────────────────────────────────
// Single source for the Organization / WebSite / Person nodes. The full
// Organization + WebSite nodes are emitted once per page by the [lang] layout
// (siteGraph); every other JSON-LD block points at them with { '@id': … }.


export const ORG_ID = `${site.url}/#org`
export const WEBSITE_ID = `${site.url}/#website`
export const orgRef = { '@id': ORG_ID } as const

export function personId(slug: string): string {
  return `${site.url}/#${slug}`
}

export function personRef(slug: string) {
  return { '@id': personId(slug) }
}

export function attorneyProfileUrl(slug: string, locale: string): string {
  return `${site.url}/${locale}/ekibimiz/${slug}`
}

// No geo / openingHours yet — to be added once the values are supplied.
// No aggregateRating / review / success-rate fields (Turkish Bar advertising rules).
export function organizationNode() {
  return {
    '@type': ['LegalService', 'Organization'],
    '@id': ORG_ID,
    name: site.name,
    url: site.url,
    logo: `${site.url}${site.logo}`,
    image: `${site.url}${site.logo}`,
    telephone: sitePhoneE164,
    email: site.email,
    address: { '@type': 'PostalAddress', ...site.postalAddress },
    areaServed: 'TR',
    knowsAbout: [
      'SGK ilaç davası',
      'Kanser ilacı bedeli',
      'İdare hukuku',
      'Sosyal güvenlik hukuku',
      'KVKK',
    ],
    employee: team.map((a) => personRef(a.slug)),
    sameAs: [site.linkedin],
  }
}

export function websiteNode(locale: string) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: site.name,
    url: `${site.url}/${locale}`,
    inLanguage: locale === 'en' ? 'en' : 'tr',
    publisher: orgRef,
  }
}

export function siteGraph(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationNode(), websiteNode(locale)],
  }
}

export function personNode(attorney: Attorney, locale: string) {
  const p = locale === 'en' ? attorney.en : attorney.tr
  return {
    '@type': 'Person',
    '@id': personId(attorney.slug),
    name: plainName(p.name),
    ...(p.name.startsWith('Av.') && { honorificPrefix: 'Av.' }),
    jobTitle: locale === 'en' ? 'Attorney' : 'Avukat',
    worksFor: orgRef,
    url: attorneyProfileUrl(attorney.slug, locale),
    email: attorney.contact.email,
    ...(attorney.contact.phone && { telephone: attorney.contact.phone.replace(/\s/g, '') }),
    knowsAbout: p.practiceAreas,
    knowsLanguage: p.languages,
    ...(p.education && { alumniOf: { '@type': 'CollegeOrUniversity', name: p.education } }),
    memberOf: { '@type': 'Organization', name: p.bar },
    ...(attorney.barNumber && {
      identifier: { '@type': 'PropertyValue', name: locale === 'en' ? 'Bar registration number' : 'Baro sicil no', value: attorney.barNumber },
    }),
    ...(attorney.contact.linkedin && { sameAs: [attorney.contact.linkedin] }),
  }
}

export function personNodeBySlug(slug: string, locale: string) {
  const attorney = team.find((a) => a.slug === slug)
  return attorney ? personNode(attorney, locale) : undefined
}
