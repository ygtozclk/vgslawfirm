// Title / meta description length limits used across the site.
export const MAX_TITLE = 60
export const MAX_DESCRIPTION = 160

// Builds "prefix item1, item2, … suffix" adding as many list items as fit
// within `max` characters; appends `more` (e.g. "vb.") when items are dropped.
export function fitList(
  prefix: string,
  items: string[],
  suffix: string,
  max = MAX_DESCRIPTION,
  more = '',
): string {
  for (let n = items.length; n > 0; n--) {
    const list = items.slice(0, n).join(', ') + (n < items.length && more ? ` ${more}` : '')
    const out = `${prefix}${list}${suffix}`
    if (out.length <= max) return out
  }
  return clip(`${prefix.trim()}${suffix}`, max)
}

// Shortens text to `max` characters at a word boundary, adding "…".
export function clip(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:·—–-]+$/, '')}…`
}

// "<title> | <brand>" — keeps the full brand suffix when it fits within
// MAX_TITLE, otherwise drops it; the title itself is never rewritten, only
// clipped at a word boundary as a last resort.
export function titleWithBrand(title: string, brand: string): string {
  const full = `${title} | ${brand}`
  if (full.length <= MAX_TITLE) return full
  return clip(title, MAX_TITLE)
}

// Compact <title> for a karar page: drops the etken madde parenthetical
// ("IMFINZI (Durvalumab) İçin" → "IMFINZI İçin") and "Hakkında Verilen",
// abbreviates the court suffix, then adds the brand only if it still fits.
// The on-page H1 keeps the full title.
export function kararSeoTitle(title: string): string {
  const short = title
    .replace(/\s*\([^)]*\)(?=\s+(İçin|Hakkında)\b)/u, '')
    .replace(' Hakkında Verilen ', ' ')
    .replace('(İş Mahkemesi)', '(İş Mah.)')
    .replace('(İdare Mahkemesi)', '(İdare Mah.)')
  return titleWithBrand(short, 'VGS Hukuk')
}
