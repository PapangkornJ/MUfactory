export type CurrencyCode = 'THB' | 'CNY' | 'IDR' | 'USD';
export type LangCode = 'TH' | 'EN' | 'ZH' | 'ID';

export interface Product {
  sku: string;
  name: string;
  shortDesc: string;
  category: 'caliper' | 'disc' | 'cover' | 'drivetrain' | 'suspension';
  categoryLabel: string;
  models: string[];
  modelGroup: 'lead' | 'pcx' | 'mio' | 'wave' | 'nmax';
  cost: number;
  wholesale: number;
  retailPrice: number; // regular/MSRP crossed price
  salePrice: number; // current storefront selling price
  exportPrice: number;
  discountPct: number;
  stock: number;
  image: string;
  material: string;
  surface: string;
  dimension: string;
  lot: string;
  prodDate: string;
  machine: string;
  qcNote: string;
  colors: string[];
  isBestSeller?: boolean;
}

export const MODEL_GROUP_OPTIONS: { key: Product['modelGroup']; label: string }[] = [
  { key: 'lead', label: 'Lead / Giorno+' },
  { key: 'pcx', label: 'PCX' },
  { key: 'mio', label: 'Mio / Fino' },
  { key: 'wave', label: 'Wave' },
  { key: 'nmax', label: 'NMAX' },
];

/** Accepts a group key ("lead") or an older model name from links ("PCX 160", "Giorno+", "Mio"). */
export function modelGroupFromParam(value: string | null | undefined): Product['modelGroup'] | 'all' {
  const v = (value || '').toLowerCase();
  if (!v || v === 'all' || v === 'ทั้งหมด') return 'all';
  if (v.includes('lead') || v.includes('giorno') || v.includes('click')) return 'lead';
  if (v.includes('pcx')) return 'pcx';
  if (v.includes('mio') || v.includes('fino') || v.includes('nouvo')) return 'mio';
  if (v.includes('wave')) return 'wave';
  if (v.includes('nmax') || v.includes('aerox')) return 'nmax';
  return 'all';
}

export interface MotorcycleModel {
  id: string;
  brand: 'Honda' | 'Yamaha';
  segment: string;
  name: string;
  desc: string;
  itemCount: number;
  discSpec: string;
  filterKey: string;
  highlights: string[];
}

export interface BillItem {
  sku: string;
  name: string;
  qty: number;
  unitPrice: number;
}

export interface CustomerBill {
  id: string;
  date: string;
  isoDate: string;
  customerName: string;
  phone: string;
  country: string;
  channel: 'LINE OA' | 'Facebook' | 'Shopee' | 'Lazada' | 'TikTok Shop' | 'หน้าโรงงาน';
  tracking: string;
  status: 'paid' | 'pending' | 'cod';
  shippingFee: number;
  items: BillItem[];
}

export interface ShippingRecord {
  tracking: string;
  orderId: string;
  customer: string;
  courier: string;
  status: string;
  step: number; // 1-4
  updatedAt: string;
  destination: string;
}

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; label: string; rate: number }
> = {
  THB: { symbol: '฿', label: '฿ THB', rate: 1 },
  CNY: { symbol: '¥', label: '¥ CNY', rate: 0.21 },
  IDR: { symbol: 'Rp', label: 'Rp IDR', rate: 465 },
  USD: { symbol: '$', label: '$ USD', rate: 0.029 },
};

