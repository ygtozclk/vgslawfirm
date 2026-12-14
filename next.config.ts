import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Fonts read from disk by the og:image routes (lib/og.tsx)
  outputFileTracingIncludes: {
    '/**/opengraph-image*': ['./assets/fonts/**/*'],
    '/**/opengraph-image*/**': ['./assets/fonts/**/*'],
  },
  /* 301 redirects from old Wix URL paths to preserve any existing rankings */
  redirects: async () => [
    // Wix team page
    { source: '/team-1', destination: '/tr/ekibimiz', permanent: true },
    // Wix practice area paths
    { source: '/ozelhukuk', destination: '/tr/calisma-alanlari/ozel-hukuk', permanent: true },
    { source: '/cezahukuku', destination: '/tr/calisma-alanlari/ceza-hukuku', permanent: true },
    { source: '/kamuhukuku', destination: '/tr/calisma-alanlari/kamu-hukuku', permanent: true },
    { source: '/social-rights', destination: '/tr/calisma-alanlari/kamu-hukuku', permanent: true },
    // Wix about page (English version used ?lang=en) — query-matched rule must come first
    {
      source: '/hakkimizda',
      has: [{ type: 'query', key: 'lang', value: 'en' }],
      destination: '/en/hakkimizda',
      permanent: true,
    },
    { source: '/hakkimizda', destination: '/tr/hakkimizda', permanent: true },
    // Wix blog/publications
    { source: '/yayinlarimiz', destination: '/tr/yayinlar', permanent: true },
    { source: '/blog', destination: '/tr/yayinlar', permanent: true },
    { source: '/post/:slug*', destination: '/tr/yayinlar', permanent: true },
    // Eski yer tutucu Enhertu makalesi → yeni Enhertu makalesi
    { source: '/tr/yayinlar/trastuzumab-derukstekan-sgk-ilac-bedeli', destination: '/tr/yayinlar/enhertu-sgk-karsiliyor-mu', permanent: true },
    { source: '/en/yayinlar/trastuzumab-derukstekan-sgk-ilac-bedeli', destination: '/en/yayinlar/enhertu-sgk-karsiliyor-mu', permanent: true },
    // Ayrı karar (ihtiyati tedbir ara kararı) — anlamsız "-2" slug'ından yeni slug'a
    { source: '/tr/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-karari-2', destination: '/tr/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-ihtiyati-tedbir-karari', permanent: true },
    { source: '/en/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-karari-2', destination: '/en/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-ihtiyati-tedbir-karari', permanent: true },
    // Wix contact
    { source: '/iletisim', destination: '/tr/iletisim', permanent: true },
    // İçtihat sayfaları: dava numarası bazlı eski slug'lardan konu bazlı yeni slug'lara 301
    { source: '/tr/ictihat/ygt-10hd-2025-3980', destination: '/tr/ictihat/kanser-ilaci-davasinda-derdestlik', permanent: true },
    { source: '/en/ictihat/ygt-10hd-2025-3980', destination: '/en/ictihat/kanser-ilaci-davasinda-derdestlik', permanent: true },
    { source: '/tr/ictihat/ygt-10hd-2025-10958', destination: '/tr/ictihat/kanser-ilaci-odeme-olcutleri', permanent: true },
    { source: '/en/ictihat/ygt-10hd-2025-10958', destination: '/en/ictihat/kanser-ilaci-odeme-olcutleri', permanent: true },
    { source: '/tr/ictihat/ygt-10hd-2025-11761', destination: '/tr/ictihat/odeme-listesi-disi-ilacta-ihtiyati-tedbir', permanent: true },
    { source: '/en/ictihat/ygt-10hd-2025-11761', destination: '/en/ictihat/odeme-listesi-disi-ilacta-ihtiyati-tedbir', permanent: true },
    { source: '/tr/ictihat/ygt-10hd-2025-8068', destination: '/tr/ictihat/kanser-ilaci-davasinda-feragat-vekalet-ucreti', permanent: true },
    { source: '/en/ictihat/ygt-10hd-2025-8068', destination: '/en/ictihat/kanser-ilaci-davasinda-feragat-vekalet-ucreti', permanent: true },
    { source: '/tr/ictihat/ygt-10hd-2025-3244', destination: '/tr/ictihat/kanser-ilaci-davasinin-acilmamis-sayilmasi', permanent: true },
    { source: '/en/ictihat/ygt-10hd-2025-3244', destination: '/en/ictihat/kanser-ilaci-davasinin-acilmamis-sayilmasi', permanent: true },
    { source: '/tr/ictihat/ygt-10hd-2024-10976', destination: '/tr/ictihat/ihtiyati-tedbirin-kaldirilmasi', permanent: true },
    { source: '/en/ictihat/ygt-10hd-2024-10976', destination: '/en/ictihat/ihtiyati-tedbirin-kaldirilmasi', permanent: true },
    // Eski Wix ?lang=en kök adresi → İngilizce anasayfa (tek adım)
    {
      source: '/',
      has: [{ type: 'query', key: 'lang', value: 'en' }],
      destination: '/en',
      permanent: true,
    },
    // Root → Turkish, permanent (308)
    { source: '/', destination: '/tr', permanent: true },
  ],
}

export default nextConfig
