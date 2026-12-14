import { site, telHref, waHref } from '@/lib/site'
import { PhoneIcon, WhatsAppIcon } from './ContactIcons'

// Desktop header: phone icon + number (tel:) and a small WhatsApp icon.
// Hidden on mobile (the sticky CallBar covers it there) and between lg and xl,
// where the full nav already fills the row; the number text is
// shown only from 2xl up so the nav never wraps — narrower screens get icons.
export default function HeaderContact({ locale }: { locale: string }) {
  const en = locale === 'en'
  return (
    <div className="hidden items-center gap-1 md:flex lg:hidden xl:flex">
      <a
        href={telHref}
        data-event="call-click"
        aria-label={`${en ? 'Call' : 'Ara'}: ${site.phone}`}
        className="inline-flex h-9 items-center gap-2 rounded-sm px-2 text-sm font-medium text-paper/85 transition-colors hover:text-gold-300"
      >
        <PhoneIcon className="h-4 w-4 text-gold-500" />
        <span className="hidden whitespace-nowrap 2xl:inline">{site.phone}</span>
      </a>
      <a
        href={waHref(locale)}
        target="_blank"
        rel="noopener"
        data-event="whatsapp-click"
        aria-label="WhatsApp"
        className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#25D366] transition-colors hover:text-paper"
      >
        <WhatsAppIcon className="h-4 w-4" />
      </a>
    </div>
  )
}
