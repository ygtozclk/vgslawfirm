import 'server-only'
import { getDrugArticles } from '@/content/articles'
import { getAllKararlar, type Karar } from '@/content/kararlar'

// Unified drug list built from both drug articles (content/articles.ts) and
// kararlar (content/kararlar/*.md). Backs the homepage title, the /ilaclar hub
// and the /sgk-ilac-davasi pillar page.
//
// Order follows search volume — high-volume brands first. Each entry lists the
// lowercase terms (brand + etken madde spellings) used to match an article's
// drugName/title or a karar's frontmatter title to it, so e.g. "Trastuzumab
// Derukstekan" (article) and "ENHERTU (Trastuzumab Deruxtecan)" (karar)
// collapse into a single "Enhertu" entry.
// sgkStatus: "SGK ödeme durumu" cell of the /ilaclar comparison table. A row
// is shown only when the drug also has a published article, so filling it in
// for a drug whose article is still pending (e.g. Imfinzi) makes the row
// appear automatically once the article is added. rank orders the table:
// 0 = not covered, 1 = partially covered, 2 = covered.
type SgkStatus = { rank: 0 | 1 | 2; tr: string; en: string }

const NOT_COVERED: SgkStatus = { rank: 0, tr: 'Ödenmiyor', en: 'Not covered' }

const DRUG_REGISTRY: {
  key: string
  tr: string
  en: string
  terms: string[]
  // Etken madde (lowercase) — schema.org Drug.activeIngredient + table column
  activeIngredient?: { tr: string; en: string }
  sgkStatus?: SgkStatus
}[] = [
  {
    key: 'keytruda', tr: 'Keytruda', en: 'Keytruda', terms: ['keytruda', 'pembrolizumab'],
    activeIngredient: { tr: 'pembrolizumab', en: 'pembrolizumab' },
    sgkStatus: { rank: 1, tr: "Kısmen (6 kullanım, Temmuz 2025'ten beri)", en: 'Partially (6 uses, since July 2025)' },
  },
  {
    key: 'enhertu', tr: 'Enhertu', en: 'Enhertu', terms: ['enhertu', 'trastuzumab derukstekan', 'trastuzumab deruxtecan'],
    activeIngredient: { tr: 'trastuzumab derukstekan', en: 'trastuzumab deruxtecan' },
    sgkStatus: NOT_COVERED,
  },
  {
    key: 'imfinzi', tr: 'Imfinzi', en: 'Imfinzi', terms: ['imfinzi', 'durvalumab'],
    activeIngredient: { tr: 'durvalumab', en: 'durvalumab' },
    sgkStatus: { rank: 1, tr: "Kısmen (2 kullanım, Temmuz 2025'ten beri)", en: 'Partially (2 uses, since July 2025)' },
  },
  {
    key: 'tecentriq', tr: 'Tecentriq', en: 'Tecentriq', terms: ['tecentriq', 'atezolizumab'],
    activeIngredient: { tr: 'atezolizumab', en: 'atezolizumab' },
  },
  {
    key: 'opdivo', tr: 'Opdivo (Nivolumab)', en: 'Opdivo (Nivolumab)', terms: ['opdivo', 'nivolumab'],
    activeIngredient: { tr: 'nivolumab', en: 'nivolumab' },
  },
  {
    key: 'perjeta', tr: 'Perjeta', en: 'Perjeta', terms: ['perjeta', 'pertuzumab'],
    activeIngredient: { tr: 'pertuzumab', en: 'pertuzumab' },
    sgkStatus: { rank: 2, tr: 'Ödeniyor (onaylı protokolde)', en: 'Covered (approved protocol)' },
  },
  {
    key: 'trodelvy', tr: 'Trodelvy', en: 'Trodelvy', terms: ['trodelvy', 'sacituzumab'],
    activeIngredient: { tr: 'sacituzumab govitekan', en: 'sacituzumab govitecan' },
    sgkStatus: NOT_COVERED,
  },
  {
    key: 'lumakras', tr: 'Lumakras', en: 'Lumakras', terms: ['lumakras', 'sotorasib'],
    activeIngredient: { tr: 'sotorasib', en: 'sotorasib' },
    sgkStatus: NOT_COVERED,
  },
  {
    key: 'padcev', tr: 'Padcev', en: 'Padcev', terms: ['padcev', 'enfortumab'],
    activeIngredient: { tr: 'enfortumab vedotin', en: 'enfortumab vedotin' },
  },
  {
    key: 'erbitux', tr: 'Erbitux', en: 'Erbitux', terms: ['erbitux', 'cetuksimab', 'cetuximab'],
    activeIngredient: { tr: 'setuksimab', en: 'cetuximab' },
    sgkStatus: { rank: 1, tr: 'Kısmen (SUT şartlarıyla)', en: 'Partially (under SUT conditions)' },
  },
  {
    key: 'bevax', tr: 'Bevax', en: 'Bevax', terms: ['bevax'],
    activeIngredient: { tr: 'bevasizumab', en: 'bevacizumab' },
    sgkStatus: { rank: 1, tr: "Kısmen (SUT endikasyonlarında)", en: 'Partially (SUT indications only)' },
  },
  {
    key: 'prexet', tr: 'Prexet', en: 'Prexet', terms: ['prexet'],
    activeIngredient: { tr: 'pemetreksed', en: 'pemetrexed' },
    sgkStatus: { rank: 2, tr: 'Ödeniyor (SUT koşullarıyla)', en: 'Covered (under SUT conditions)' },
  },
  {
    key: 'yulareb', tr: 'Yulareb', en: 'Yulareb', terms: ['yulareb', 'abemasiklib', 'abemaciclib'],
    activeIngredient: { tr: 'abemasiklib', en: 'abemaciclib' },
    sgkStatus: NOT_COVERED,
  },
]

