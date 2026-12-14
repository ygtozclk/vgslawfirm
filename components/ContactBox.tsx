import Link from 'next/link'
import { site, telHref, waHref } from '@/lib/site'
import { PhoneIcon, WhatsAppIcon } from './ContactIcons'

// Plain contact prompt (pillar, drug article and karar pages).
// Kept deliberately neutral — no "en iyi", "uzman", "garanti", "ücretsiz",
// "başarı oranı" style wording (Turkish Bar advertising rules).
export default function ContactBox({
  locale,
  dark = false,
  className = '',
  text,
}: {
  locale: 'tr' | 'en'
  dark?: boolean
  className?: string
  text?: string
}) {
  const en = locale === 'en'
  const lead =
    text ??
    (en
      ? 'You can contact us to have your case file reviewed.'
      : 'Dosyanızın değerlendirilmesi için bizimle iletişime geçebilirsiniz.')
  const contactLabel = en ? 'Contact page' : 'İletişim sayfası'
  const waNote = en
    ? 'Please do not share medical reports or identity details over WhatsApp; documents are requested securely after the initial conversation.'
    : 'Lütfen WhatsApp üzerinden sağlık raporu veya kimlik bilgisi paylaşmayın; belgeler görüşme sonrası güvenli şekilde talep edilir.'

  const box = dark
    ? 'border-gold-500/30 bg-night-800/60 text-mist-2'
    : 'border-night-900/10 bg-paper-2 text-slate'
  const link = dark
    ? 'text-gold-300 hover:text-gold-500'
    : 'text-ink hover:text-gold-500'
  const btn =
    'inline-flex min-h-[44px] items-center gap-2 rounded-sm px-4 text-sm font-semibold transition-colors'

  return (
    <aside
      className={`rounded-sm border px-5 py-4 text-sm leading-relaxed ${box} ${className}`}
      aria-label={en ? 'Contact' : 'İletişim'}
    >
      <p>{lead}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <a href={telHref} data-event="call-click" className={`${btn} bg-gold-500 text-night-900 hover:bg-gold-300`}>
          <PhoneIcon className="h-4 w-4" />
          {en ? 'Call Now' : 'Hemen Ara'}
          <span className="font-normal">· {site.phone}</span>
        </a>
        <a
          href={waHref(locale)}
          target="_blank"
          rel="noopener"
          data-event="whatsapp-click"
          className={`${btn} bg-[#25D366] text-night-900 hover:bg-[#1ebe5b]`}
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          href={`/${locale}/iletisim`}
          data-event="contact-click"
          className={`inline-flex min-h-[44px] items-center px-1 font-semibold underline underline-offset-4 transition-colors ${link}`}
        >
          {contactLabel}
        </Link>
      </div>
      <p className="mt-3 text-xs leading-relaxed opacity-90">{waNote}</p>
    </aside>
  )
}
