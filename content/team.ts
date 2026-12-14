import { site } from '@/lib/site'

export interface Attorney {
  id: string
  // Profile URL: /[lang]/ekibimiz/[slug]; also the JSON-LD Person @id fragment
  // (https://www.vgshukuk.com/#<slug>).
  slug: string
  // Left empty until the values are supplied — rendered (page + JSON-LD) only
  // when filled. Do not invent values.
  barNumber?: string
  barAdmissionYear?: string
  tr: {
    name: string
    title: string
    education: string
    languages: string[]
    practiceAreas: string[]
    bar: string
  }
  en: {
    name: string
    title: string
    education: string
    languages: string[]
    practiceAreas: string[]
    bar: string
  }
  contact: {
    phone?: string
    email: string
    linkedin?: string
  }
}

export const team: Attorney[] = [
  {
    id: 'baris-urun',
    slug: 'baris-urun',
    barNumber: '',
    barAdmissionYear: '',
    tr: {
      name: 'Av. Barış Ürün',
      title: 'Avukat',
      education: 'Atılım Üniversitesi',
      languages: ['Türkçe', 'İngilizce'],
      practiceAreas: [
        'Sosyal Güvenlik Hukuku (SGK İlaç Davaları)',
        'Sözleşmeler Hukuku',
        'İş Hukuku',
        'Kişisel Verilerin Korunması Hukuku',
        'Rekabet Hukuku',
      ],
      bar: 'Ankara Barosu',
    },
    en: {
      name: 'Av. Barış Ürün',
      title: 'Attorney',
      education: 'Atılım University',
      languages: ['Turkish', 'English'],
      practiceAreas: [
        'Social Security Law (SGK Drug Lawsuits)',
        'Contract Law',
        'Labour Law',
        'Personal Data Protection Law',
        'Competition Law',
      ],
      bar: 'Ankara Bar Association',
    },
    contact: {
      phone: site.phone,
      email: 'baris.urun@vgshukuk.com',
      linkedin: 'https://linkedin.com/in/avbaris',
    },
  },
  {
    id: 'dilek-ozaslan',
    slug: 'dilek-ozaslan-aydincilar',
    barNumber: '',
    barAdmissionYear: '',
    tr: {
      name: 'Av. Dilek Özaslan Aydıncılar',
      title: 'Arabulucu Avukat',
      education: 'Ankara Üniversitesi',
      languages: ['Türkçe'],
      practiceAreas: [
        'Sosyal Güvenlik Hukuku (SGK İlaç Davaları)',
        'İcra İflas Hukuku',
        'Aile Hukuku',
        'Miras Hukuku',
        'Ticaret Hukuku',
      ],
      bar: 'Ankara Barosu',
    },
    en: {
      name: 'Av. Dilek Özaslan Aydıncılar',
      title: 'Mediator Attorney',
      education: 'Ankara University',
      languages: ['Turkish'],
      practiceAreas: [
        'Social Security Law (SGK Drug Lawsuits)',
        'Enforcement and Bankruptcy Law',
        'Family Law',
        'Inheritance Law',
        'Commercial Law',
      ],
      bar: 'Ankara Bar Association',
    },
    contact: {
      email: 'dilek.ozaslan@vgshukuk.com',
    },
  },
]

export function getAttorneyBySlug(slug: string): Attorney | undefined {
  return team.find((a) => a.slug === slug)
}

// "Av. Barış Ürün" -> "Barış Ürün" (schema.org name; "Av." goes to honorificPrefix)
export function plainName(name: string): string {
  return name.replace(/^Av\.\s*/, '')
}