export function formatCurrency(amountThb: number, currency: CurrencyCode): string {
  const meta = CURRENCY_META[currency];
  const converted = Math.round(amountThb * meta.rate);
  if (currency === 'IDR') {
    return `${meta.symbol}${converted.toLocaleString('en-US')}`;
  }
  return `${meta.symbol}${converted.toLocaleString('en-US')}`;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    sku: 'MF-HP-5AX',
    name: 'ปั๊ม HP MU-FAC แท้ CNC 5 แกน',
    shortDesc: 'อลูมิเนียมซีรี่ย์ 7 • ชุบแข็งฮาร์ดอโนไดซ์',
    category: 'caliper',
    categoryLabel: 'ปั๊มเบรก CNC',
    models: ['Honda Lead 125', 'Giorno+', 'Wave 125i', 'PCX 160'],
    modelGroup: 'lead',
    cost: 1850,
    wholesale: 2350,
    retailPrice: 3290,
    salePrice: 2890,
    exportPrice: 3290,
    discountPct: 0,
    stock: 38,
    image: '/images/part-brake-caliper.jpg',
    material: 'อลูมิเนียม 7075-T6 กัด CNC 5 แกน',
    surface: 'Hard Anodized ชุบแข็งทนความร้อน',
    dimension: 'ระยะรูยึด 84 mm (4 พอต เรซซิ่ง)',
    lot: 'LOT-2026-12A',
    prodDate: '12 ธ.ค. 2026',
    machine: 'CNC-05 (โรงงาน MU-FAC)',
    qcNote: 'ผ่านเทสแรงดันน้ำมันเบรก 120 Bar + ไดร์สี Hard Anodize',
    colors: ['ดำ-แดง', 'ดำ-ทอง', 'เงิน-แดง', 'ไทเทเนียม'],
    isBestSeller: true,
  },
  {
    sku: 'MF-DISC-220',
    name: 'จานเบรกแต่ง CNC 220 มม. MU-FAC',
    shortDesc: 'ตรงรุ่น Lead 125 / Giorno+ • ขายแยกชิ้น',
    category: 'disc',
    categoryLabel: 'จานเบรก CNC',
    models: ['Honda Lead 125', 'Giorno+', 'Click 160'],
    modelGroup: 'lead',
    cost: 850,
    wholesale: 1090,
    retailPrice: 1490,
    salePrice: 1290,
    exportPrice: 1490,
    discountPct: 0,
    stock: 14,
    image: '/images/part-brake-disc.jpg',
    material: 'จานสแตนเลส SUS420 + ไส้กลางอลูมิเนียม 7075-T6',
    surface: 'Hard Anodized ชุบแข็งทนความร้อนสูง',
    dimension: '220 mm (หนา 3.5 mm)',
    lot: 'LOT-2026-12B',
    prodDate: '10 ธ.ค. 2026',
    machine: 'CNC-02 + Laser Cut-01',
    qcNote: 'เจียรจานเรียบ 0.02mm ผ่าน QC 100%',
    colors: ['แดง-ทอง', 'ดำ-ทอง', 'ดำ-แดง'],
  },
  {
    sku: 'MF-BAT-07',
    name: 'ปั๊มค้างคาว MU-Factory Series 7',
    shortDesc: 'PCX 160 / Wave 125i • แข็งแรงทนทาน',
    category: 'caliper',
    categoryLabel: 'ปั๊มเบรก CNC',
    models: ['Honda PCX 160', 'Wave 125i', 'Wave 110i'],
    modelGroup: 'pcx',
    cost: 1100,
    wholesale: 1490,
    retailPrice: 2490,
    salePrice: 2190,
    exportPrice: 2490,
    discountPct: 0,
    stock: 7,
    image: '/images/part-brake-caliper.jpg',
    material: 'อลูมิเนียม Billet 7075 กัด CNC 5 แกน',
    surface: 'Hard Anodized ยิงเลเซอร์โลโก้ซีรี่ย์ 7',
    dimension: 'ระยะรูยึด 84 mm (2 พอต)',
    lot: 'LOT-2026-11C',
    prodDate: '28 พ.ย. 2026',
    machine: 'CNC-04 (โรงงาน MU-FAC)',
    qcNote: 'ซีลลูกสูบทนความร้อนสูง + ยิงเลเซอร์โลโก้ซีรี่ย์ 7',
    colors: ['ดำ-แดง', 'แดง-เงิน', 'ทอง-ดำ'],
  },
  {
    sku: 'MF-COV-2T',
    name: 'ฝาปิดปั๊มเดิมอลูมิเนียม 2-Tone',
    shortDesc: 'Mio / Fino / Wave • ติดตั้งแทนของเดิมได้เลย',
    category: 'cover',
    categoryLabel: 'ฝาปิด & บูทล้อ',
    models: ['Yamaha Mio / Fino', 'Honda Wave 125i', 'PCX 160'],
    modelGroup: 'mio',
    cost: 240,
    wholesale: 310,
    retailPrice: 490,
    salePrice: 390,
    exportPrice: 550,
    discountPct: 0,
    stock: 64,
    image: '/images/part-reservoir-cap.jpg',
    material: 'อลูมิเนียม 6061-T6 กัดลาย 2-Tone + ไดร์สี',
    surface: 'Anodized 2-Tone เงาสีไม่ซีดจาง',
    dimension: 'ขนาดมาตรฐาน OEM ใส่แทนน็อตเดิม',
    lot: 'LOT-2026-12D',
    prodDate: '14 ธ.ค. 2026',
    machine: 'CNC-01 + Anodize Line',
    qcNote: 'ตรวจความเงาสีไดร์ 2-Tone ไม่ซีดจาง',
    colors: ['ดำ-แดง', 'ดำ-ทอง', 'น้ำเงิน-เงิน'],
  },
  {
    sku: 'MF-VAR-138',
    name: 'ชุดชามข้างปรับองศา CNC 13.8°',
    shortDesc: 'Lead 125 / Giorno+ • อัตราเร่งจัดขึ้น',
    category: 'drivetrain',
    categoryLabel: 'ชุดขับเคลื่อน CVT',
    models: ['Honda Lead 125', 'Giorno+'],
    modelGroup: 'lead',
    cost: 1080,
    wholesale: 1420,
    retailPrice: 2190,
    salePrice: 1850,
    exportPrice: 2190,
    discountPct: 0,
    stock: 22,
    image: '/images/part-variator-kit.jpg',
    material: 'อลูมิเนียมผสมซิลิคอนหล่อแรงดันสูง กัด CNC',
    surface: 'ขัดหน้าชามปรับองศา 13.8° ระบายความร้อนไว',
    dimension: 'ชุดครบพร้อมเม็ดตุ้มทองเหลือง & สปริง',
    lot: 'LOT-2026-12F',
    prodDate: '15 ธ.ค. 2026',
    machine: 'CNC Lathe-04',
    qcNote: 'ชั่งน้ำหนักเม็ดตุ้ม ±0.1g เท่ากันทุกเม็ด',
    colors: ['เงิน-ทอง'],
  },
  {
    sku: 'MF-SHK-365',
    name: 'โช้คหลังแก๊สซับแทงค์ CNC 365 มม.',
    shortDesc: 'PCX 160 / NMAX • ปรับรีบาวด์และพรีโหลด',
    category: 'suspension',
    categoryLabel: 'ช่วงล่าง & โช้ค',
    models: ['Honda PCX 160', 'Yamaha NMAX / Aerox'],
    modelGroup: 'pcx',
    cost: 2750,
    wholesale: 3450,
    retailPrice: 4890,
    salePrice: 4290,
    exportPrice: 4950,
    discountPct: 0,
    stock: 11,
    image: '/images/part-rear-shock.jpg',
    material: 'แกนชุบฮาร์ดโครม + ซับแทงค์ CNC 7075',
    surface: 'Hard Anodized ดำ-ทอง สปริงแดง',
    dimension: 'ความยาว 365 mm (ปรับได้ ±5 mm)',
    lot: 'LOT-2026-12G',
    prodDate: '11 ธ.ค. 2026',
    machine: 'Suspension Assembly Line',
    qcNote: 'ทดสอบอัดแก๊สไนโตรเจน 100% ก่อนแพ็กกล่อง',
    colors: ['แดง-ดำ-ทอง', 'ดำ-ทอง'],
  },
  {
    sku: 'MF-SPC-MIO',
    name: 'ชุดบูทไมล์ + บูทล้อไดร์สี Mio/Fino',
    shortDesc: 'Yamaha Mio / Fino • กลึง CNC เต็มชิ้น',
    category: 'cover',
    categoryLabel: 'ฝาปิด & บูทล้อ',
    models: ['Yamaha Mio / Fino', 'Nouvo'],
    modelGroup: 'mio',
    cost: 210,
    wholesale: 310,
    retailPrice: 550,
    salePrice: 450,
    exportPrice: 550,
    discountPct: 0,
    stock: 28,
    image: '/images/part-reservoir-cap.jpg',
    material: 'อลูมิเนียม 6061-T6 กลึง CNC',
    surface: 'Anodized ไดร์สีทอง-ดำ',
    dimension: 'ขนาดแกนล้อ ±0.05 mm ตรงสเปก OEM',
    lot: 'LOT-2026-12E',
    prodDate: '09 ธ.ค. 2026',
    machine: 'CNC Lathe-02',
    qcNote: 'วัดขนาดรูแกนล้อ ±0.05mm ตรงสเปคโรงงาน',
    colors: ['ทอง-ดำ', 'แดง-ดำ'],
  },
  {
    sku: 'MF-JOG-2T',
    name: 'ปั๊ม JOG MU-FAC ไดร์สี CNC',
    shortDesc: 'Yamaha JOG / Giorno+ / Scoopy • ขนาดกะทัดรัด',
    category: 'caliper',
    categoryLabel: 'ปั๊มเบรก CNC',
    models: ['Giorno+', 'Yamaha Mio / Fino'],
    modelGroup: 'lead',
    cost: 950,
    wholesale: 1290,
    retailPrice: 1890,
    salePrice: 1650,
    exportPrice: 1890,
    discountPct: 0,
    stock: 5,
    image: '/images/part-brake-caliper.jpg',
    material: 'อลูมิเนียม 6061-T6 CNC 5 แกน',
    surface: 'Hard Anodized ไดร์สีทนความร้อน',
    dimension: 'ระยะรูยึดมาตรฐานปั๊ม JOG 2 พอต',
    lot: 'LOT-2026-11F',
    prodDate: '25 พ.ย. 2026',
    machine: 'CNC-05 (โรงงาน MU-FAC)',
    qcNote: 'กำลังเตรียมเปิดล็อตผลิตใหม่เพิ่มอีก 40 ตัว',
    colors: ['ดำ-แดง', 'แดง-ทอง'],
  },
];

