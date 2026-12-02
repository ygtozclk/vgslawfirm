import { getPublishedArticles } from '@/content/articles'
import { pillarShortAnswer } from '@/content/sgk-ilac-davasi'
import { site } from '@/lib/site'

// /llms.txt — generated from the content lists at build time.
export const dynamic = 'force-static'

const BASE = `${site.url}/tr`

function oneLine(s: string): string {
  return s.replace(/\s+/g, ' ').trim()
}

export function GET() {
  const articles = getPublishedArticles()
    // Drug guides first, then other publications
    .slice()
    .sort((a, b) => Number(Boolean(b.drugName)) - Number(Boolean(a.drugName)))

  const lines = [
    `# ${site.name}`,
    "> Ankara merkezli hukuk bürosu. SGK'nın karşılamadığı kanser ilaçlarının bedeline ilişkin iş ve idare mahkemesi davalarını takip eder.",
    '',
    '## Rehberler',
    `- [SGK İlaç Davası](${BASE}/sgk-ilac-davasi): ${oneLine(pillarShortAnswer.tr)}`,
    `- [SGK'nın Karşılamadığı Kanser İlaçları](${BASE}/ilaclar): İlaç bazında SGK ödeme durumu karşılaştırma tablosu ve hukuki rehberler.`,
    ...articles.map(
      (a) => `- [${oneLine(a.tr.title)}](${BASE}/yayinlar/${a.slug}): ${oneLine(a.tr.shortAnswer ?? a.tr.summary)}`,
    ),
    '',
    '## Mahkeme kararları',
    `- [Kararlarımız](${BASE}/kararlarimiz): Takip edilen davalara ait anonimleştirilmiş resmi mahkeme kararları.`,
    '',
    '## İçtihat',
    `- [Yargıtay kararları](${BASE}/ictihat)`,
    '',
    '## İletişim',
    `- [İletişim](${BASE}/iletisim)`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
