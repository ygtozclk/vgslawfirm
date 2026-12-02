import { renderOgImage, ogSize, ogContentType } from '@/lib/og'
import { getAllKararlar, getKararBySlug } from '@/content/kararlar'

export const alt = 'VGS Hukuk & Danışmanlık — Emsal Karar'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return getAllKararlar().flatMap((k) => ['tr', 'en'].map((lang) => ({ lang, slug: k.slug })))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const karar = getKararBySlug(slug)
  return renderOgImage({
    title: karar?.title ?? 'Emsal Kararlar',
    eyebrow: karar?.mahkemeTuru ? `Emsal Karar · ${karar.mahkemeTuru}` : 'Emsal Karar',
  })
}
