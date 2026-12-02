// Reading time in minutes: ~200 words per minute, rounded up. Counted from
// the article body of the given language, so it follows the text. Kept in its
// own module (no content imports) because client components use it too.
export function readingMinutes(
  article: { tr: { content: string }; en: { content: string } },
  locale: string,
): number {
  const content = locale === 'en' ? article.en.content : article.tr.content
  const words = content.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
  return Math.max(1, Math.ceil(words / 200))
}