export const MOTORCYCLE_MODELS: MotorcycleModel[] = [
  {
    id: 'lead-125',
    brand: 'Honda',
    segment: 'HONDA • AUTOMATIC',
    name: 'Honda Lead 125 (2V / 4V)',
    desc: 'รองรับจานเบรก 220 มม., ปั๊มแมลงสาบ/HP และขาจับตรงรุ่นโช้คเดิม',
    itemCount: 24,
    discSpec: 'จาน 220 mm',
    filterKey: 'Lead 125',
    highlights: ['ปั๊ม HP CNC 5 แกน', 'จานเบรก 220 มม.', 'ชุดชามข้าง 13.8°'],
  },
  {
    id: 'giorno-125',
    brand: 'Honda',
    segment: 'HONDA • AUTOMATIC',
    name: 'Honda Giorno+ 125',
    desc: 'รองรับทั้งรุ่น Standard และ ABS พร้อมขาจับ CNC และชุดชามปรับองศา 13.8°',
    itemCount: 22,
    discSpec: 'จาน 220 mm',
    filterKey: 'Giorno+',
    highlights: ['ปั๊ม HP / JOG CNC', 'จานเบรก 220 มม.', 'ชุดชามข้าง 13.8°'],
  },
  {
    id: 'pcx-160',
    brand: 'Honda',
    segment: 'HONDA • PREMIUM SCOOTER',
    name: 'Honda PCX 160 (ABS / CBS)',
    desc: 'ครบชุดปั๊มค้างคาว Series 7 โช้คหลังซับแทงค์ 365 มม. และฝาปิดปั๊ม 2-Tone',
    itemCount: 18,
    discSpec: 'จาน 220 / 267 mm',
    filterKey: 'PCX 160',
    highlights: ['ปั๊มค้างคาว Series 7', 'โช้คหลังซับแทงค์ 365 มม.', 'ฝาปิดปั๊ม 2-Tone'],
  },
  {
    id: 'wave-125i',
    brand: 'Honda',
    segment: 'HONDA • UNDERBONE',
    name: 'Honda Wave 125i / 110i',
    desc: 'ปั๊มปักข้าง / ปั๊ม HP ขาจับโช้คเดิมและโช้คแต่ง ฝาปิดปั๊ม 2-Tone และบูทล้อ',
    itemCount: 15,
    discSpec: 'จาน 220 mm',
    filterKey: 'Wave 125i',
    highlights: ['ปั๊ม HP CNC 5 แกน', 'ปั๊มค้างคาว Series 7', 'ฝาปิดปั๊ม 2-Tone'],
  },
  {
    id: 'mio-fino',
    brand: 'Yamaha',
    segment: 'YAMAHA • CLASSIC AT',
    name: 'Yamaha Mio / Fino',
    desc: 'ฝาปิดปั๊มเดิม 2-Tone ไดร์สี ชุดบูทไมล์ + บูทล้อ CNC และขาจับปั๊ม 4 รู',
    itemCount: 16,
    discSpec: 'จาน 200 / 220 mm',
    filterKey: 'Mio / Fino',
    highlights: ['ฝาปิดปั๊ม 2-Tone', 'ชุดบูทไมล์ + บูทล้อ', 'ปั๊ม JOG CNC'],
  },
  {
    id: 'nmax-aerox',
    brand: 'Yamaha',
    segment: 'YAMAHA • SPORT AT',
    name: 'Yamaha NMAX / Aerox 155',
    desc: 'ปั๊มเบรก CNC 5 แกน ขาจับหน้า-หลังตรงรุ่น และโช้คหลังแก๊สซับแทงค์',
    itemCount: 12,
    discSpec: 'จาน 230 mm',
    filterKey: 'NMAX',
    highlights: ['โช้คหลังซับแทงค์ 365 มม.', 'ปั๊ม HP CNC 5 แกน', 'ฝาปิดปั๊ม 2-Tone'],
  },
];

