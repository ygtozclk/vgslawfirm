import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getDictionary, hasLocale } from '@/lib/i18n'
import type { Locale } from '@/lib/i18n'
import { getDrugArticles } from '@/content/articles'
import { getAllDrugs, getDrugComparisonRows, getDrugHref, getDrugLinks, getDrugNames } from '@/content/drugs'
import { getAllKararlar } from '@/content/kararlar'
import ArticleCard from '@/components/ArticleCard'
import Breadcrumbs from '@/components/Breadcrumbs'
import DrugLinkList from '@/components/DrugLinkList'
import { fitList, orgRef } from '@/lib/seo'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.vgshukuk.com'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const locale = lang as Locale
  const drugNames = getDrugNames(locale)

  const title = locale === 'en'
    ? 'Cancer Drugs Not Covered by SGK | VGS Law'
    : "SGK'nın Karşılamadığı Kanser İlaçları | VGS Hukuk"

  const description = locale === 'en'
    ? fitList('Drug-by-drug legal guides and court decisions for SGK reimbursement lawsuits: ', drugNames, '.')
    : fitList('SGK ilaç davalarında ilaç bazında hukuki rehberler ve mahkeme kararları: ', drugNames, '.')

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `${SITE_URL}/${lang}/ilaclar`,
      languages: {
        tr: `${SITE_URL}/tr/ilaclar`,
        en: `${SITE_URL}/en/ilaclar`,
        'x-default': `${SITE_URL}/tr/ilaclar`,
      },
    },
  }
}

