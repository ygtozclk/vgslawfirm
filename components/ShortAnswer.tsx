interface ShortAnswerProps {
  locale: string
  text: string
  // Overrides the default "Kısa Cevap" / "Short Answer" label, e.g. with the
  // exact search question ("Enhertu SGK Karşılıyor mu?") on drug articles.
  heading?: string
  className?: string
}

// Highlighted "Kısa Cevap" box under the H1 + byline of article and pillar
// pages — a self-contained answer passage for search snippets and AI answers.
export default function ShortAnswer({ locale, text, heading: headingProp, className = '' }: ShortAnswerProps) {
  const heading = headingProp ?? (locale === 'en' ? 'Short Answer' : 'Kısa Cevap')
  return (
    <section
      aria-label={heading}
      className={`rounded-sm border border-gold-500/40 border-l-4 border-l-gold-500 bg-night-800 px-6 py-5 ${className}`}
    >
      <h2 className="text-xs font-semibold uppercase tracking-widest text-gold-500">{heading}</h2>
      <p className="mt-2 text-body leading-relaxed text-paper">{text}</p>
    </section>
  )
}