export const INITIAL_BILLS: CustomerBill[] = [
  {
    id: 'INV-202612-0048',
    date: '18 ธ.ค. 2026',
    isoDate: '2026-12-18',
    customerName: 'ร้านช่างเอก เรซซิ่งช็อป',
    phone: '089-456-7890',
    country: 'ประเทศไทย',
    channel: 'LINE OA',
    tracking: 'TH0128945512',
    status: 'paid',
    shippingFee: 60,
    items: [
      { sku: 'MF-DISC-220', name: 'จานเบรกแต่ง CNC 220 มม.', qty: 1, unitPrice: 1290 },
      { sku: 'MF-HP-5AX', name: 'ปั๊ม HP MU-FAC แท้ CNC 5 แกน', qty: 3, unitPrice: 2890 },
    ],
  },
  {
    id: 'INV-202612-0047',
    date: '17 ธ.ค. 2026',
    isoDate: '2026-12-17',
    customerName: 'Manila Moto Parts PH',
    phone: '+63 917-882-3410',
    country: 'ฟิลิปปินส์',
    channel: 'LINE OA',
    tracking: 'DHL-EXP-8892014',
    status: 'paid',
    shippingFee: 450,
    items: [
      { sku: 'MF-HP-5AX', name: 'ปั๊ม HP MU-FAC แท้ CNC 5 แกน', qty: 10, unitPrice: 2450 },
      { sku: 'MF-DISC-220', name: 'จานเบรกแต่ง CNC 220 มม.', qty: 5, unitPrice: 1240 },
    ],
  },
  {
    id: 'INV-202612-0046',
    date: '16 ธ.ค. 2026',
    isoDate: '2026-12-16',
    customerName: 'อู่ช่างบอย กทม.',
    phone: '081-234-9901',
    country: 'ประเทศไทย',
    channel: 'Facebook',
    tracking: 'รอแจ้งสลิปโอนเงิน',
    status: 'pending',
    shippingFee: 80,
    items: [
      { sku: 'MF-BAT-07', name: 'ปั๊มค้างคาว MU-Factory Series 7', qty: 2, unitPrice: 2190 },
      { sku: 'MF-COV-2T', name: 'ฝาปิดปั๊มเดิมอลูมิเนียม 2-Tone', qty: 2, unitPrice: 390 },
    ],
  },
  {
    id: 'INV-202612-0045',
    date: '15 ธ.ค. 2026',
    isoDate: '2026-12-15',
    customerName: 'K-Speed Motorsport',
    phone: '092-774-1122',
    country: 'ประเทศไทย',
    channel: 'หน้าโรงงาน',
    tracking: 'รับสินค้าหน้าโรงงาน',
    status: 'paid',
    shippingFee: 0,
    items: [
      { sku: 'MF-DISC-220', name: 'จานเบรกแต่ง CNC 220 มม.', qty: 4, unitPrice: 1090 },
      { sku: 'MF-VAR-138', name: 'ชุดชามข้างปรับองศา CNC 13.8°', qty: 4, unitPrice: 1712 },
    ],
  },
  {
    id: 'INV-202612-0044',
    date: '14 ธ.ค. 2026',
    isoDate: '2026-12-14',
    customerName: 'คุณธนากร สุขสวัสดิ์',
    phone: '086-991-4520',
    country: 'ประเทศไทย',
    channel: 'Shopee',
    tracking: 'SPXTH049218471',
    status: 'paid',
    shippingFee: 60,
    items: [
      { sku: 'MF-HP-5AX', name: 'ปั๊ม HP MU-FAC แท้ CNC 5 แกน', qty: 1, unitPrice: 2890 },
      { sku: 'MF-COV-2T', name: 'ฝาปิดปั๊มเดิมอลูมิเนียม 2-Tone', qty: 1, unitPrice: 390 },
    ],
  },
  {
    id: 'INV-202612-0043',
    date: '12 ธ.ค. 2026',
    isoDate: '2026-12-12',
    customerName: 'ร้านอะไหล่ป๋าเหน่ง เชียงใหม่',
    phone: '084-112-6678',
    country: 'ประเทศไทย',
    channel: 'TikTok Shop',
    tracking: 'รอยืนยันยอดปลายทาง',
    status: 'cod',
    shippingFee: 100,
    items: [
      { sku: 'MF-SHK-365', name: 'โช้คหลังแก๊สซับแทงค์ CNC 365 มม.', qty: 1, unitPrice: 4290 },
      { sku: 'MF-SPC-MIO', name: 'ชุดบูทไมล์ + บูทล้อไดร์สี Mio/Fino', qty: 5, unitPrice: 450 },
    ],
  },
];

