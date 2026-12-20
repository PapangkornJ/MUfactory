import { Meilisearch } from 'meilisearch';
import type { Product } from './mufac-data';

export const PRODUCTS_INDEX = 'products';

export function isSearchConfigured() {
  return !!process.env.MEILISEARCH_HOST && !!process.env.MEILISEARCH_API_KEY;
}

function client() {
  return new Meilisearch({
    host: process.env.MEILISEARCH_HOST!,
    apiKey: process.env.MEILISEARCH_API_KEY!,
  });
}

// Meilisearch ids allow only [A-Za-z0-9_-]
const docId = (sku: string) => sku.replace(/[^A-Za-z0-9_-]/g, '_');

function toDoc(p: Product) {
  return {
    id: docId(p.sku),
    sku: p.sku,
    name: p.name,
    shortDesc: p.shortDesc,
    category: p.category,
    categoryLabel: p.categoryLabel,
    models: p.models,
    modelGroup: p.modelGroup,
    material: p.material,
    salePrice: p.salePrice,
  };
}

/** Create the index + settings (run from the seed / reindex scripts). */
export async function setupIndex() {
  const c = client();
  await c.createIndex(PRODUCTS_INDEX, { primaryKey: 'id' }).waitTask().catch(() => {});
  await c
    .index(PRODUCTS_INDEX)
    .updateSettings({
      searchableAttributes: ['name', 'sku', 'shortDesc', 'categoryLabel', 'models', 'material'],
      filterableAttributes: ['category', 'modelGroup'],
      sortableAttributes: ['salePrice'],
    })
    .waitTask();
}

export async function reindexAll(list: Product[]) {
  const idx = client().index(PRODUCTS_INDEX);
  await idx.deleteAllDocuments().waitTask();
  if (list.length) await idx.addDocuments(list.map(toDoc)).waitTask();
}

/** Best-effort: a search outage must never break an admin save. */
export async function upsertProduct(p: Product) {
  if (!isSearchConfigured()) return;
  try {
    await client().index(PRODUCTS_INDEX).addDocuments([toDoc(p)]);
  } catch (e) {
    console.error('[search] upsert failed', e);
  }
}

export async function searchSkus(q: string, limit = 60): Promise<string[] | null> {
  if (!isSearchConfigured()) return null;
  try {
    const res = await client()
      .index(PRODUCTS_INDEX)
      .search(q, { limit, attributesToRetrieve: ['sku'] });
    return (res.hits as Array<{ sku?: unknown }>).map((h) => String(h.sku));
  } catch (e) {
    console.error('[search] query failed', e);
    return null;
  }
}
