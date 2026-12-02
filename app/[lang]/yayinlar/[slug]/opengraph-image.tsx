import { renderOgImage, ogSize, ogContentType } from '@/lib/og'
import { articles, getArticleBySlug } from '@/content/articles'

export const alt = 'VGS Hukuk & Danışmanlık'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return articles.flatMap((a) => ['tr', 'en'].map((lang) => ({ lang, slug: a.slug })))
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const article = getArticleBySlug(slug)
  const title = article ? (lang === 'en' ? article.en.title : article.tr.title) : 'VGS Hukuk & Danışmanlık'
  return renderOgImage({ title, eyebrow: lang === 'en' ? 'Legal guide' : 'Hukuki rehber' })
}