export const ANALYTICS_PERIOD_DATA = {
  monthly: {
    title: 'กราฟรายได้ต่อเดือน (ปี 2569)',
    subtitle: 'เปรียบเทียบยอดขายรวมรายเดือน (บาท) — ชี้หรือกดแท่งกราฟเพื่อดูรายละเอียด',
    kpi: {
      revenue: '฿2,486,500',
      revenueGrowth: '+14.8%',
      revenueSub: 'เทียบกับช่วงปีก่อนหน้า (฿2,165,900)',
      units: '1,284 ชิ้น',
      unitsGrowth: '+9.4%',
      unitsSub: 'เฉลี่ย 107 ชิ้น / เดือน',
      topSku: 'ปั๊ม HP CNC 5 แกน',
      topSub: 'ขายแล้ว 436 ชิ้น (34.0% ของยอดขาย)',
      orders: '342 บิล',
      ordersAvg: '฿7,270 / บิล',
      ordersSub: 'รวมขายส่งในประเทศ & ต่างประเทศ',
    },
    series: [
      { label: 'ม.ค.', fullLabel: 'ม.ค. 2569', revenue: 168000, qty: 86 },
      { label: 'ก.พ.', fullLabel: 'ก.พ. 2569', revenue: 182500, qty: 94 },
      { label: 'มี.ค.', fullLabel: 'มี.ค. 2569', revenue: 195000, qty: 102 },
      { label: 'เม.ย.', fullLabel: 'เม.ย. 2569', revenue: 174200, qty: 89 },
      { label: 'พ.ค.', fullLabel: 'พ.ค. 2569', revenue: 210400, qty: 110 },
      { label: 'มิ.ย.', fullLabel: 'มิ.ย. 2569', revenue: 198600, qty: 101 },
      { label: 'ก.ค.', fullLabel: 'ก.ค. 2569', revenue: 204800, qty: 105 },
      { label: 'ส.ค.', fullLabel: 'ส.ค. 2569', revenue: 218900, qty: 114 },
      { label: 'ก.ย.', fullLabel: 'ก.ย. 2569', revenue: 192300, qty: 98 },
      { label: 'ต.ค.', fullLabel: 'ต.ค. 2569', revenue: 226400, qty: 118 },
      { label: 'พ.ย.', fullLabel: 'พ.ย. 2569', revenue: 230000, qty: 119 },
      { label: 'ธ.ค.', fullLabel: 'ธ.ค. 2569 (ยอดสูงสุด)', revenue: 285400, qty: 148 },
    ],
    totalQty: 1284,
    products: [
      {
        sku: 'MF-HP-5AX',
        name: 'ปั๊ม HP MU-FAC CNC 5 แกน',
        model: 'Lead 125 / Giorno+ / Wave',
        image: '/images/part-brake-caliper.jpg',
        qty: 436,
        unitPrice: 2450,
        revenue: 1068200,
        stock: 38,
        color: '#DC2626',
        tier: 'ขายดี',
      },
      {
        sku: 'MF-DISC-220',
        name: 'จานเบรกแต่ง CNC 220 มม.',
        model: 'PCX 160 / Giorno+',
        image: '/images/part-brake-disc.jpg',
        qty: 308,
        unitPrice: 1290,
        revenue: 397320,
        stock: 14,
        color: '#FACC15',
        tier: 'ขายดี',
      },
      {
        sku: 'MF-COV-2T',
        name: 'ฝาปิดปั๊มเดิม 2-Tone CNC',
        model: 'Lead 125 / Giorno+ / PCX 160',
        image: '/images/part-reservoir-cap.jpg',
        qty: 231,
        unitPrice: 390,
        revenue: 90090,
        stock: 64,
        color: '#3B82F6',
        tier: 'ปานกลาง',
      },
      {
        sku: 'MF-BAT-07',
        name: 'ปั๊มค้างคาว Series 7',
        model: 'PCX 160 / Wave 125i',
        image: '/images/part-brake-caliper.jpg',
        qty: 154,
        unitPrice: 2190,
        revenue: 337260,
        stock: 7,
        color: '#22C55E',
        tier: 'ปานกลาง',
      },
      {
        sku: 'MF-SPC-MIO',
        name: 'ชุดบูทไมล์ + บูทล้อ CNC',
        model: 'Yamaha Mio / Fino',
        image: '/images/part-reservoir-cap.jpg',
        qty: 103,
        unitPrice: 450,
        revenue: 46350,
        stock: 28,
        color: '#F59E0B',
        tier: 'ปกติ',
      },
      {
        sku: 'MF-JOG-2T',
        name: 'ปั๊ม JOG 2POT Racing',
        model: 'JOG / Giorno+ / Scoopy',
        image: '/images/part-brake-caliper.jpg',
        qty: 52,
        unitPrice: 1650,
        revenue: 85800,
        stock: 5,
        color: '#A855F7',
        tier: 'สต็อกต่ำ',
      },
    ],
  },
  yearly: {
    title: 'กราฟรายได้รายปี (พ.ศ. 2565–2569)',
    subtitle: 'เปรียบเทียบการเติบโตของยอดขายย้อนหลัง 5 ปี (บาท)',
    kpi: {
      revenue: '฿9,842,000',
      revenueGrowth: '+22.4%',
      revenueSub: 'เติบโตต่อเนื่องเฉลี่ย +18.2% / ปี',
      units: '5,190 ชิ้น',
      unitsGrowth: '+19.1%',
      unitsSub: 'เฉลี่ย 1,038 ชิ้น / ปี',
      topSku: 'ปั๊ม HP CNC 5 แกน',
      topSub: 'ขายแล้ว 1,780 ชิ้น (34.3% ของทั้งหมด)',
      orders: '1,418 บิล',
      ordersAvg: '฿6,941 / บิล',
      ordersSub: 'ลูกค้าอู่แต่งและส่งออก 8 ประเทศ',
    },
    series: [
      { label: '2565', fullLabel: 'ปี 2565', revenue: 1320000, qty: 710 },
      { label: '2566', fullLabel: 'ปี 2566', revenue: 1680000, qty: 890 },
      { label: '2567', fullLabel: 'ปี 2567', revenue: 2189600, qty: 1126 },
      { label: '2568', fullLabel: 'ปี 2568', revenue: 2165900, qty: 1180 },
      { label: '2569', fullLabel: 'ปี 2569 (สูงสุด)', revenue: 2486500, qty: 1284 },
    ],
    totalQty: 5190,
    products: [
      {
        sku: 'MF-HP-5AX',
        name: 'ปั๊ม HP MU-FAC CNC 5 แกน',
        model: 'Lead 125 / Giorno+ / Wave',
        image: '/images/part-brake-caliper.jpg',
        qty: 1780,
        unitPrice: 2450,
        revenue: 4361000,
        stock: 38,
        color: '#DC2626',
        tier: 'ขายดี',
      },
      {
        sku: 'MF-DISC-220',
        name: 'จานเบรกแต่ง CNC 220 มม.',
        model: 'PCX 160 / Giorno+',
        image: '/images/part-brake-disc.jpg',
        qty: 1295,
        unitPrice: 1290,
        revenue: 1670550,
        stock: 14,
        color: '#FACC15',
        tier: 'ขายดี',
      },
      {
        sku: 'MF-COV-2T',
        name: 'ฝาปิดปั๊มเดิม 2-Tone CNC',
        model: 'Lead 125 / Giorno+ / PCX 160',
        image: '/images/part-reservoir-cap.jpg',
        qty: 860,
        unitPrice: 390,
        revenue: 335400,
        stock: 64,
        color: '#3B82F6',
        tier: 'ปานกลาง',
      },
      {
        sku: 'MF-BAT-07',
        name: 'ปั๊มค้างคาว Series 7',
        model: 'PCX 160 / Wave 125i',
        image: '/images/part-brake-caliper.jpg',
        qty: 640,
        unitPrice: 2190,
        revenue: 1401600,
        stock: 7,
        color: '#22C55E',
        tier: 'ปานกลาง',
      },
      {
        sku: 'MF-SPC-MIO',
        name: 'ชุดบูทไมล์ + บูทล้อ CNC',
        model: 'Yamaha Mio / Fino',
        image: '/images/part-reservoir-cap.jpg',
        qty: 412,
        unitPrice: 450,
        revenue: 185400,
        stock: 28,
        color: '#F59E0B',
        tier: 'ปกติ',
      },
      {
        sku: 'MF-JOG-2T',
        name: 'ปั๊ม JOG 2POT Racing',
        model: 'JOG / Giorno+ / Scoopy',
        image: '/images/part-brake-caliper.jpg',
        qty: 203,
        unitPrice: 1650,
        revenue: 334950,
        stock: 5,
        color: '#A855F7',
        tier: 'สต็อกต่ำ',
      },
    ],
  },
};

