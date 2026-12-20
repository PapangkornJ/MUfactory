import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { dbMissing, fail } from '@/lib/server/http';
import { insertProduct } from '@/lib/server/repo';
import { parseNewProduct } from '@/lib/server/validate';
import { upsertProduct } from '@/lib/search';

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const missing = dbMissing();
  if (missing) return missing;
  try {
    const product = await insertProduct(parseNewProduct(await req.json().catch(() => null)));
    await upsertProduct(product);
    return NextResponse.json({ ok: true, product }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}
