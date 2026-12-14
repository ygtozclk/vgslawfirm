import Link from 'next/link'
import { telHref, waHref } from '@/lib/site'
import { MailIcon, PhoneIcon, WhatsAppIcon } from './ContactIcons'

// Mobile-only sticky contact bar (Hemen Ara / WhatsApp / İletişim).
// Fixed height (CALL_BAR_HEIGHT + safe-area inset) so it never shifts layout;
// the [lang] layout reserves the same space under <main>/footer on mobile.
// Wording kept neutral and without animation (Turkish Bar advertising rules).
export default function CallBar({ locale }: { locale: string }) {
  const en = locale === 'en'
  const base =
    'flex h-full flex-1 items-center justify-center gap-2 rounded-sm text-sm font-semibold transition-colors'

  return (
    <nav
      aria-label={en ? 'Quick contact' : 'Hızlı iletişim'}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-night-700 bg-night-900 md:hidden print:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex h-14 items-stretch gap-2 px-2 py-1.5">
        <a href={telHref} data-event="call-click" className={`${base} bg-gold-500 text-night-900 hover:bg-gold-300`}>
          <PhoneIcon className="h-4 w-4" />
          {en ? 'Call Now' : 'Hemen Ara'}
        </a>
        <a
          href={waHref(locale)}
          target="_blank"
          rel="noopener"
          data-event="whatsapp-click"
          className={`${base} bg-[#25D366] text-night-900 hover:bg-[#1ebe5b]`}
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          href={`/${locale}/iletisim`}
          data-event="contact-click"
          className={`${base} border border-paper/30 text-paper hover:border-gold-500 hover:text-gold-300`}
        >
          <MailIcon className="h-4 w-4" />
          {en ? 'Contact' : 'İletişim'}
        </Link>
      </div>
    </nav>
  )
}
