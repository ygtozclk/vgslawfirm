import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getDictionary, hasLocale } from '@/lib/i18n'
import type { Locale } from '@/lib/i18n'
import { team, getAttorneyBySlug } from '@/content/team'
import { getArticlesByAuthor } from '@/content/articles'
import { toE164 } from '@/lib/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import CTASection from '@/components/CTASection'
import { attorneyProfileUrl, clip, personNode, titleWithBrand, MAX_DESCRIPTION } from '@/lib/seo'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.vgshukuk.com'

export async function generateStaticParams() {
  return team.flatMap((a) => ['tr', 'en'].map((lang) => ({ lang, slug: a.slug })))
}

function describe(locale: Locale, name: string, title: string, areas: string[]) {
  return locale === 'en'
    ? clip(`${name}, ${title} at VGS Law & Consultancy, Ankara. Practice areas: ${areas.join(', ')}.`, MAX_DESCRIPTION)
    : clip(`${name}, VGS Hukuk & Danışmanlık, Ankara — ${title}. Çalışma alanları: ${areas.join(', ')}.`, MAX_DESCRIPTION)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const { lang, slug } = await params
  if (!hasLocale(lang)) return {}
  const attorney = getAttorneyBySlug(slug)
  if (!attorney) return {}
  const locale = lang as Locale
  const p = locale === 'en' ? attorney.en : attorney.tr
  const title = titleWithBrand(p.name, locale === 'en' ? 'VGS Law' : 'VGS Hukuk')
  const description = describe(locale, p.name, p.title, p.practiceAreas)
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `${SITE_URL}/${lang}/ekibimiz/${slug}`,
      languages: {
        tr: `${SITE_URL}/tr/ekibimiz/${slug}`,
        en: `${SITE_URL}/en/ekibimiz/${slug}`,
        'x-default': `${SITE_URL}/tr/ekibimiz/${slug}`,
      },
    },
    openGraph: {
      type: 'profile',
      url: `${SITE_URL}/${lang}/ekibimiz/${slug}`,
      title,
      description,
    },
  }
}

export default async function AttorneyProfilePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const attorney = getAttorneyBySlug(slug)
  if (!attorney) notFound()

  const dict = await getDictionary(locale)
  const d = dict.team
  const en = locale === 'en'
  const p = en ? attorney.en : attorney.tr
  const articles = getArticlesByAuthor(attorney.slug)
  const url = attorneyProfileUrl(attorney.slug, locale)

  const labels = {
    barNumber: en ? 'Bar registration no.' : 'Baro sicil no',
    barAdmissionYear: en ? 'Admitted to the bar' : 'Baroya kayıt yılı',
    articles: en ? 'Articles' : 'Makaleleri',
    contact: en ? 'Contact' : 'İletişim',
    back: en ? 'Back to Our Team' : 'Ekibimize Dön',
  }

  // Only filled fields are rendered (barNumber / barAdmissionYear stay empty
  // until their values are supplied).
  const facts: { label: string; value: string }[] = [
    { label: d.bar, value: p.bar },
    { label: labels.barNumber, value: attorney.barNumber ?? '' },
    { label: labels.barAdmissionYear, value: attorney.barAdmissionYear ?? '' },
    { label: d.education, value: p.education },
    { label: d.languages, value: p.languages.join(', ') },
  ].filter((f) => f.value.trim())

  const initials = p.name
    .split(' ')
    .filter((part) => !part.startsWith('Av.'))
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

  return (
    <>
      <section className="bg-night-900 px-6 pt-32 md:pt-44 pb-16" aria-labelledby="profile-heading">
        <div className="mx-auto max-w-4xl">
          <Breadcrumbs
            crumbs={[
              { label: dict.breadcrumbs.home, href: `/${locale}` },
              { label: d.heading, href: `/${locale}/ekibimiz` },
              { label: p.name },
            ]}
            light
          />
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div
              className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-night-700"
              aria-hidden="true"
            >
              <span className="text-3xl font-semibold text-gold-500" style={{ fontFamily: 'var(--font-heading)' }}>
                {initials}
              </span>
            </div>
            <div>
              <h1
                id="profile-heading"
                className="text-h1 font-semibold text-paper leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {p.name}
              </h1>
              <p className="mt-2 text-body text-gold-500">
                {p.title} — VGS Hukuk &amp; Danışmanlık
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 py-[clamp(3rem,6vw,5rem)]">
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-[1fr_16rem]">
          <div className="space-y-12">
            <section aria-labelledby="practice-heading">
              <h2
                id="practice-heading"
                className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-500"
              >
                {d.practiceAreas}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {p.practiceAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-paper-2 bg-paper-2 px-4 py-1.5 text-sm text-ink"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </section>

            {articles.length > 0 && (
              <section aria-labelledby="articles-heading">
                <h2
                  id="articles-heading"
                  className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-500"
                >
                  {labels.articles}
                </h2>
                <ul className="space-y-3">
                  {articles.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/${locale}/yayinlar/${a.slug}`}
                        className="block rounded-sm border border-paper-2 bg-paper px-5 py-4 text-sm font-medium text-ink transition-colors hover:border-gold-500 hover:text-gold-500"
                      >
                        {en ? a.en.title : a.tr.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-8">
            <dl className="grid gap-4 text-sm">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate">{f.label}</dt>
                  <dd className="mt-1 text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate">{labels.contact}</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={`mailto:${attorney.contact.email}`} className="text-gold-500 transition-colors hover:text-gold-300">
                    {attorney.contact.email}
                  </a>
                </li>
                {attorney.contact.phone && (
                  <li>
                    <a
                      href={`tel:${toE164(attorney.contact.phone)}`}
                      className="text-ink transition-colors hover:text-gold-500"
                    >
                      {attorney.contact.phone}
                    </a>
                  </li>
                )}
                {attorney.contact.linkedin && (
                  <li>
                    <a
                      href={attorney.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="text-ink transition-colors hover:text-gold-500"
                    >
                      {d.linkedin}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-12 max-w-4xl border-t border-paper-2 pt-8">
          <Link
            href={`/${locale}/ekibimiz`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gold-500 transition-colors hover:text-gold-300"
          >
            <svg className="h-4 w-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            {labels.back}
          </Link>
        </div>
      </section>

      <CTASection
        heading={dict.home.ctaHeading}
        subheading={dict.home.ctaSub}
        buttonLabel={dict.home.ctaButton}
        buttonHref={`/${locale}/iletisim`}
      />

      {/* JSON-LD: ProfilePage + Person (@id shared with article author refs) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            url,
            inLanguage: locale,
            mainEntity: personNode(attorney, locale),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: dict.breadcrumbs.home, item: `${SITE_URL}/${locale}` },
              { '@type': 'ListItem', position: 2, name: d.heading, item: `${SITE_URL}/${locale}/ekibimiz` },
              { '@type': 'ListItem', position: 3, name: p.name },
            ],
          }),
        }}
      />
    </>
  )
}
