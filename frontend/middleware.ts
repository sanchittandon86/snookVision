import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token');
  const protectedPaths = ['/dashboard', '/matches'];
  const { pathname } = request.nextUrl;

  // If accessing a protected route and no token, redirect to login
  if (protectedPaths.some((path) => pathname.startsWith(path)) && !token) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Otherwise, allow
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard', '/matches'],
};