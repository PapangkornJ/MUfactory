import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SESSION_COOKIE, getAuthConfig, verifySessionToken } from './auth';

export async function isAdmin() {
  const cfg = getAuthConfig();
  if (!cfg) return false;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySessionToken(token, cfg.secret);
}

/** Returns a 401 response if the caller is not an admin, otherwise null. */
export async function requireAdmin() {
  if (await isAdmin()) return null;
  return NextResponse.json({ ok: false, error: 'กรุณาเข้าสู่ระบบหลังบ้าน' }, { status: 401 });
}
