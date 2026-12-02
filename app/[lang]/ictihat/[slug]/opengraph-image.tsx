import { renderOgImage, ogSize, ogContentType } from '@/lib/og'
import { getAllIctihat, getIctihatBySlug } from '@/content/ictihat'

export const alt = 'VGS Hukuk & Danışmanlık — Yargıtay Kararı'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return getAllIctihat().flatMap((i) => ['tr', 'en'].map((lang) => ({ lang, slug: i.slug })))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const ictihat = getIctihatBySlug(slug)
  return renderOgImage({
    title: ictihat?.seoTitle?.replace(/\s*\|.*$/, '') ?? ictihat?.konu ?? 'Yargıtay Kararları',
    eyebrow: ictihat?.daire ?? 'Yargıtay',
  })
}
