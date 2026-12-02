import { renderOgImage, ogSize, ogContentType } from '@/lib/og'

// Homepage og:image — also the fallback for child routes without their own.
export const alt = 'VGS Hukuk & Danışmanlık'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return [{ lang: 'tr' }, { lang: 'en' }]
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return renderOgImage({
    title: lang === 'en'
      ? 'SGK Drug Reimbursement Lawsuits for Cancer Drugs'
      : 'SGK İlaç Davası ve Kanser İlacı Bedeli',
    eyebrow: lang === 'en' ? 'Law Firm · Ankara' : 'Hukuk Bürosu · Ankara',
  })
}