export interface Drug {
  key: string
  name: { tr: string; en: string }
  articleSlug?: string
  activeIngredient?: { tr: string; en: string }
  sgkStatus?: SgkStatus
  // Newest first (inherits getAllKararlar() ordering)
  kararlar: Karar[]
}

// Turkish-safe lowercase: "TECENTRİQ".toLowerCase() would otherwise yield a
// combining dot ("tecentri̇q") and break substring matches.
export function normalizeDrugText(s: string): string {
  return s.replace(/İ/g, 'I').replace(/ı/g, 'i').toLowerCase()
}

function matchesTerms(text: string, terms: string[]): boolean {
  const norm = normalizeDrugText(text)
  return terms.some((t) => norm.includes(t))
}

let _cache: Drug[] | null = null

export function getAllDrugs(): Drug[] {
  if (_cache) return _cache
  const articles = getDrugArticles()
  const kararlar = getAllKararlar()
  const usedArticles = new Set<string>()

  const drugs: Drug[] = []
  for (const entry of DRUG_REGISTRY) {
    const article = articles.find((a) =>
      matchesTerms(`${a.drugName.tr} ${a.drugName.en} ${a.tr.title}`, entry.terms)
    )
    if (article) usedArticles.add(article.slug)
    const matched = kararlar.filter((k) => matchesTerms(k.title, entry.terms))
    if (!article && matched.length === 0) continue
    drugs.push({
      key: entry.key,
      name: { tr: entry.tr, en: entry.en },
      articleSlug: article?.slug,
      activeIngredient: entry.activeIngredient,
      sgkStatus: entry.sgkStatus,
      kararlar: matched,
    })
  }

  // Drug articles added later without a registry entry are still listed
  // (appended at the end) so nothing silently drops off the title/hub.
  for (const a of articles) {
    if (usedArticles.has(a.slug)) continue
    drugs.push({
      key: a.slug,
      name: { tr: a.drugName.tr, en: a.drugName.en },
      articleSlug: a.slug,
      kararlar: kararlar.filter((k) => matchesTerms(k.title, [normalizeDrugText(a.drugName.tr)])),
    })
  }

  _cache = drugs
  return drugs
}

export function getDrugNames(locale: 'tr' | 'en'): string[] {
  return getAllDrugs().map((d) => d.name[locale])
}

// Article page when one exists, otherwise the drug's most recent karar.
export function getDrugHref(drug: Drug, locale: string): string {
  if (drug.articleSlug) return `/${locale}/yayinlar/${drug.articleSlug}`
  return `/${locale}/kararlarimiz/${drug.kararlar[0].slug}`
}

// Serializable shape for DrugLinkList
export function getDrugLinks(locale: 'tr' | 'en') {
  return getAllDrugs().map((d) => ({
    key: d.key,
    name: d.name[locale],
    href: getDrugHref(d, locale),
    kararCount: d.kararlar.length,
  }))
}

export function getDrugForKarar(karar: Karar): Drug | undefined {
  return getAllDrugs().find((d) => d.kararlar.some((k) => k.slug === karar.slug))
}

export function getRelatedKararlar(karar: Karar): Karar[] {
  const drug = getDrugForKarar(karar)
  if (!drug) return []
  return drug.kararlar.filter((k) => k.slug !== karar.slug)
}

export function getDrugForArticle(articleSlug: string): Drug | undefined {
  return getAllDrugs().find((d) => d.articleSlug === articleSlug)
}

// schema.org "about" node for an article / karar page about a drug.
export function drugAboutNode(drug: Drug | undefined, locale: 'tr' | 'en') {
  if (!drug) return undefined
  const name = drug.name[locale].replace(/\s*\(.*\)$/, '')
  return {
    '@type': 'Drug',
    name,
    ...(drug.activeIngredient && { activeIngredient: drug.activeIngredient[locale] }),
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1)
}

// Rows of the /ilaclar "SGK ödeme durumu" comparison table: only drugs that
// have both a published article and an sgkStatus, ordered not covered ->
// partially -> covered (registry order within each group).
export function getDrugComparisonRows(locale: 'tr' | 'en') {
  return getAllDrugs()
    .filter((d): d is Drug & { articleSlug: string; sgkStatus: SgkStatus } => Boolean(d.articleSlug && d.sgkStatus))
    .map((d, i) => ({ d, i }))
    .sort((a, b) => a.d.sgkStatus.rank - b.d.sgkStatus.rank || a.i - b.i)
    .map(({ d }) => ({
      key: d.key,
      name: d.name[locale].replace(/\s*\(.*\)$/, ''),
      activeIngredient: d.activeIngredient ? capitalize(d.activeIngredient[locale]) : '',
      status: d.sgkStatus[locale],
      rank: d.sgkStatus.rank,
      href: `/${locale}/yayinlar/${d.articleSlug}`,
    }))
}
