import { NextResponse, type NextRequest } from 'next/server'

const EN = '/en'
const FA = '/fa'

/**
 * Persian is the default locale and is served from unprefixed URLs
 * (`/`, `/about`). English lives under `/en`. Internally both map to
 * the `[locale]` segment, so `/about` is rewritten to `/fa/about`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === EN || pathname.startsWith(`${EN}/`)) {
    return NextResponse.next()
  }

  if (pathname === FA || pathname.startsWith(`${FA}/`)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(FA.length) || '/'
    return NextResponse.redirect(url, 308)
  }

  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? FA : `${FA}${pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}
