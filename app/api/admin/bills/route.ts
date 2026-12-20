import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-server';
import { dbMissing, fail } from '@/lib/server/http';
import { createBillTx, listBills } from '@/lib/server/repo';
import { parseNewBill } from '@/lib/server/validate';

export const dynamic = 'force-dynamic';

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const missing = dbMissing();
  if (missing) return missing;
  try {
    return NextResponse.json({ ok: true, bills: await listBills() });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const missing = dbMissing();
  if (missing) return missing;
  try {
    const result = await createBillTx(parseNewBill(await req.json().catch(() => null)));
    return NextResponse.json({ ok: true, ...result }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}
