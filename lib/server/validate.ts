import type { CustomerBill, Product } from '../mufac-data';
import type { NewBillInput } from './repo';

const CATEGORIES = ['caliper', 'disc', 'cover', 'drivetrain', 'suspension'];
const MODEL_GROUPS = ['lead', 'pcx', 'mio', 'wave', 'nmax'];
const CHANNELS = ['LINE OA', 'Facebook', 'Shopee', 'Lazada', 'TikTok Shop', 'หน้าโรงงาน'];
const STATUSES = ['paid', 'pending', 'cod'];

const INT_FIELDS = ['cost', 'wholesale', 'retailPrice', 'salePrice', 'exportPrice', 'stock'] as const;
const STR_FIELDS = [
  'name', 'shortDesc', 'categoryLabel', 'image', 'material', 'surface',
  'dimension', 'lot', 'prodDate', 'machine', 'qcNote',
] as const;
const ARR_FIELDS = ['models', 'colors'] as const;

export const SKU_RE = /^[A-Za-z0-9_-]{2,40}$/;

export class ValidationError extends Error {}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

function toInt(v: unknown, field: string, min = 0, max = 100_000_000) {
  const n = Number(v);
  if (!Number.isFinite(n)) throw new ValidationError(`${field} ต้องเป็นตัวเลข`);
  return Math.min(max, Math.max(min, Math.round(n)));
}

/** Accepts a partial product; unknown keys are dropped. */
export function parseProductPatch(body: unknown): Partial<Product> {
  if (!isObj(body)) throw new ValidationError('ข้อมูลไม่ถูกต้อง');
  const out: Record<string, unknown> = {};
  for (const k of INT_FIELDS) if (k in body) out[k] = toInt(body[k], k);
  if ('discountPct' in body) out.discountPct = toInt(body.discountPct, 'discountPct', 0, 90);
  for (const k of STR_FIELDS) if (k in body) out[k] = String(body[k] ?? '').slice(0, 500);
  for (const k of ARR_FIELDS) {
    if (k in body) {
      if (!Array.isArray(body[k])) throw new ValidationError(`${k} ต้องเป็นรายการ`);
      out[k] = (body[k] as unknown[]).map((x) => String(x).slice(0, 100)).slice(0, 30);
    }
  }
  if ('category' in body) {
    if (!CATEGORIES.includes(String(body.category))) throw new ValidationError('หมวดหมู่ไม่ถูกต้อง');
    out.category = body.category;
  }
  if ('modelGroup' in body) {
    if (!MODEL_GROUPS.includes(String(body.modelGroup))) throw new ValidationError('กลุ่มรุ่นรถไม่ถูกต้อง');
    out.modelGroup = body.modelGroup;
  }
  if ('isBestSeller' in body) out.isBestSeller = !!body.isBestSeller;
  return out as Partial<Product>;
}

export function parseNewProduct(body: unknown): Product {
  if (!isObj(body)) throw new ValidationError('ข้อมูลไม่ถูกต้อง');
  const sku = String(body.sku ?? '').trim();
  if (!SKU_RE.test(sku)) throw new ValidationError('SKU ใช้ได้เฉพาะ A-Z 0-9 - _ ความยาว 2-40 ตัว');
  const patch = parseProductPatch(body);
  if (!patch.name?.trim()) throw new ValidationError('กรุณากรอกชื่อสินค้า');
  if (!patch.category) throw new ValidationError('กรุณาเลือกหมวดหมู่');
  return {
    shortDesc: '', categoryLabel: '', models: [], cost: 0, wholesale: 0, retailPrice: 0,
    salePrice: 0, exportPrice: 0, discountPct: 0, stock: 0, image: '', material: '',
    surface: '', dimension: '', lot: '', prodDate: '', machine: '', qcNote: '', colors: [],
    isBestSeller: false,
    modelGroup: 'lead', // legacy column: kept for old data, not used by the app any more
    ...patch,
    sku,
  } as Product;
}

export function parseNewBill(body: unknown): NewBillInput {
  if (!isObj(body)) throw new ValidationError('ข้อมูลไม่ถูกต้อง');
  const customerName = String(body.customerName ?? '').trim().slice(0, 200);
  if (!customerName) throw new ValidationError('กรุณากรอกชื่อลูกค้า');
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 100)
    throw new ValidationError('ต้องมีสินค้าอย่างน้อย 1 รายการ');
  const items = body.items.map((raw) => {
    if (!isObj(raw)) throw new ValidationError('รายการสินค้าไม่ถูกต้อง');
    return {
      sku: String(raw.sku ?? ''),
      name: String(raw.name ?? '').slice(0, 300),
      qty: toInt(raw.qty, 'qty', 1, 100000),
      unitPrice: toInt(raw.unitPrice, 'unitPrice'),
    };
  });
  const channel = String(body.channel ?? '');
  if (!CHANNELS.includes(channel)) throw new ValidationError('ช่องทางขายไม่ถูกต้อง');
  const status = String(body.status ?? 'paid');
  if (!STATUSES.includes(status)) throw new ValidationError('สถานะบิลไม่ถูกต้อง');
  const id = typeof body.id === 'string' && /^[A-Za-z0-9_-]{3,40}$/.test(body.id) ? body.id : undefined;
  return {
    id,
    customerName,
    phone: String(body.phone ?? '-').slice(0, 60) || '-',
    country: String(body.country ?? '').slice(0, 80),
    channel: channel as CustomerBill['channel'],
    tracking: String(body.tracking ?? '').slice(0, 200),
    status: status as CustomerBill['status'],
    shippingFee: toInt(body.shippingFee ?? 0, 'shippingFee'),
    items,
  };
}