export default async function IlaclarPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const locale = lang as Locale
  const dict = await getDictionary(locale)
  const drugArticles = getDrugArticles()
  const drugNames = getDrugNames(locale)
  const allDrugs = getAllDrugs()
  const drugLinks = getDrugLinks(locale)
  // Drugs with a karar but no article yet — linked straight to their decisions
  const kararOnlyDrugs = allDrugs.filter((drug) => !drug.articleSlug)
  const kararSayisi = getAllKararlar().length
  const comparisonRows = getDrugComparisonRows(locale)
  const en = locale === 'en'
  const table = {
    heading: en ? 'SGK Coverage at a Glance' : 'SGK Ödeme Durumu Karşılaştırması',
    drug: en ? 'Drug' : 'İlaç',
    ingredient: en ? 'Active ingredient' : 'Etken madde',
    status: en ? 'SGK coverage (December 2026)' : 'SGK ödeme durumu (Aralık 2026)',
    guide: en ? 'Guide' : 'Rehber',
    guideLink: en ? 'Read guide' : 'Rehberi oku',
    note: en
      ? 'Coverage status may change with amendments to the SUT. Last checked: December 2026.'
      : 'Ödeme durumu SUT değişikliklerine göre değişebilir. Son kontrol: Aralık 2026.',
  }
  const statusClass = ['bg-night-900 text-paper', 'bg-gold-300/40 text-ink', 'bg-paper-2 text-ink']

  const kararlarimizHeading = locale === 'en' ? 'Precedent Decisions' : 'Kararlarımız'
  const kararlarimizSub =
    locale === 'en'
      ? `Anonymised official court decisions from ${kararSayisi} SGK drug reimbursement cases we've handled.`
      : `Takip ettiğimiz ${kararSayisi} SGK ilaç davasına ait anonimleştirilmiş resmi mahkeme kararları.`
  const kararlarimizCta = locale === 'en' ? 'View the Decisions' : 'Kararları İncele'

  const heading = locale === 'en' ? 'Cancer Drugs Not Covered by SGK' : "SGK'nın Karşılamadığı Kanser İlaçları"
  const sub = locale === 'en'
    ? `Legal guides on SGK reimbursement disputes for each of the following targeted cancer drugs: ${drugNames.join(', ')}.`
    : `SGK'nın karşılanmasına ilişkin dava süreçleri bakımından ele alınan akıllı kanser ilaçları: ${drugNames.join(', ')}.`
  const readMoreLabel = dict.publications.readMore
  const byLabel = dict.publications.by

  return (
    <>
      {/* Page hero */}
      <section className="bg-night-900 px-6 pt-32 md:pt-44 pb-20" aria-labelledby="ilaclar-heading">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            crumbs={[
              { label: dict.breadcrumbs.home, href: `/${locale}` },
              { label: heading },
            ]}
            light
          />
          <h1
            id="ilaclar-heading"
            className="mt-6 text-h1 font-semibold text-paper leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {heading}
          </h1>
          <p className="mt-4 max-w-2xl text-body text-mist-2 leading-relaxed">{sub}</p>
        </div>
      </section>

      {/* SGK coverage comparison table — rows from content/drugs.ts sgkStatus
          (only drugs that have an article). No karar count column (Bar
          advertising rules). */}
      {comparisonRows.length > 0 && (
        <section className="bg-paper pt-[clamp(3rem,6vw,5rem)] px-6" aria-labelledby="sgk-table-heading">
          <div className="mx-auto max-w-6xl">
            <h2
              id="sgk-table-heading"
              className="mb-6 text-h3 font-semibold text-ink"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {table.heading}
            </h2>
            <div className="overflow-x-auto rounded-sm border border-paper-2">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-paper-2 bg-paper-2 text-left">
                    <th scope="col" className="py-3 px-4 font-semibold text-ink">{table.drug}</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-ink">{table.ingredient}</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-ink">{table.status}</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-ink">{table.guide}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.key} className="border-b border-paper-2/60 last:border-0">
                      <th scope="row" className="py-3 px-4 text-left font-semibold text-ink">{row.name}</th>
                      <td className="py-3 px-4 text-slate">{row.activeIngredient}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${statusClass[row.rank]}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Link
                          href={row.href}
                          className="font-medium text-ink underline decoration-gold-500 underline-offset-2 transition-colors hover:text-gold-500"
                        >
                          {table.guideLink}
                          <span className="sr-only">: {row.name}</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate">{table.note}</p>
          </div>
        </section>
      )}

      {/* All drugs — articles and kararlar combined */}
      <section className="bg-paper pt-[clamp(3rem,6vw,5rem)] px-6">
        <div className="mx-auto max-w-6xl">
          <DrugLinkList drugs={drugLinks} locale={locale} />
        </div>
      </section>

      {/* Drug article grid */}
      <section className="bg-paper py-[clamp(3rem,6vw,5rem)] px-6">
        <div className="mx-auto max-w-6xl">
          <h2
            className="mb-8 text-h3 font-semibold text-ink"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {locale === 'en' ? 'Legal Guides' : 'Hukuki Rehberler'}
          </h2>
          <ul
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={locale === 'en' ? 'Drugs' : 'İlaçlar'}
          >
            {drugArticles.map((article) => (
              <li key={article.slug}>
                <ArticleCard
                  article={article}
                  locale={locale}
                  readMoreLabel={readMoreLabel}
                  byLabel={byLabel}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Drugs with court decisions but no article yet */}
      {kararOnlyDrugs.length > 0 && (
        <section className="bg-paper pb-[clamp(4rem,8vw,7rem)] px-6">
          <div className="mx-auto max-w-6xl">
            <h2
              className="mb-8 text-h3 font-semibold text-ink"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {locale === 'en' ? 'Drugs With Court Decisions' : 'Mahkeme Kararı Bulunan İlaçlar'}
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {kararOnlyDrugs.map((drug) => (
                <li
                  key={drug.key}
                  className="rounded-sm border border-paper-2 bg-paper px-6 py-5 shadow-sm"
                >
                  <h3
                    className="text-lg font-semibold text-ink"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {drug.name[locale]}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {drug.kararlar.map((k) => (
                      <li key={k.slug}>
                        <Link
                          href={`/${locale}/kararlarimiz/${k.slug}`}
                          className="text-sm text-slate transition-colors hover:text-gold-500"
                        >
                          {k.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Kararlarımız — cross-link into the won-cases section */}
      <section className="bg-paper-2 py-[clamp(3rem,6vw,5rem)] px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start gap-6 rounded-sm border border-night-900/10 bg-paper px-8 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                className="text-h3 font-semibold text-ink"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {kararlarimizHeading}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate leading-relaxed">{kararlarimizSub}</p>
            </div>
            <Link
              href={`/${locale}/kararlarimiz`}
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-sm bg-night-900 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-night-800"
            >
              {kararlarimizCta}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: heading,
            description: sub,
            url: `${SITE_URL}/${locale}/ilaclar`,
            publisher: orgRef,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: allDrugs.map((drug, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `${SITE_URL}${getDrugHref(drug, locale)}`,
                name: drug.name[locale],
              })),
            },
          }),
        }}
      />
    </>
  )
}
