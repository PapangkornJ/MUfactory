'use client';

import React, { useState } from 'react';
import {
  QrCode,
  Plus,
  Trash2,
  Receipt,
  Copy,
  Printer,
} from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { useStore } from '@/lib/store-context';
import { BillItem, CustomerBill } from '@/lib/mufac-data';

function formatBaht(n: number) {
  return `฿${Math.round(n).toLocaleString('en-US')}`;
}

export default function AdminBillingPage() {
  const { products, bills, createBill, showToast } = useStore();

  const [customerName, setCustomerName] = useState('ร้านช่างเอก เรซซิ่งช็อป');
  const [phone, setPhone] = useState('089-456-7890');
  const [channel, setChannel] = useState<CustomerBill['channel']>('LINE OA');
  const [country, setCountry] = useState('ประเทศไทย (Thailand)');
  const [scanSku, setScanSku] = useState('');
  const [selectedSku, setSelectedSku] = useState(products[0]?.sku || 'MF-HP-5AX');
  const [unitPriceInput, setUnitPriceInput] = useState(String(products[0]?.salePrice || 2890));
  const [qtyInput, setQtyInput] = useState('1');
  const [shippingFee, setShippingFee] = useState('60');

  const [items, setItems] = useState<BillItem[]>([
    { sku: 'MF-DISC-220', name: 'จานเบรกแต่ง CNC 220 มม. MU-FAC', qty: 1, unitPrice: 1290 },
    { sku: 'MF-HP-5AX', name: 'ปั๊ม HP MU-FAC แท้ CNC 5 แกน', qty: 2, unitPrice: 2890 },
  ]);

  // Preview only: the server re-numbers if this id is already taken.
  const invoiceNo = (() => {
    const ym = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit' })
      .format(new Date())
      .replace('-', '');
    const prefix = `INV-${ym}-`;
    const last = bills.reduce((max, b) => (b.id.startsWith(prefix) ? Math.max(max, Number(b.id.slice(prefix.length)) || 0) : max), 0);
    return `${prefix}${String(last + 1).padStart(4, '0')}`;
  })();
  const subtotal = items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
  const shipNum = Number(shippingFee) || 0;
  const grandTotal = subtotal + shipNum;

  const handleSelectProduct = (sku: string) => {
    setSelectedSku(sku);
    const p = products.find((x) => x.sku === sku);
    if (p) setUnitPriceInput(String(p.salePrice));
  };

  const handleScanAdd = () => {
    const code = scanSku.trim().toUpperCase();
    const p = products.find((x) => x.sku.toUpperCase() === code);
    if (!p) {
      showToast(`ไม่พบรหัส SKU "${code}" ในระบบสต็อก`);
      return;
    }
    setItems((prev) => [...prev, { sku: p.sku, name: p.name, qty: 1, unitPrice: p.salePrice }]);
    setScanSku('');
    showToast(`สแกนเพิ่ม ${p.sku} ลงบิลแล้ว`);
  };

  const handleAddItem = () => {
    const p = products.find((x) => x.sku === selectedSku);
    if (!p) return;
    const qty = Math.max(1, Number(qtyInput) || 1);
    const price = Math.max(0, Number(unitPriceInput) || p.salePrice);
    setItems((prev) => [...prev, { sku: p.sku, name: p.name, qty, unitPrice: price }]);
  };

  const handleSaveBill = async () => {
    if (!customerName.trim() || items.length === 0) {
      showToast('กรุณากรอกชื่อลูกค้าและเพิ่มสินค้าอย่างน้อย 1 รายการ');
      return;
    }
    await createBill({
      id: invoiceNo,
      customerName: customerName.trim(),
      phone: phone.trim() || '-',
      country: country.split(' ')[0],
      channel,
      tracking: channel === 'หน้าโรงงาน' ? 'รับสินค้าหน้าโรงงาน' : 'รอแจ้งสลิป / แพ็กสินค้า',
      status: 'paid',
      shippingFee: shipNum,
      items,
    });
  };

  const handleCopySummary = () => {
    const lines = [
      `ใบส่งของ / บิลเงินสด MU-FAC`,
      `เลขที่: ${invoiceNo}`,
      `ลูกค้า: ${customerName} (${phone})`,
      `ช่องทาง: ${channel} · ประเทศ: ${country}`,
      ...items.map((i) => `• ${i.name} (${i.sku}) x${i.qty} = ${formatBaht(i.qty * i.unitPrice)}`),
      `ยอดรวมสินค้า: ${formatBaht(subtotal)}`,
      `ค่าจัดส่ง: ${formatBaht(shipNum)}`,
      `ยอดสุทธิ: ${formatBaht(grandTotal)}`,
    ].join('\n');
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines).catch(() => {});
    }
    showToast('คัดลอกสรุปยอดบิลสำหรับส่งทาง Facebook / LINE แล้ว');
  };

  return (
    <AdminShell sectionLabel="BILLING & INVOICE">
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="no-print">
          <p className="font-display text-xs font-semibold tracking-wider text-accent">
            ออกบิลขายปลีก / ขายส่ง • ตัดสต็อกอัตโนมัติ
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
            ออกแบบและออกบิล / ใบเสร็จรับเงิน MU-FAC
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Builder Form */}
          <div className="lg:col-span-5 space-y-5 no-print">
            <section className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant space-y-4">
              <h2 className="font-display font-bold text-base text-dark-on-surface">
                1. ข้อมูลลูกค้า / ร้านค้า
              </h2>
              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">
                    ชื่อลูกค้า / ชื่ออู่ซ่อม
                  </label>
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1">
                      เบอร์โทรศัพท์
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1">
                      ช่องทางสั่งซื้อ
                    </label>
                    <select
                      value={channel}
                      onChange={(e) => setChannel(e.target.value as CustomerBill['channel'])}
                      className="w-full h-10 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant"
                    >
                      <option value="LINE OA">LINE OA: @mufactory35</option>
                      <option value="Facebook">Facebook: Mufactory35</option>
                      <option value="หน้าโรงงาน">สั่งซื้อหน้าโรงงาน</option>
                      <option value="Shopee">Shopee</option>
                      <option value="Lazada">Lazada</option>
                      <option value="TikTok Shop">TikTok Shop</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">
                    ประเทศ (Country)
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full h-10 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant"
                  >
                    <option>ประเทศไทย (Thailand)</option>
                    <option>มาเลเซีย (Malaysia)</option>
                    <option>อินโดนีเซีย (Indonesia)</option>
                    <option>เวียดนาม (Vietnam)</option>
                    <option>ฟิลิปปินส์ (Philippines)</option>
                    <option>กัมพูชา (Cambodia)</option>
                    <option>ลาว (Laos)</option>
                    <option>เมียนมา (Myanmar)</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant space-y-4">
              <h2 className="font-display font-bold text-base text-dark-on-surface">
                2. เพิ่มรายการอะไหล่ลงบิล
              </h2>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <QrCode className="w-4 h-4 text-dark-on-surface-variant absolute left-3 top-3" />
                  <input
                    value={scanSku}
                    onChange={(e) => setScanSku(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleScanAdd()}
                    placeholder="สแกน SKU (เช่น MF-HP-5AX)"
                    className="w-full h-10 pl-9 pr-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm font-mono"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleScanAdd}
                  className="px-4 h-10 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold hover:border-accent whitespace-nowrap"
                >
                  สแกนเพิ่ม
                </button>
              </div>

              <div className="space-y-3 text-sm pt-2 border-t border-dark-outline-variant">
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">
                    เลือกสินค้าจากรายการ
                  </label>
                  <select
                    value={selectedSku}
                    onChange={(e) => handleSelectProduct(e.target.value)}
                    className="w-full h-10 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant"
                  >
                    {products.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        {p.name} ({p.sku})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1">
                      ราคา/หน่วย (฿)
                    </label>
                    <input
                      type="number"
                      value={unitPriceInput}
                      onChange={(e) => setUnitPriceInput(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1">จำนวน</label>
                    <input
                      type="number"
                      min={1}
                      value={qtyInput}
                      onChange={(e) => setQtyInput(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1">
                      ค่าจัดส่ง (฿)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={shippingFee}
                      onChange={(e) => setShippingFee(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddItem}
                  className="w-full h-10 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold flex items-center justify-center gap-1.5 hover:border-accent"
                >
                  <Plus className="w-4 h-4" />
                  เพิ่มรายการ
                </button>
              </div>
            </section>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleSaveBill}
                className="w-full h-11 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-700"
              >
                <Receipt className="w-4 h-4" />
                บันทึกบิลและตัดสต็อก
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="h-10 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-xs font-display font-semibold flex items-center justify-center gap-1.5 hover:border-success"
                >
                  <Copy className="w-3.5 h-3.5" />
                  คัดลอกส่งแชท FB / LINE
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="h-10 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-xs font-display font-semibold flex items-center justify-center gap-1.5 hover:border-accent"
                >
                  <Printer className="w-3.5 h-3.5" />
                  พิมพ์ใบเสร็จ
                </button>
              </div>
            </div>
          </div>

          {/* Receipt Preview */}
          <div className="lg:col-span-7 bg-white text-neutral-900 rounded-xl border border-neutral-300 shadow-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-neutral-200">
              <div>
                <div className="font-display text-2xl font-bold tracking-tight text-neutral-900">
                  MU<span className="text-red-600">-</span>FAC (Mu-Factory)
                </div>
                <p className="text-xs text-neutral-600 mt-1">
                  ผลิตและจัดจำหน่ายโดย บจก. เสรีกรุ๊ป จำกัด
                </p>
                <p className="text-xs text-neutral-500">
                  Facebook: Mufactory35 · LINE OA: @mufactory35
                </p>
              </div>

              <div className="sm:text-right">
                <div className="text-sm font-display font-bold text-red-600">
                  ใบส่งของ / บิลเงินสด
                </div>
                <div className="font-mono text-base font-bold text-neutral-900 mt-1 tabular-nums">
                  {invoiceNo}
                </div>
                <div className="text-xs text-neutral-500">วันที่: 19/12/2026</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-neutral-200 text-xs">
              <div>
                <div className="text-neutral-500 font-semibold">ลูกค้า / ผู้รับสินค้า</div>
                <div className="font-bold text-sm text-neutral-900 mt-1">{customerName || '-'}</div>
                <div className="text-neutral-600 mt-0.5 tabular-nums">โทร: {phone || '-'}</div>
              </div>
              <div className="sm:text-right">
                <div className="text-neutral-500 font-semibold">ประเทศ & ช่องทางสั่งซื้อ</div>
                <div className="font-semibold text-neutral-900 mt-1">ประเทศ: {country}</div>
                <div className="text-neutral-600 mt-0.5">ช่องทาง: {channel}</div>
              </div>
            </div>

            <div className="overflow-x-auto py-4">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-neutral-300 text-neutral-600">
                    <th className="py-2 pr-3">รายการสินค้า</th>
                    <th className="py-2 px-2 text-center">จำนวน</th>
                    <th className="py-2 px-2 text-right">ราคา/หน่วย</th>
                    <th className="py-2 pl-2 text-right">รวมเงิน</th>
                    <th className="py-2 pl-2 text-right no-print">ลบ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {items.map((item, idx) => (
                    <tr key={`${item.sku}-${idx}`}>
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-neutral-900">{item.name}</div>
                        <div className="font-mono text-[11px] text-neutral-500">{item.sku}</div>
                      </td>
                      <td className="py-3 px-2 text-center font-mono tabular-nums">{item.qty}</td>
                      <td className="py-3 px-2 text-right font-mono tabular-nums">
                        {formatBaht(item.unitPrice)}
                      </td>
                      <td className="py-3 pl-2 text-right font-mono font-semibold tabular-nums">
                        {formatBaht(item.qty * item.unitPrice)}
                      </td>
                      <td className="py-3 pl-2 text-right no-print">
                        <button
                          type="button"
                          onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                          className="text-neutral-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {items.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-neutral-400">
                        ยังไม่มีรายการสินค้าในบิล
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="pt-4 border-t border-neutral-300 space-y-2 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>ยอดรวมสินค้า</span>
                <span className="font-mono tabular-nums">{formatBaht(subtotal)}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>ค่าจัดส่ง</span>
                <span className="font-mono tabular-nums">{formatBaht(shipNum)}</span>
              </div>
              <div className="pt-3 border-t border-neutral-200 flex justify-between items-baseline">
                <span className="font-display font-bold text-base text-neutral-900">
                  ยอดสุทธิที่ต้องชำระ
                </span>
                <span className="font-display text-2xl font-bold text-red-600 tabular-nums">
                  {formatBaht(grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