export const SHIPPING_RECORDS: ShippingRecord[] = [
  {
    tracking: 'TH0128945512',
    orderId: 'INV-202612-0048',
    customer: 'ร้านช่างเอก เรซซิ่งช็อป',
    courier: 'Flash Express',
    status: 'กำลังนำจ่ายพัสดุในพื้นที่ปลายทาง',
    step: 3,
    updatedAt: '19 ธ.ค. 2026 • 10:25 น.',
    destination: 'นนทบุรี 11000',
  },
  {
    tracking: 'DHL-EXP-8892014',
    orderId: 'INV-202612-0047',
    customer: 'Manila Moto Parts PH',
    courier: 'DHL Express International',
    status: 'ผ่านพิธีการศุลกากร กรุงมะนิลา แล้ว',
    step: 3,
    updatedAt: '18 ธ.ค. 2026 • 18:10 น.',
    destination: 'Manila, Philippines',
  },
  {
    tracking: 'SPXTH049218471',
    orderId: 'INV-202612-0044',
    customer: 'คุณธนากร สุขสวัสดิ์',
    courier: 'SPX Express',
    status: 'จัดส่งสำเร็จ (ผู้รับเซ็นรับเอง)',
    step: 4,
    updatedAt: '16 ธ.ค. 2026 • 14:42 น.',
    destination: 'กรุงเทพมหานคร 10150',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'จานเบรกแต่ง CNC 220 มม. ใส่กับ Honda Lead 125 และ Giorno+ ต้องแปลงขาไหม?',
    a: 'ใส่ตรงรุ่นได้เลยครับ หากใช้ปั๊มเบรกเดิมติดรถให้เลือกขาจับเดิม หรือหากอัปเกรดเป็นปั๊ม HP / ปั๊มปักข้าง MU-FAC แนะนำใช้คู่กับขาจับ CNC ตรงรุ่นของเราเพื่อระยะผ้าเบรกที่แม่นยำ 100%',
  },
  {
    q: 'สีชุบแข็ง Hard Anodized ซีดหรือลอกเมื่อโดนความร้อนจากการเบรกหรือไม่?',
    a: 'ไม่ซีดง่ายครับ ชิ้นงานอลูมิเนียมซีรี่ย์ 7 ของ MU-FAC ผ่านกระบวนการชุบแข็ง Hard Anodized ทนต่ออุณหภูมิและคราบน้ำยาทำความสะอาดได้ดี และมีการรับประกันคุณภาพจากโรงงาน 1 ปีเต็ม',
  },
  {
    q: 'มีอะไหล่ซ่อมบำรุง เช่น ซีลลูกสูบ น็อตไทเทเนียม หรือบูทแยกขายไหม?',
    a: 'มีครบทุกชิ้นครับ เนื่องจาก MU-FAC เป็นผู้ผลิตเองโดย บจก. เสรีกรุ๊ป จำกัด ตั้งแต่ปี พ.ศ. 2525 สามารถทักแชท LINE OA (@mufactory35) เพื่อสั่งอะไหล่แยกชิ้นได้ตลอด',
  },
  {
    q: 'ต้องการสั่งซื้อราคาส่งสำหรับอู่ซ่อมหรือตัวแทนต่างประเทศต้องทำอย่างไร?',
    a: 'ติดต่อทีมขายส่งผ่าน LINE OA: @mufactory35 หรือหน้า Contact Us เรามีตารางราคาขายส่งในประเทศและราคาส่งออก (FOB/DHL Express) พร้อมออกใบเสร็จ/ใบกำกับภาษีครบถ้วน',
  },
];

