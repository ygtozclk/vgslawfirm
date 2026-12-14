import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const locales = ['tr', 'en']
const defaultLocale = 'tr'

function getLocale(request: NextRequest): string {
  const acceptLanguage = request.headers.get('accept-language') ?? ''
  if (acceptLanguage.toLowerCase().startsWith('en')) return 'en'
  return defaultLocale
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  // Old Wix URLs used ?lang=en for the English version (e.g.
  // /tr/calisma-alanlari/ozel-hukuk?lang=en, /hakkimizda?lang=en). Send them
  // to the /en/... equivalent and drop the parameter (308).
  if (searchParams.get('lang') === 'en') {
    const rest = pathname.replace(/^\/(tr|en)(?=\/|$)/, '')
    const target = new URL(`/en${rest === '/' ? '' : rest}`, request.url)
    const params = new URLSearchParams(searchParams)
    params.delete('lang')
    target.search = params.toString()
    return NextResponse.redirect(target, 308)
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return NextResponse.next()

  const locale = getLocale(request)
  const newUrl = new URL(`/${locale}${pathname}`, request.url)
  newUrl.search = request.nextUrl.search
  return NextResponse.redirect(newUrl)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api|.*\\..*).*)'],
}
