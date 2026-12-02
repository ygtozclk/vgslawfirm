import Link from 'next/link'

interface BylineProps {
  locale: string
  // Person author (linked to the profile page) or the firm itself (plain text)
  author: { name: string; href?: string }
  updatedAt: string
  className?: string
}

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale === 'en' ? 'en-GB' : 'tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// "Hazırlayan: Av. Barış Ürün · Son güncelleme: 2 Aralık 2026" line shown
// directly under the H1 of the pillar, article, karar and içtihat pages.
export default function Byline({ locale, author, updatedAt, className = '' }: BylineProps) {
  const en = locale === 'en'
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-mist-2 ${className}`}>
      <span>
        {en ? 'Prepared by' : 'Hazırlayan'}:{' '}
        {author.href ? (
          <Link
            href={author.href}
            rel="author"
            className="font-medium text-paper underline decoration-gold-500/50 underline-offset-2 transition-colors hover:text-gold-300"
          >
            {author.name}
          </Link>
        ) : (
          <span className="font-medium text-paper">{author.name}</span>
        )}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        {en ? 'Last updated' : 'Son güncelleme'}:{' '}
        <time dateTime={updatedAt}>{formatDate(updatedAt, locale)}</time>
      </span>
    </p>
  )
}
