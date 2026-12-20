import { Pool } from 'pg';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from './schema';

export type Db = NodePgDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __mufacPool?: Pool };

export function isDbConfigured() {
  return !!process.env.DATABASE_URL;
}

export function getDb(): Db {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  if (!globalForDb.__mufacPool) {
    // Works with Neon and Supabase connection strings (use the pooled one on Vercel).
    globalForDb.__mufacPool = new Pool({ connectionString: url, max: 5 });
  }
  return drizzle(globalForDb.__mufacPool, { schema });
}

export { schema };
