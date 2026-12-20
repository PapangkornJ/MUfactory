'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Minus,
  Eye,
  Pencil,
  Percent,
  RotateCcw,
  X,
  Wrench,
  Package,
} from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { SmartImage } from '@/components/SmartImage';
import { useStore } from '@/lib/store-context';
import { MODEL_GROUP_OPTIONS, Product } from '@/lib/mufac-data';

function formatBaht(n: number) {
  return `฿${Math.round(n).toLocaleString('en-US')}`;
}

const CATEGORY_OPTIONS: { key: Product['category']; label: string }[] = [
  { key: 'caliper', label: 'ปั๊มเบรก CNC' },
  { key: 'disc', label: 'จานเบรก CNC' },
  { key: 'cover', label: 'ฝาปิด & บูทล้อ' },
  { key: 'drivetrain', label: 'ชุดขับเคลื่อน' },
  { key: 'suspension', label: 'โช้คหลัง & ช่วงล่าง' },
];

const selectCls =
  'h-8 px-1.5 rounded bg-dark-surface border border-dark-outline-variant text-xs text-dark-on-surface';

/** Edits the supported car models as plain text ("Lead 125 / PCX 160"); saves an array. */
function ModelsInput({ value, onCommit }: { value: string[]; onCommit: (models: string[]) => void }) {
  const [raw, setRaw] = useState(value.join(' / '));
  return (
    <input
      value={raw}
      onChange={(e) => {
        setRaw(e.target.value);
        onCommit(e.target.value.split('/').map((m) => m.trim()).filter(Boolean));
      }}
      placeholder="Lead 125 / PCX 160"
      className="w-full h-8 px-2 rounded bg-dark-surface border border-dark-outline-variant text-xs"
    />
  );
}

