import { NextResponse, type NextRequest } from 'next/server';

// Optimistic check only: real authorization happens in the pages and route handlers.
export function middleware(request: NextRequest) {
  const hasSession = request.cookies.get('session')?.value === 'demo-token';
  if (!hasSession) {
    const url = new URL('/login', request.url);
    url.searchParams.set('next', request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/projects/:path*'],
};
