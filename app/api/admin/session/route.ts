import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, getAuthConfig, verifySessionToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const cfg = getAuthConfig();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const authed = !!cfg && (await verifySessionToken(token, cfg.secret));
  return NextResponse.json({ authed });
}
