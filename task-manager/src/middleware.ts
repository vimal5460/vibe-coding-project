import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/auth';

const publicRoutes = ['/', '/login', '/api/auth'];
const adminRoutes = ['/admin', '/api/tasks/create'];

export async function middleware(request: NextRequest) {
  const session = await auth();
  const pathname = request.nextUrl.pathname;

  // Redirect to login if not authenticated and trying to access protected routes
  if (!publicRoutes.some((route) => pathname.startsWith(route)) && !session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Check admin access
  if (adminRoutes.some((route) => pathname.startsWith(route)) && session?.user?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
