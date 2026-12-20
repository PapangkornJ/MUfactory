import { and, desc, eq, ilike, or, sql } from 'drizzle-orm';
import { getDb, schema } from '../db';
import type { CustomerBill, Product } from '../mufac-data';

const { products, bills, settings } = schema;

type ProductRow = typeof products.$inferSelect;
type BillRow = typeof bills.$inferSelect;

export function rowToProduct(r: ProductRow): Product {
  return {
    sku: r.sku,
    name: r.name,
    shortDesc: r.shortDesc,
    category: r.category as Product['category'],
    categoryLabel: r.categoryLabel,
    models: r.models,
    modelGroup: r.modelGroup as Product['modelGroup'],
    cost: r.cost,
    wholesale: r.wholesale,
    retailPrice: r.retailPrice,
    salePrice: r.salePrice,
    exportPrice: r.exportPrice,
    discountPct: r.discountPct,
    stock: r.stock,
    image: r.image,
    material: r.material,
    surface: r.surface,
    dimension: r.dimension,
    lot: r.lot,
    prodDate: r.prodDate,
    machine: r.machine,
    qcNote: r.qcNote,
    colors: r.colors,
    isBestSeller: r.isBestSeller,
  };
}

function rowToBill(r: BillRow): CustomerBill {
  return {
    id: r.id,
    date: r.date,
    isoDate: r.isoDate,
    customerName: r.customerName,
    phone: r.phone,
    country: r.country,
    channel: r.channel as CustomerBill['channel'],
    tracking: r.tracking,
    status: r.status as CustomerBill['status'],
    shippingFee: r.shippingFee,
    items: r.items,
  };
}

/** Internal prices must never reach the public storefront. */
export function toPublicProduct(p: Product): Product {
  return { ...p, cost: 0, wholesale: 0 };
}

export async function listProducts() {
  const rows = await getDb().select().from(products).orderBy(desc(products.createdAt), products.sku);
  return rows.map(rowToProduct);
}

export async function getProduct(sku: string) {
  const [r] = await getDb().select().from(products).where(eq(products.sku, sku));
  return r ? rowToProduct(r) : null;
}

export async function getGlobalDiscount() {
  const [r] = await getDb().select().from(settings).where(eq(settings.key, 'global_discount'));
  return r ? Number(r.value) || 0 : 0;
}

export async function searchProductsSql(q: string, limit = 60) {
  const like = `%${q.replace(/[%_]/g, (m) => '\\' + m)}%`;
  const rows = await getDb()
    .select({ sku: products.sku })
    .from(products)
    .where(
      or(
        ilike(products.name, like),
        ilike(products.sku, like),
        ilike(products.shortDesc, like),
        ilike(products.categoryLabel, like),
        sql`${products.models}::text ilike ${like}`
      )
    )
    .limit(limit);
  return rows.map((r) => r.sku);
}

export async function insertProduct(p: Product) {
  const [r] = await getDb()
    .insert(products)
    .values({ ...p, isBestSeller: !!p.isBestSeller })
    .returning();
  return rowToProduct(r);
}

export async function patchProduct(sku: string, patch: Partial<Product>) {
  const { sku: _ignored, ...rest } = patch;
  void _ignored;
  if (Object.keys(rest).length === 0) return getProduct(sku);
  const [r] = await getDb()
    .update(products)
    .set({ ...rest, updatedAt: new Date() })
    .where(eq(products.sku, sku))
    .returning();
  return r ? rowToProduct(r) : null;
}

export async function adjustStockBy(sku: string, delta: number) {
  const [r] = await getDb()
    .update(products)
    .set({ stock: sql`greatest(0, ${products.stock} + ${delta})`, updatedAt: new Date() })
    .where(eq(products.sku, sku))
    .returning();
  return r ? rowToProduct(r) : null;
}

export async function setGlobalDiscount(pct: number) {
  const db = getDb();
  await db.transaction(async (tx) => {
    await tx
      .insert(settings)
      .values({ key: 'global_discount', value: String(pct) })
      .onConflictDoUpdate({ target: settings.key, set: { value: String(pct) } });
    await tx.update(products).set({ discountPct: pct, updatedAt: new Date() });
  });
}

export async function listBills() {
  const rows = await getDb().select().from(bills).orderBy(desc(bills.isoDate), desc(bills.id));
  return rows.map(rowToBill);
}

const TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

function bangkokToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
  const [y, m, d] = parts.split('-').map(Number);
  return { y, m, d, iso: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
}

export interface NewBillInput {
  id?: string;
  customerName: string;
  phone: string;
  country: string;
  channel: CustomerBill['channel'];
  tracking: string;
  status: CustomerBill['status'];
  shippingFee: number;
  items: CustomerBill['items'];
}

/** Saves the bill and deducts stock in one transaction. Date and (if needed) id are set by the server. */
export async function createBillTx(input: NewBillInput) {
  const today = bangkokToday();
  const prefix = `INV-${today.y}${String(today.m).padStart(2, '0')}-`;
  const db = getDb();

  return db.transaction(async (tx) => {
    for (const it of input.items) {
      const [p] = await tx.select({ sku: products.sku }).from(products).where(eq(products.sku, it.sku));
      if (!p) throw new Error(`ไม่พบสินค้า SKU ${it.sku}`);
    }

    let id = input.id;
    if (id) {
      const [dup] = await tx.select({ id: bills.id }).from(bills).where(eq(bills.id, id));
      if (dup) id = undefined;
    }
    if (!id) {
      await tx.execute(sql`select pg_advisory_xact_lock(7731)`);
      const [last] = await tx
        .select({ id: bills.id })
        .from(bills)
        .where(sql`${bills.id} like ${prefix + '%'}`)
        .orderBy(desc(bills.id))
        .limit(1);
      const n = last ? Number(last.id.slice(prefix.length)) + 1 : 1;
      id = `${prefix}${String(n).padStart(4, '0')}`;
    }

    const [row] = await tx
      .insert(bills)
      .values({
        id,
        date: `${today.d} ${TH_MONTHS[today.m - 1]} ${today.y}`,
        isoDate: today.iso,
        customerName: input.customerName,
        phone: input.phone,
        country: input.country,
        channel: input.channel,
        tracking: input.tracking,
        status: input.status,
        shippingFee: input.shippingFee,
        items: input.items,
      })
      .returning();

    const touched: Product[] = [];
    for (const it of input.items) {
      const [u] = await tx
        .update(products)
        .set({ stock: sql`greatest(0, ${products.stock} - ${it.qty})`, updatedAt: new Date() })
        .where(and(eq(products.sku, it.sku)))
        .returning();
      if (u) touched.push(rowToProduct(u));
    }
    return { bill: rowToBill(row), products: touched };
  });
}
