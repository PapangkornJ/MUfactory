'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Receipt, X, Printer } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { useStore } from '@/lib/store-context';
import { CustomerBill } from '@/lib/mufac-data';

function formatBaht(n: number) {
  return `฿${Math.round(n).toLocaleString('en-US')}`;
}

function billTotal(bill: CustomerBill) {
  return bill.items.reduce((s, i) => s + i.qty * i.unitPrice, 0) + bill.shippingFee;
}

function billUnits(bill: CustomerBill) {
  return bill.items.reduce((s, i) => s + i.qty, 0);
}

export default function AdminCustomerBillsPage() {
  const { bills } = useStore();
  const [query, setQuery] = useState('');
  const [channel, setChannel] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [selectedBill, setSelectedBill] = useState<CustomerBill | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = bills.filter((b) => {
      if (channel !== 'all' && b.channel !== channel) return false;
      if (q) {
        const hay = `${b.id} ${b.customerName} ${b.phone} ${b.country} ${b.tracking}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'amount-desc') return [...list].sort((a, b) => billTotal(b) - billTotal(a));
    if (sortBy === 'amount-asc') return [...list].sort((a, b) => billTotal(a) - billTotal(b));
    if (sortBy === 'qty-desc') return [...list].sort((a, b) => billUnits(b) - billUnits(a));
    return [...list].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  }, [bills, query, channel, sortBy]);

  return (
    <AdminShell sectionLabel="CUSTOMER INVOICE ARCHIVE">
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs font-semibold tracking-wider text-accent">
              CUSTOMER INVOICE ARCHIVE · บจก. เสรีกรุ๊ป จำกัด
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
              ประวัติบิลที่ลูกค้าเคยสั่งซื้อทั้งหมด
            </h1>
            <p className="mt-1 text-sm text-dark-on-surface-variant">
              ตรวจสอบรายการบิลย้อนหลังของลูกค้าขายปลีก อู่แต่ง และตัวแทนขายส่งต่างประเทศ
            </p>
          </div>
          <Link
            href="/admin/billing"
            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 whitespace-nowrap"
          >
            <Receipt className="w-4 h-4" />
            ออกบิลใหม่
          </Link>
        </div>

        {/* Filters */}
        <div className="p-4 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-dark-on-surface-variant absolute left-3 top-3" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาเลขที่บิล ชื่อลูกค้า เบอร์โทร ประเทศ หรือเลขพัสดุ..."
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm"
            />
          </div>

          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-xs"
          >
            <option value="all">ทุกช่องทาง</option>
            <option value="LINE OA">LINE OA: @mufactory35</option>
            <option value="Facebook">Facebook: Mufactory35</option>
            <option value="Shopee">Shopee</option>
            <option value="Lazada">Lazada</option>
            <option value="TikTok Shop">TikTok Shop</option>
            <option value="หน้าโรงงาน">สั่งซื้อหน้าโรงงาน</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-xs"
          >
            <option value="date-desc">วันที่ล่าสุด</option>
            <option value="amount-desc">ยอดบิล: มาก → น้อย</option>
            <option value="amount-asc">ยอดบิล: น้อย → มาก</option>
            <option value="qty-desc">จำนวนชิ้น: มาก → น้อย</option>
          </select>
        </div>

        {/* Table */}
        <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="border-b border-dark-outline-variant bg-dark-surface-container-low text-xs font-display font-semibold text-dark-on-surface-variant">
                  <th className="py-3.5 px-4">เลขที่บิล / วันที่</th>
                  <th className="py-3.5 px-4">ลูกค้า / ประเทศ</th>
                  <th className="py-3.5 px-3">ช่องทาง</th>
                  <th className="py-3.5 px-4">รายการสินค้าที่สั่ง</th>
                  <th className="py-3.5 px-4 text-right">ยอดสุทธิ</th>
                  <th className="py-3.5 px-4 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-outline-variant/60 text-sm">
                {filtered.map((bill) => (
                  <tr
                    key={bill.id}
                    className="hover:bg-dark-surface-container-high transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-semibold text-dark-on-surface">{bill.id}</div>
                      <div className="text-xs text-dark-on-surface-variant">{bill.date}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-dark-on-surface">{bill.customerName}</div>
                      <div className="text-xs text-dark-on-surface-variant">
                        {bill.phone} · {bill.country}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-xs text-dark-on-surface">{bill.channel}</td>
                    <td className="py-3.5 px-4">
                      <div className="text-xs text-dark-on-surface line-clamp-1">
                        {bill.items.map((i) => `${i.name} (${i.qty})`).join(', ')}
                      </div>
                      <div className="text-[11px] text-dark-on-surface-variant mt-0.5">
                        รวม {billUnits(bill)} ชิ้น · {bill.tracking}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-accent tabular-nums">
                      {formatBaht(billTotal(bill))}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedBill(bill)}
                        className="px-3 py-1.5 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold hover:border-accent"
                      >
                        ดูบิล
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-dark-on-surface-variant">
              ไม่พบบิลลูกค้าที่ตรงกับเงื่อนไขการค้นหา
            </div>
          )}
        </div>
      </div>

      {/* Bill Detail Modal */}
      {selectedBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedBill(null)}
          />
          <div className="relative w-full max-w-lg bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-neutral-50">
              <div>
                <div className="text-xs text-neutral-500">รายละเอียดบิลลูกค้า · MU-FAC</div>
                <h2 className="font-mono font-bold text-base text-neutral-900">
                  {selectedBill.id}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBill(null)}
                className="p-1 text-neutral-500 hover:text-neutral-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="flex justify-between gap-4 text-xs">
                <div>
                  <div className="font-bold text-neutral-900">{selectedBill.customerName}</div>
                  <div className="text-neutral-600">{selectedBill.phone}</div>
                  <div className="text-neutral-500">{selectedBill.country}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-neutral-900">{selectedBill.channel}</div>
                  <div className="text-neutral-600">{selectedBill.date}</div>
                  <div className="font-mono text-neutral-500">{selectedBill.tracking}</div>
                </div>
              </div>

              <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                {selectedBill.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between gap-3 text-xs">
                    <div>
                      <div className="font-semibold text-neutral-900">{item.name}</div>
                      <div className="font-mono text-neutral-500">
                        {item.sku} · x{item.qty}
                      </div>
                    </div>
                    <div className="font-mono font-semibold tabular-nums">
                      {formatBaht(item.qty * item.unitPrice)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-neutral-600">
                  <span>ค่าจัดส่ง</span>
                  <span className="font-mono tabular-nums">{formatBaht(selectedBill.shippingFee)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-neutral-900 pt-2">
                  <span>ยอดสุทธิ</span>
                  <span className="font-mono text-red-600 tabular-nums">
                    {formatBaht(billTotal(selectedBill))}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 text-white text-xs font-semibold"
                >
                  <Printer className="w-3.5 h-3.5" />
                  พิมพ์ใบเสร็จ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