export default function AdminInventoryPage() {
  const {
    products,
    globalDiscountPct,
    updateProduct,
    adjustStock,
    addProduct,
    applyGlobalDiscount,
  } = useStore();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'low'>('all');
  const [sortBy, setSortBy] = useState<string>('default');
  const [editMode, setEditMode] = useState(false);
  const [discountInput, setDiscountInput] = useState(String(globalDiscountPct));
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newForm, setNewForm] = useState({
    sku: '',
    name: '',
    category: 'caliper' as Product['category'],
    modelGroup: 'lead' as Product['modelGroup'],
    cost: '900',
    wholesale: '1250',
    salePrice: '1590',
    exportPrice: '1790',
    stock: '20',
    material: '',
    models: '',
    note: '',
    discountPct: '0',
  });

  const kpis = useMemo(() => {
    const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);
    const lowStock = products.filter((p) => p.stock < 10).length;
    const costValue = products.reduce((sum, p) => sum + p.stock * p.cost, 0);
    return { skuCount: products.length, totalUnits, lowStock, costValue };
  }, [products]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (statusFilter === 'ready' && p.stock < 10) return false;
      if (statusFilter === 'low' && p.stock >= 10) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.material} ${p.models.join(' ')} ${p.qcNote}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'stock-desc':
        return [...list].sort((a, b) => b.stock - a.stock);
      case 'stock-asc':
        return [...list].sort((a, b) => a.stock - b.stock);
      case 'retail-desc':
        return [...list].sort((a, b) => b.salePrice - a.salePrice);
      case 'retail-asc':
        return [...list].sort((a, b) => a.salePrice - b.salePrice);
      case 'export-desc':
        return [...list].sort((a, b) => b.exportPrice - a.exportPrice);
      case 'cost-desc':
        return [...list].sort((a, b) => b.cost - a.cost);
      default:
        return list;
    }
  }, [products, query, statusFilter, sortBy]);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.sku.trim() || !newForm.name.trim()) return;
    const ok = await addProduct({
      sku: newForm.sku.trim().toUpperCase(),
      name: newForm.name.trim(),
      shortDesc: '',
      category: newForm.category,
      categoryLabel: CATEGORY_OPTIONS.find((c) => c.key === newForm.category)?.label ?? '',
      models: newForm.models.split('/').map((m) => m.trim()).filter(Boolean),
      modelGroup: newForm.modelGroup,
      cost: Number(newForm.cost) || 0,
      wholesale: Number(newForm.wholesale) || 0,
      retailPrice: Number(newForm.salePrice) || 0,
      salePrice: Number(newForm.salePrice) || 0,
      exportPrice: Number(newForm.exportPrice) || 0,
      discountPct: Number(newForm.discountPct) || 0,
      stock: Number(newForm.stock) || 0,
      image: '/images/part-brake-caliper.jpg',
      material: newForm.material.trim(),
      surface: '',
      dimension: '',
      lot: '',
      prodDate: '',
      machine: '',
      qcNote: newForm.note.trim(),
      colors: [],
    });
    if (!ok) return;
    setShowAddModal(false);
    setNewForm({ ...newForm, sku: '', name: '', material: '', models: '', note: '' });
  };

  return (
    <AdminShell sectionLabel="INVENTORY & 4-TIER PRICING">
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs font-semibold tracking-wider text-accent">
              MU-FAC BACK-OFFICE · ระบบจัดการคลังสินค้า
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
              จัดการสต็อกสินค้า & ตารางราคา (ต้นทุน / ส่ง / ปลีก / ส่งต่างประเทศ)
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่มสินค้าเข้าสต็อก</span>
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="text-xs text-dark-on-surface-variant">จำนวนรายการสินค้า (SKU)</div>
            <div className="mt-2 font-display text-3xl font-bold text-dark-on-surface tabular-nums">
              {kpis.skuCount}
            </div>
            <div className="mt-1 text-xs text-dark-on-surface-variant">ซิงก์หน้าร้านค้าอัตโนมัติ</div>
          </div>

          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="text-xs text-dark-on-surface-variant">สต็อกคงเหลือรวมทั้งหมด</div>
            <div className="mt-2 font-display text-3xl font-bold text-accent tabular-nums">
              {kpis.totalUnits.toLocaleString('en-US')}
            </div>
            <div className="mt-1 text-xs text-dark-on-surface-variant">ชิ้น พร้อมจัดส่ง</div>
          </div>

          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="text-xs text-dark-on-surface-variant">สินค้าใกล้หมดสต็อก (&lt; 10 ชิ้น)</div>
            <div className="mt-2 font-display text-3xl font-bold text-warning tabular-nums">
              {kpis.lowStock}
            </div>
            <div className="mt-1 text-xs text-dark-on-surface-variant">ควรวางแผนเปิดล็อตผลิตเพิ่ม</div>
          </div>

          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="text-xs text-dark-on-surface-variant">มูลค่าสต็อกรวม (ราคาทุน)</div>
            <div className="mt-2 font-display text-3xl font-bold text-success tabular-nums">
              {formatBaht(kpis.costValue)}
            </div>
            <div className="mt-1 text-xs text-dark-on-surface-variant">คำนวณจากจำนวน × ต้นทุน</div>
          </div>
        </div>

        {/* Global discount + Controls toolbar */}
        <div className="p-4 rounded-xl bg-dark-surface-container border border-dark-outline-variant space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-dark-outline-variant">
            <div>
              <div className="font-display font-bold text-sm text-dark-on-surface flex items-center gap-2">
                <Percent className="w-4 h-4 text-accent" />
                ส่วนลดหน้าร้าน (ซิงก์ไปทุกหน้าสินค้าอัตโนมัติ)
              </div>
              <div className="text-xs text-dark-on-surface-variant mt-0.5 tabular-nums">
                ส่วนลดรวมปัจจุบัน: {globalDiscountPct}%
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="number"
                min={0}
                max={80}
                value={discountInput}
                onChange={(e) => setDiscountInput(e.target.value)}
                className="w-20 h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm font-mono tabular-nums text-dark-on-surface"
              />
              <span className="text-xs text-dark-on-surface-variant">%</span>
              <button
                type="button"
                onClick={() => applyGlobalDiscount(Number(discountInput) || 0)}
                className="h-9 px-3.5 rounded-lg bg-dark-primary text-dark-on-primary text-xs font-display font-semibold hover:bg-red-700 whitespace-nowrap"
              >
                ปรับใช้ทั้งร้าน
              </button>
              <button
                type="button"
                onClick={() => {
                  setDiscountInput('0');
                  applyGlobalDiscount(0);
                }}
                className="inline-flex items-center gap-1 h-9 px-3 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold hover:border-accent whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                รีเซ็ต 0%
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-dark-outline-variant mx-1">
                |
              </span>

              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-dark-surface border border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-semibold whitespace-nowrap ${
                    !editMode
                      ? 'bg-dark-surface-container-highest text-dark-on-surface'
                      : 'text-dark-on-surface-variant'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  ดูอย่างเดียว
                </button>
                <button
                  type="button"
                  onClick={() => setEditMode(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-semibold whitespace-nowrap ${
                    editMode
                      ? 'bg-accent text-dark-on-secondary'
                      : 'text-dark-on-surface-variant'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  แก้ไข
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-dark-on-surface-variant absolute left-3 top-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาสินค้าในสต็อก (ชื่อ / SKU / ล็อต)..."
                className="w-full h-10 pl-9 pr-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-dark-surface border border-dark-outline-variant">
              {[
                { key: 'all', label: 'ทั้งหมด' },
                { key: 'ready', label: 'พร้อมส่ง' },
                { key: 'low', label: 'ใกล้หมดสต็อก' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key as 'all' | 'ready' | 'low')}
                  className={`px-3 py-1.5 rounded-md text-xs font-display font-semibold whitespace-nowrap ${
                    statusFilter === tab.key
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-xs text-dark-on-surface"
            >
              <option value="default">เรียงตาม: ค่าเริ่มต้น</option>
              <option value="stock-desc">สต็อก: มาก → น้อย</option>
              <option value="stock-asc">สต็อก: น้อย → มาก</option>
              <option value="retail-desc">ราคาปลีก: มาก → น้อย</option>
              <option value="retail-asc">ราคาปลีก: น้อย → มาก</option>
              <option value="export-desc">ราคาส่งต่างประเทศ: มาก → น้อย</option>
              <option value="cost-desc">ราคาต้นทุน: มาก → น้อย</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1800px]">
              <thead>
                <tr className="border-b border-dark-outline-variant bg-dark-surface-container-low text-xs font-display font-semibold text-dark-on-surface-variant">
                  <th className="py-3.5 px-4">สินค้า / รหัส SKU</th>
                  <th className="py-3.5 px-3">หมวดหมู่</th>
                  <th className="py-3.5 px-3">กลุ่มรุ่นรถ</th>
                  <th className="py-3.5 px-3">วัสดุ</th>
                  <th className="py-3.5 px-3">รุ่นรถ</th>
                  <th className="py-3.5 px-3">หมายเหตุ</th>
                  <th className="py-3.5 px-3 text-right">ราคาต้นทุน</th>
                  <th className="py-3.5 px-3 text-right">ราคาส่ง</th>
                  <th className="py-3.5 px-3 text-right">ราคาปลีก</th>
                  <th className="py-3.5 px-3 text-right">ส่งต่างประเทศ</th>
                  <th className="py-3.5 px-3 text-right">ส่วนลด</th>
                  <th className="py-3.5 px-3 text-center">เพิ่ม / ลด สต็อก</th>
                  <th className="py-3.5 px-4 text-right">สถานะ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-outline-variant/60 text-sm">
                {filteredRows.map((p) => {
                  const isLow = p.stock < 10;
                  return (
                    <tr
                      key={p.sku}
                      className="hover:bg-dark-surface-container-high transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(p)}
                          className="flex items-center gap-3 text-left group"
                        >
                          <SmartImage
                            src={p.image}
                            alt={p.name}
                            className="w-11 h-11 rounded-lg object-cover shrink-0 bg-dark-surface"
                          />
                          <div>
                            <div className="font-semibold text-dark-on-surface group-hover:text-accent transition-colors">
                              {p.name}
                            </div>
                            <div className="text-[11px] font-mono text-dark-on-surface-variant">
                              SKU: {p.sku}
                            </div>
                          </div>
                        </button>
                      </td>

                      {/* Category / model group */}
                      <td className="py-3.5 px-3 align-middle whitespace-nowrap">
                        {editMode ? (
                          <select
                            value={p.category}
                            onChange={(e) => {
                              const cat = CATEGORY_OPTIONS.find((c) => c.key === e.target.value);
                              if (cat) updateProduct(p.sku, { category: cat.key, categoryLabel: cat.label });
                            }}
                            className={selectCls}
                          >
                            {CATEGORY_OPTIONS.map((c) => (
                              <option key={c.key} value={c.key}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-xs">
                            {CATEGORY_OPTIONS.find((c) => c.key === p.category)?.label ?? p.category}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 align-middle whitespace-nowrap">
                        {editMode ? (
                          <select
                            value={p.modelGroup}
                            onChange={(e) => updateProduct(p.sku, { modelGroup: e.target.value as Product['modelGroup'] })}
                            className={selectCls}
                          >
                            {MODEL_GROUP_OPTIONS.map((g) => (
                              <option key={g.key} value={g.key}>
                                {g.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-xs">
                            {MODEL_GROUP_OPTIONS.find((g) => g.key === p.modelGroup)?.label ?? p.modelGroup}
                          </span>
                        )}
                      </td>

                      {/* Material / models / note: shown on the storefront product page */}
                      <td className="py-3.5 px-3 align-middle w-[200px]">
                        {editMode ? (
                          <input
                            value={p.material}
                            onChange={(e) => updateProduct(p.sku, { material: e.target.value })}
                            placeholder="เช่น อลูมิเนียม 7075-T6"
                            className="w-full h-8 px-2 rounded bg-dark-surface border border-dark-outline-variant text-xs"
                          />
                        ) : (
                          <span className="text-xs text-dark-on-surface line-clamp-2">{p.material || '-'}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 align-middle w-[200px]">
                        {editMode ? (
                          <ModelsInput value={p.models} onCommit={(models) => updateProduct(p.sku, { models })} />
                        ) : (
                          <span className="text-xs text-dark-on-surface line-clamp-2">
                            {p.models.join(' · ') || '-'}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 align-middle w-[220px]">
                        {editMode ? (
                          <input
                            value={p.qcNote}
                            onChange={(e) => updateProduct(p.sku, { qcNote: e.target.value })}
                            placeholder="หมายเหตุที่แสดงหน้าร้าน"
                            className="w-full h-8 px-2 rounded bg-dark-surface border border-dark-outline-variant text-xs"
                          />
                        ) : (
                          <span className="text-xs text-dark-on-surface-variant line-clamp-2">{p.qcNote || '-'}</span>
                        )}
                      </td>

                      {/* Cost */}
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                        {editMode ? (
                          <input
                            type="number"
                            value={p.cost}
                            onChange={(e) =>
                              updateProduct(p.sku, { cost: Number(e.target.value) || 0 })
                            }
                            className="w-20 h-8 px-2 text-right rounded bg-dark-surface border border-dark-outline-variant text-xs"
                          />
                        ) : (
                          formatBaht(p.cost)
                        )}
                      </td>

                      {/* Wholesale */}
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                        {editMode ? (
                          <input
                            type="number"
                            value={p.wholesale}
                            onChange={(e) =>
                              updateProduct(p.sku, { wholesale: Number(e.target.value) || 0 })
                            }
                            className="w-20 h-8 px-2 text-right rounded bg-dark-surface border border-dark-outline-variant text-xs"
                          />
                        ) : (
                          formatBaht(p.wholesale)
                        )}
                      </td>

                      {/* Retail */}
                      <td className="py-3.5 px-3 text-right font-mono font-semibold text-accent tabular-nums">
                        {editMode ? (
                          <input
                            type="number"
                            value={p.salePrice}
                            onChange={(e) =>
                              updateProduct(p.sku, { salePrice: Number(e.target.value) || 0 })
                            }
                            className="w-20 h-8 px-2 text-right rounded bg-dark-surface border border-dark-outline-variant text-xs text-accent"
                          />
                        ) : (
                          formatBaht(p.salePrice)
                        )}
                      </td>

                      {/* Export */}
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                        {editMode ? (
                          <input
                            type="number"
                            value={p.exportPrice}
                            onChange={(e) =>
                              updateProduct(p.sku, { exportPrice: Number(e.target.value) || 0 })
                            }
                            className="w-20 h-8 px-2 text-right rounded bg-dark-surface border border-dark-outline-variant text-xs"
                          />
                        ) : (
                          formatBaht(p.exportPrice)
                        )}
                      </td>

                      {/* Discount */}
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                        {editMode ? (
                          <input
                            type="number"
                            min={0}
                            max={80}
                            value={p.discountPct}
                            onChange={(e) =>
                              updateProduct(p.sku, {
                                discountPct: Math.min(80, Math.max(0, Number(e.target.value) || 0)),
                              })
                            }
                            className="w-16 h-8 px-2 text-right rounded bg-dark-surface border border-dark-outline-variant text-xs"
                          />
                        ) : (
                          `${p.discountPct}%`
                        )}
                      </td>

                      {/* Stock stepper */}
                      <td className="py-3.5 px-3 text-center">
                        <div className="inline-flex items-center border border-dark-outline-variant rounded-lg bg-dark-surface">
                          <button
                            type="button"
                            disabled={!editMode}
                            onClick={() => adjustStock(p.sku, -1)}
                            className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface disabled:opacity-35"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center font-mono text-xs font-semibold tabular-nums">
                            {p.stock}
                          </span>
                          <button
                            type="button"
                            disabled={!editMode}
                            onClick={() => adjustStock(p.sku, 1)}
                            className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface disabled:opacity-35"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right text-xs font-semibold whitespace-nowrap">
                        <span className={isLow ? 'text-warning' : 'text-success'}>
                          {isLow ? 'ใกล้หมด' : 'พร้อมส่ง'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredRows.length === 0 && (
            <div className="py-14 text-center text-sm text-dark-on-surface-variant">
              <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
              ไม่พบรายการสินค้าที่ตรงกับตัวกรอง
            </div>
          )}
        </div>
      </div>

      {/* Product Production Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          />
          <div className="relative w-full max-w-xl bg-dark-surface-container border border-dark-outline-variant rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-dark-outline-variant bg-dark-surface-container-low">
              <div>
                <div className="text-xs font-mono text-accent">{selectedProduct.sku}</div>
                <h2 className="font-display text-lg font-bold text-dark-on-surface">
                  {selectedProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-dark-surface border border-dark-outline-variant">
                  <div className="text-dark-on-surface-variant">ราคาทุน</div>
                  <div className="font-mono font-bold text-sm mt-1 tabular-nums">
                    {formatBaht(selectedProduct.cost)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-dark-surface border border-dark-outline-variant">
                  <div className="text-dark-on-surface-variant">ราคาส่ง</div>
                  <div className="font-mono font-bold text-sm mt-1 tabular-nums">
                    {formatBaht(selectedProduct.wholesale)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-dark-surface border border-dark-outline-variant">
                  <div className="text-dark-on-surface-variant">ราคาปลีก</div>
                  <div className="font-mono font-bold text-sm text-accent mt-1 tabular-nums">
                    {formatBaht(selectedProduct.salePrice)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-dark-surface border border-dark-outline-variant">
                  <div className="text-dark-on-surface-variant">ส่งต่างประเทศ</div>
                  <div className="font-mono font-bold text-sm mt-1 tabular-nums">
                    {formatBaht(selectedProduct.exportPrice)}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-dark-surface border border-dark-outline-variant space-y-2.5 text-xs">
                <div className="font-display font-bold text-sm text-dark-on-surface flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-dark-primary" />
                  ข้อมูลสินค้า (แสดงหน้าร้าน)
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-dark-on-surface-variant shrink-0">วัสดุ</span>
                  <span className="text-right">{selectedProduct.material || '-'}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-dark-on-surface-variant shrink-0">รุ่นรถที่รองรับ</span>
                  <span className="text-right">{selectedProduct.models.join(' · ') || '-'}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-dark-on-surface-variant shrink-0">หมายเหตุ</span>
                  <span className="text-right">{selectedProduct.qcNote || '-'}</span>
                </div>
                <p className="pt-1 text-[11px] text-dark-on-surface-variant">
                  แก้ไขได้ในตารางสต็อก โดยกดปุ่มแก้ไขด้านบนของตาราง
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          <div className="relative w-full max-w-lg bg-dark-surface-container border border-dark-outline-variant rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-dark-outline-variant">
              <h2 className="font-display text-lg font-bold">เพิ่มสินค้าเข้าสต็อก MU-FAC</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-dark-on-surface-variant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateProduct} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs text-dark-on-surface-variant mb-1">รหัส SKU</label>
                <input
                  required
                  value={newForm.sku}
                  onChange={(e) => setNewForm({ ...newForm, sku: e.target.value })}
                  placeholder="MF-BRK-99"
                  className="w-full h-9 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                />
              </div>
              <div>
                <label className="block text-xs text-dark-on-surface-variant mb-1">ชื่อสินค้า</label>
                <input
                  required
                  value={newForm.name}
                  onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                  placeholder="ขาจับปั๊ม CNC 4 พอต ตรงรุ่น Lead 125"
                  className="w-full h-9 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">หมวดหมู่สินค้า</label>
                  <select
                    value={newForm.category}
                    onChange={(e) => setNewForm({ ...newForm, category: e.target.value as Product['category'] })}
                    className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">กลุ่มรุ่นรถ (ใช้กรองหน้าร้าน)</label>
                  <select
                    value={newForm.modelGroup}
                    onChange={(e) => setNewForm({ ...newForm, modelGroup: e.target.value as Product['modelGroup'] })}
                    className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant"
                  >
                    {MODEL_GROUP_OPTIONS.map((g) => (
                      <option key={g.key} value={g.key}>
                        {g.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">ต้นทุน (฿)</label>
                  <input
                    type="number"
                    value={newForm.cost}
                    onChange={(e) => setNewForm({ ...newForm, cost: e.target.value })}
                    className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">ส่ง (฿)</label>
                  <input
                    type="number"
                    value={newForm.wholesale}
                    onChange={(e) => setNewForm({ ...newForm, wholesale: e.target.value })}
                    className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">ปลีก (฿)</label>
                  <input
                    type="number"
                    value={newForm.salePrice}
                    onChange={(e) => setNewForm({ ...newForm, salePrice: e.target.value })}
                    className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">ส่งออก (฿)</label>
                  <input
                    type="number"
                    value={newForm.exportPrice}
                    onChange={(e) => setNewForm({ ...newForm, exportPrice: e.target.value })}
                    className="w-full h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">
                    จำนวนเริ่มต้น (ชิ้น)
                  </label>
                  <input
                    type="number"
                    value={newForm.stock}
                    onChange={(e) => setNewForm({ ...newForm, stock: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1">
                    รุ่นรถที่รองรับ
                  </label>
                  <input
                    value={newForm.models}
                    onChange={(e) => setNewForm({ ...newForm, models: e.target.value })}
                    placeholder="Lead 125 / PCX 160"
                    className="w-full h-9 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-dark-on-surface-variant mb-1">วัสดุ</label>
                <input
                  value={newForm.material}
                  onChange={(e) => setNewForm({ ...newForm, material: e.target.value })}
                  placeholder="เช่น อลูมิเนียม 7075-T6"
                  className="w-full h-9 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant"
                />
              </div>
              <div>
                <label className="block text-xs text-dark-on-surface-variant mb-1">หมายเหตุ</label>
                <input
                  value={newForm.note}
                  onChange={(e) => setNewForm({ ...newForm, note: e.target.value })}
                  placeholder="หมายเหตุที่แสดงหน้าร้าน (ไม่บังคับ)"
                  className="w-full h-9 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="h-10 px-4 rounded-lg bg-dark-surface-container-high text-xs font-display font-semibold"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 rounded-lg bg-dark-primary text-dark-on-primary text-xs font-display font-semibold hover:bg-red-700"
                >
                  บันทึกสินค้าเข้าสต็อก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
