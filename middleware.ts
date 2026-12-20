import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, getAuthConfig, verifySessionToken } from '@/lib/auth';

export async function middleware(req: NextRequest) {
  const cfg = getAuthConfig();
  const ok = !!cfg && (await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value, cfg.secret));
  if (ok) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = '/';
  url.search = '?login=1';
  return NextResponse.redirect(url);
}

export const config = { matcher: ['/admin/:path*'] };
