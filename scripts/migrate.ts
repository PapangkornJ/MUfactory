import { config } from 'dotenv';
config({ path: ['.env.local', '.env'] });
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';

async function main() {
  if (!process.env.DATABASE_URL) throw new Error('ตั้งค่า DATABASE_URL ก่อน (ใน .env.local)');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });
  await migrate(drizzle(pool), { migrationsFolder: './drizzle' });
  await pool.end();
  console.log('✓ migrate เรียบร้อย');
}
main().catch((e) => { console.error(e); process.exit(1); });