export const I18N: Record<
  LangCode,
  {
    navHome: string;
    navProducts: string;
    navModels: string;
    navWarranty: string;
    searchPlaceholder: string;
    heroTag: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    adminPortal: string;
  }
> = {
  TH: {
    navHome: 'หน้าแรก',
    navProducts: 'สินค้า',
    navModels: 'รุ่นรถ',
    navWarranty: 'รับประกันสินค้า',
    searchPlaceholder: 'ค้นหาอะไหล่',
    heroTag: 'MU-FACTORY • MADE IN THAILAND SINCE 1982',
    heroTitle: 'อะไหล่แต่ง CNC 5 แกน อลูมิเนียมซีรี่ย์ 7 มาตรฐานโรงงานไทย',
    heroSubtitle:
      'ปั๊มเบรก HP, ปั๊มแมลงสาบ, ปั๊มค้างคาว, จานเบรก CNC และขาจับตรงรุ่น Lead / Giorno+ / PCX / Wave ชุบแข็งฮาร์ดอโนไดซ์แท้จากโรงงาน MU-FAC',
    heroCtaPrimary: 'เลือกซื้ออะไหล่ MU-FAC',
    heroCtaSecondary: 'ค้นหาตามรุ่นรถ',
    adminPortal: 'ระบบหลังบ้าน (Admin)',
  },
  EN: {
    navHome: 'Home',
    navProducts: 'Products',
    navModels: 'Models',
    navWarranty: 'Warranty',
    searchPlaceholder: 'Search parts',
    heroTag: 'MU-FACTORY • MADE IN THAILAND SINCE 1982',
    heroTitle: '5-Axis CNC 7075 Billet Motorcycle Parts Made in Thailand',
    heroSubtitle:
      'HP brake calipers, Series 7 bat calipers, 220mm floating CNC rotors, and direct-fit brackets for Lead 125, Giorno+, PCX 160, and Wave 125i.',
    heroCtaPrimary: 'Shop MU-FAC Parts',
    heroCtaSecondary: 'Browse by Model',
    adminPortal: 'Admin Portal',
  },
  ZH: {
    navHome: '首页',
    navProducts: '产品目录',
    navModels: '适用车型',
    navWarranty: '质保服务',
    searchPlaceholder: '搜索配件',
    heroTag: 'MU-FACTORY • 泰国原厂制造 始于 1982',
    heroTitle: '五轴 CNC 7075 航空铝 泰国工厂标准摩托车改装件',
    heroSubtitle:
      'HP 刹车卡钳、蝙蝠 Series 7 卡钳、220mm CNC 浮动刹车盘及 Lead / Giorno+ / PCX / Wave 专车专用支架，硬质阳极氧化工艺。',
    heroCtaPrimary: '选购 MU-FAC 配件',
    heroCtaSecondary: '按车型筛选',
    adminPortal: '后台管理 (Admin)',
  },
  ID: {
    navHome: 'Beranda',
    navProducts: 'Produk',
    navModels: 'Model Motor',
    navWarranty: 'Garansi',
    searchPlaceholder: 'Cari sparepart',
    heroTag: 'MU-FACTORY • BUATAN THAILAND SEJAK 1982',
    heroTitle: 'Part Motor CNC 5-Axis Aluminium Seri 7 Standar Pabrik Thailand',
    heroSubtitle:
      'Kaliper rem HP, kaliper kelelawar Series 7, piringan cakram CNC 220mm, dan breket PNP untuk Lead 125, Giorno+, PCX 160, dan Wave 125i.',
    heroCtaPrimary: 'Belanja Part MU-FAC',
    heroCtaSecondary: 'Cari Berdasarkan Motor',
    adminPortal: 'Admin Portal',
  },
};
