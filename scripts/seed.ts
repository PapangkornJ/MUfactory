import { config } from 'dotenv';
config({ path: ['.env.local', '.env'] });
import { sql } from 'drizzle-orm';
import { getDb, schema } from '../lib/db';
import { INITIAL_BILLS, INITIAL_PRODUCTS } from '../lib/mufac-data';
import { isSearchConfigured, reindexAll, setupIndex } from '../lib/search';

/** Inserts the demo catalog/bills only for tables that are still empty, then (re)builds the search index. */
async function main() {
  const db = getDb();
  const [{ n: pc }] = await db.select({ n: sql<number>`count(*)::int` }).from(schema.products);
  if (pc === 0) {
    await db.insert(schema.products).values(INITIAL_PRODUCTS.map((p) => ({ ...p, isBestSeller: !!p.isBestSeller })));
    console.log(`✓ เพิ่มสินค้า ${INITIAL_PRODUCTS.length} รายการ`);
  } else console.log(`- ข้ามสินค้า (มีอยู่แล้ว ${pc})`);

  const [{ n: bc }] = await db.select({ n: sql<number>`count(*)::int` }).from(schema.bills);
  if (bc === 0) {
    await db.insert(schema.bills).values(INITIAL_BILLS);
    console.log(`✓ เพิ่มบิลตัวอย่าง ${INITIAL_BILLS.length} ใบ`);
  } else console.log(`- ข้ามบิล (มีอยู่แล้ว ${bc})`);

  await db
    .insert(schema.settings)
    .values({ key: 'global_discount', value: '0' })
    .onConflictDoNothing();

  if (isSearchConfigured()) {
    const { listProducts } = await import('../lib/server/repo');
    await setupIndex();
    await reindexAll(await listProducts());
    console.log('✓ สร้าง index Meilisearch เรียบร้อย');
  } else console.log('- ข้าม Meilisearch (ยังไม่ได้ตั้ง MEILISEARCH_HOST / MEILISEARCH_API_KEY)');
  process.exit(0);
}
main().catch((e) => { console.error(e); process.exit(1); });
