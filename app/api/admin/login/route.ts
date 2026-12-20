import { NextResponse } from 'next/server';
import { SESSION_COOKIE, SESSION_MAX_AGE, createSessionToken, getAuthConfig, safeEqual } from '@/lib/auth';

export async function POST(req: Request) {
  const cfg = getAuthConfig();
  if (!cfg) {
    return NextResponse.json(
      { ok: false, error: 'ยังไม่ได้ตั้งค่า ADMIN_USERNAME / ADMIN_PASSWORD / AUTH_SECRET บนเซิร์ฟเวอร์' },
      { status: 500 }
    );
  }
  let body: { username?: string; password?: string } = {};
  try {
    body = await req.json();
  } catch {}
  const okUser = safeEqual(String(body.username ?? ''), cfg.username);
  const okPass = safeEqual(String(body.password ?? ''), cfg.password);
  if (!okUser || !okPass) {
    return NextResponse.json({ ok: false, error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSessionToken(cfg.secret), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
