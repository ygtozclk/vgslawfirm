// Tek kanonik iletişim kaynağı — e-posta placeholder'dır (info@vgshukuk.com),
// alan adı e-postası aktifleştiğinde yalnızca burası güncellenir.
// Footer, iletişim sayfası, header, mobil arama çubuğu, ContactBox ve JSON-LD
// buradan okur. Telefon ve WhatsApp numarası aynıdır; başka yerde elle
// numara yazılmaz.
const postalAddress = {
  streetAddress: 'Strazburg Cad. No: 16/17, Sıhhiye',
  addressLocality: 'Çankaya',
  addressRegion: 'Ankara',
  postalCode: '06430',
  addressCountry: 'TR',
} as const

export const site = {
  name: 'VGS Hukuk & Danışmanlık',
  url: 'https://www.vgshukuk.com',
  email: 'info@vgshukuk.com',
  // Ekranda gösterilen biçim
  phone: '0539 659 55 84',
  // E.164 biçimi (tel: linkleri, wa.me ve JSON-LD telephone)
  phoneE164: '+905396595584',
  // WhatsApp hattı — telefonla aynı numara
  whatsapp: '+905396595584',
  postalAddress,
  // Görünen tek satırlık adres — postalAddress'ten türetilir
  address: `${postalAddress.streetAddress}, ${postalAddress.addressLocality} / ${postalAddress.addressRegion} ${postalAddress.postalCode}`,
  linkedin: 'https://linkedin.com/company/vgshukuk',
  logo: '/vgs-logo.png',
} as const

// E.164 biçimi (JSON-LD ve tel: linkleri için): "+905396595584"
export const sitePhoneE164 = site.phoneE164

// Görünen bir Türkiye numarasını ("0539 659 55 84", "+90 539 …") E.164'e çevirir.
export function toE164(display: string): string {
  const digits = display.replace(/\D/g, '')
  if (digits.startsWith('90')) return `+${digits}`
  if (digits.startsWith('0')) return `+90${digits.slice(1)}`
  return `+90${digits}`
}

export const telHref = `tel:${site.phoneE164}`

const WA_TEXT = {
  tr: 'Merhaba, SGK ilaç davası hakkında bilgi almak istiyorum.',
  en: 'Hello, I would like information about an SGK drug lawsuit.',
} as const

// wa.me linki (hazır mesajla). wa.me numarayı "+" olmadan bekler.
export function waHref(locale: string): string {
  const text = locale === 'en' ? WA_TEXT.en : WA_TEXT.tr
  return `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}
