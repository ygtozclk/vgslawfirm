import Link from 'next/link'
import { site, sitePhoneE164 } from '@/lib/site'

// Plain above-the-fold contact prompt (pillar + drug article pages).
// Kept deliberately neutral — no "en iyi", "uzman", "garanti", "başarı oranı"
// style wording (Turkish Bar advertising rules).
export default function ContactBox({
  locale,
  dark = false,
  className = '',
}: {
  locale: 'tr' | 'en'
  dark?: boolean
  className?: string
}) {
  const text =
    locale === 'en'
      ? 'You can contact us to have your case file reviewed.'
      : 'Dosyanızın değerlendirilmesi için bizimle iletişime geçebilirsiniz.'
  const contactLabel = locale === 'en' ? 'Contact page' : 'İletişim sayfası'

  const box = dark
    ? 'border-gold-500/30 bg-night-800/60 text-mist-2'
    : 'border-night-900/10 bg-paper-2 text-slate'
  const link = dark
    ? 'text-gold-300 hover:text-gold-500'
    : 'text-ink hover:text-gold-500'

  return (
    <aside
      className={`flex flex-col gap-3 rounded-sm border px-5 py-4 text-sm leading-relaxed sm:flex-row sm:items-center sm:justify-between ${box} ${className}`}
      aria-label={locale === 'en' ? 'Contact' : 'İletişim'}
    >
      <p>{text}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
        <a
          href={`tel:${sitePhoneE164}`}
          className={`inline-flex min-h-[44px] items-center transition-colors ${link}`}
        >
          {site.phone}
        </a>
        <Link
          href={`/${locale}/iletisim`}
          className={`inline-flex min-h-[44px] items-center underline underline-offset-4 transition-colors ${link}`}
        >
          {contactLabel}
        </Link>
      </div>
    </aside>
  )
}
