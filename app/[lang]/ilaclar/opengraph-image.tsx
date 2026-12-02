import { renderOgImage, ogSize, ogContentType } from '@/lib/og'

export const alt = "SGK'nın Karşılamadığı Kanser İlaçları — VGS Hukuk & Danışmanlık"
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return [{ lang: 'tr' }, { lang: 'en' }]
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return renderOgImage({
    title: lang === 'en' ? 'Cancer Drugs Not Covered by SGK' : "SGK'nın Karşılamadığı Kanser İlaçları",
    eyebrow: lang === 'en' ? 'Drug guides' : 'İlaç rehberleri',
  })
}
