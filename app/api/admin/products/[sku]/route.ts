import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { dbMissing, fail } from '@/lib/server/http';
import { patchProduct } from '@/lib/server/repo';
import { parseProductPatch } from '@/lib/server/validate';
import { upsertProduct } from '@/lib/search';

export async function PATCH(req: Request, ctx: { params: Promise<{ sku: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const missing = dbMissing();
  if (missing) return missing;
  try {
    const { sku } = await ctx.params;
    const product = await patchProduct(sku, parseProductPatch(await req.json().catch(() => null)));
    if (!product) return NextResponse.json({ ok: false, error: 'ไม่พบสินค้า' }, { status: 404 });
    await upsertProduct(product);
    return NextResponse.json({ ok: true, product });
  } catch (e) {
    return fail(e);
  }
}
