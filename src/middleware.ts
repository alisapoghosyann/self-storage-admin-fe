import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const middleware = (request: NextRequest) => {
  const accessToken = request.cookies.get('accessToken')?.value || null;
  const isAdmin = request.cookies.get('isAdmin')?.value === 'true';

  const { pathname } = request.nextUrl;

  if (!accessToken && pathname.startsWith('/dashboard')) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  if (
    accessToken &&
    (pathname === '/login' || pathname.startsWith('/password'))
  ) {
    const url = request.nextUrl.clone();
    url.pathname = '/dashboard/';
    return NextResponse.redirect(url);
  }
  if (!isAdmin) {
    if (
      pathname.startsWith('/dashboard/facilities') ||
      pathname.startsWith('/dashboard/filters') ||
      pathname.startsWith('/dashboard/permissions') ||
      pathname.startsWith('/dashboard/insurances') ||
      pathname.startsWith('/dashboard/taxes') ||
      pathname.startsWith('/dashboard/fees') ||
      pathname.startsWith('/dashboard/website')
    ) {
      const url = request.nextUrl.clone();
      url.pathname = '/dashboard/';
      url.searchParams.set('toast', 'permission-error');
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
};

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/password/:path*'],
};
