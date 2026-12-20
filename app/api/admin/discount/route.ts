import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { dbMissing, fail } from '@/lib/server/http';
import { setGlobalDiscount } from '@/lib/server/repo';

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const missing = dbMissing();
  if (missing) return missing;
  try {
    const body = await req.json().catch(() => ({}));
    const n = Number(body?.pct);
    if (!Number.isFinite(n)) return NextResponse.json({ ok: false, error: 'pct ไม่ถูกต้อง' }, { status: 400 });
    const pct = Math.max(0, Math.min(80, Math.round(n)));
    await setGlobalDiscount(pct);
    return NextResponse.json({ ok: true, pct });
  } catch (e) {
    return fail(e);
  }
}
