import { renderOgImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'SGK İlaç Davası — VGS Hukuk & Danışmanlık'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return [{ lang: 'tr' }, { lang: 'en' }]
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return renderOgImage({
    title: lang === 'en'
      ? 'SGK Drug Lawsuit: Recovering Cancer Drug Costs From SGK'
      : "SGK İlaç Davası: Kanser İlacı Bedelinin SGK'dan Alınması",
    eyebrow: lang === 'en' ? 'Guide' : 'Rehber',
  })
}
