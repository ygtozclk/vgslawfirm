// Tek kanonik iletişim kaynağı — e-posta placeholder'dır (info@vgshukuk.com),
// alan adı e-postası aktifleştiğinde yalnızca burası güncellenir.
// Footer, iletişim sayfası ve JSON-LD (anasayfa LegalService) buradan okur.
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
  phone: '+90 539 659 5584',
  postalAddress,
  // Görünen tek satırlık adres — postalAddress'ten türetilir
  address: `${postalAddress.streetAddress}, ${postalAddress.addressLocality} / ${postalAddress.addressRegion} ${postalAddress.postalCode}`,
  linkedin: 'https://linkedin.com/company/vgshukuk',
  logo: '/vgs-logo.png',
} as const

// E.164 biçimi (JSON-LD ve tel: linkleri için): "+905396595584"
export const sitePhoneE164 = site.phone.replace(/\s/g, '')
