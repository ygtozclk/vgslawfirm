import type { MetadataRoute } from 'next'
import { practiceAreas } from '@/content/practice-areas'
import { articleUpdatedAt, getPublishedArticles } from '@/content/articles'
import { team } from '@/content/team'
import { getAllIctihat } from '@/content/ictihat'
import { getAllKararlar } from '@/content/kararlar'

const BASE_URL = 'https://www.vgshukuk.com'
const locales = ['tr', 'en']

// tr + en alternates, with x-default pointing at the Turkish version.
function bilingual(path: string) {
  return {
    tr: `${BASE_URL}/tr${path}`,
    en: `${BASE_URL}/en${path}`,
    'x-default': `${BASE_URL}/tr${path}`,
  }
}

// Turkish-only alternates for decision texts published only in Turkish.
function turkishOnly(path: string) {
  return {
    tr: `${BASE_URL}/tr${path}`,
    'x-default': `${BASE_URL}/tr${path}`,
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  const staticRoutes = [
    '',
    '/sgk-ilac-davasi',
    '/hakkimizda',
    '/calisma-alanlari',
    '/ekibimiz',
    '/yayinlar',
    '/ilaclar',
    '/ictihat',
    '/kararlarimiz',
    '/iletisim',
    '/kvkk-aydinlatma',
    '/cerez-politikasi',
  ]

  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : route === '/sgk-ilac-davasi' ? 0.9 : 0.8,
        alternates: { languages: bilingual(`${route}`) },
      })
    }

    for (const area of practiceAreas) {
      entries.push({
        url: `${BASE_URL}/${locale}/calisma-alanlari/${area.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: { languages: bilingual(`/calisma-alanlari/${area.slug}`) },
      })
    }

    for (const attorney of team) {
      entries.push({
        url: `${BASE_URL}/${locale}/ekibimiz/${attorney.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: { languages: bilingual(`/ekibimiz/${attorney.slug}`) },
      })
    }

    for (const article of getPublishedArticles()) {
      entries.push({
        url: `${BASE_URL}/${locale}/yayinlar/${article.slug}`,
        lastModified: new Date(articleUpdatedAt(article)),
        changeFrequency: 'yearly',
        priority: 0.6,
        alternates: { languages: bilingual(`/yayinlar/${article.slug}`) },
      })
    }

    // İçtihat and karar texts exist only in Turkish: the /en routes
    // canonicalise to /tr and are left out of the sitemap.
    if (locale !== 'tr') continue

    for (const ictihat of getAllIctihat()) {
      entries.push({
        url: `${BASE_URL}/${locale}/ictihat/${ictihat.slug}`,
        lastModified: new Date(ictihat.updatedAt || ictihat.kararTarihi),
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: { languages: turkishOnly(`/ictihat/${ictihat.slug}`) },
      })
    }

    for (const karar of getAllKararlar()) {
      entries.push({
        url: `${BASE_URL}/${locale}/kararlarimiz/${karar.slug}`,
        lastModified: new Date(karar.updatedAt || karar.kararTarihi || Date.now()),
        changeFrequency: 'yearly',
        priority: 0.6,
        alternates: { languages: turkishOnly(`/kararlarimiz/${karar.slug}`) },
      })
    }
  }

  return entries
}
