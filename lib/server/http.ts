import { NextResponse } from 'next/server';
import { isDbConfigured } from '../db';
import { ValidationError } from './validate';

export function dbMissing() {
  if (isDbConfigured()) return null;
  return NextResponse.json(
    { ok: false, error: 'ยังไม่ได้ตั้งค่า DATABASE_URL บนเซิร์ฟเวอร์' },
    { status: 503 }
  );
}

export function fail(e: unknown) {
  if (e instanceof ValidationError) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
  }
  // drizzle wraps driver errors: the Postgres code lives on e.cause
  const code = (e as { code?: string })?.code ?? (e as { cause?: { code?: string } })?.cause?.code;
  if (code === '23505') {
    return NextResponse.json({ ok: false, error: 'ข้อมูลซ้ำ (มี SKU หรือเลขบิลนี้อยู่แล้ว)' }, { status: 409 });
  }
  const msg = e instanceof Error ? e.message : '';
  if (msg.startsWith('ไม่พบสินค้า')) {
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
  console.error('[api]', e);
  return NextResponse.json({ ok: false, error: 'เกิดข้อผิดพลาดบนเซิร์ฟเวอร์' }, { status: 500 });
}
