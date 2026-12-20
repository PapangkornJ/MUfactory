import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth-server';
import { dbMissing, fail } from '@/lib/server/http';
import { getGlobalDiscount, listProducts, toPublicProduct } from '@/lib/server/repo';

export const dynamic = 'force-dynamic';

export async function GET() {
  const missing = dbMissing();
  if (missing) return missing;
  try {
    const [list, globalDiscountPct, admin] = await Promise.all([
      listProducts(),
      getGlobalDiscount(),
      isAdmin(),
    ]);
    return NextResponse.json({
      ok: true,
      products: admin ? list : list.map(toPublicProduct),
      globalDiscountPct,
    });
  } catch (e) {
    return fail(e);
  }
}
