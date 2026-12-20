import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { dbMissing, fail } from '@/lib/server/http';
import { adjustStockBy } from '@/lib/server/repo';

/** Atomic stock change (stock = max(0, stock + delta)), safe for rapid +/- clicks. */
export async function POST(req: Request, ctx: { params: Promise<{ sku: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const missing = dbMissing();
  if (missing) return missing;
  try {
    const { sku } = await ctx.params;
    const body = await req.json().catch(() => ({}));
    const delta = Math.round(Number(body?.delta));
    if (!Number.isFinite(delta) || Math.abs(delta) > 100000) {
      return NextResponse.json({ ok: false, error: 'delta ไม่ถูกต้อง' }, { status: 400 });
    }
    const product = await adjustStockBy(sku, delta);
    if (!product) return NextResponse.json({ ok: false, error: 'ไม่พบสินค้า' }, { status: 404 });
    return NextResponse.json({ ok: true, product });
  } catch (e) {
    return fail(e);
  }
}
