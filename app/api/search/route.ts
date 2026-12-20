import { NextResponse } from 'next/server';
import { dbMissing, fail } from '@/lib/server/http';
import { searchProductsSql } from '@/lib/server/repo';
import { searchSkus } from '@/lib/search';

export const dynamic = 'force-dynamic';

/** Meilisearch first (typo-tolerant); falls back to SQL ILIKE if it is not configured or down. */
export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get('q') || '').trim().slice(0, 100);
  if (!q) return NextResponse.json({ ok: true, engine: 'none', skus: null });
  const viaMeili = await searchSkus(q);
  if (viaMeili) return NextResponse.json({ ok: true, engine: 'meilisearch', skus: viaMeili });
  const missing = dbMissing();
  if (missing) return missing;
  try {
    return NextResponse.json({ ok: true, engine: 'sql', skus: await searchProductsSql(q) });
  } catch (e) {
    return fail(e);
  }
}
