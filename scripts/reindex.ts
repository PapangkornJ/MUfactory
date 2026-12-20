import { config } from 'dotenv';
config({ path: ['.env.local', '.env'] });
import { listProducts } from '../lib/server/repo';
import { isSearchConfigured, reindexAll, setupIndex } from '../lib/search';

async function main() {
  if (!isSearchConfigured()) throw new Error('ตั้งค่า MEILISEARCH_HOST / MEILISEARCH_API_KEY ก่อน');
  await setupIndex();
  const list = await listProducts();
  await reindexAll(list);
  console.log(`✓ index ${list.length} สินค้า`);
  process.exit(0);
}
main().catch((e) => { console.error(e); process.exit(1); });
