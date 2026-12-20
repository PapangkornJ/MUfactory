'use client';

import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import { Search, TrendingUp, Package, Trophy, Receipt } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { SmartImage } from '@/components/SmartImage';
import { ANALYTICS_PERIOD_DATA } from '@/lib/mufac-data';
import { useStore } from '@/lib/store-context';

function formatBaht(n: number) {
  return `฿${Math.round(n).toLocaleString('en-US')}`;
}

export default function AdminAnalyticsPage() {
  const { products: liveProducts } = useStore();
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'qty-desc' | 'qty-asc' | 'rev-desc' | 'stock-asc'>('qty-desc');

  const data = ANALYTICS_PERIOD_DATA[period];
  const maxRev = Math.max(...data.series.map((s) => s.revenue));

  const tableRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const enriched = data.products.map((row) => {
      const live = liveProducts.find((p) => p.sku === row.sku);
      return { ...row, stock: live ? live.stock : row.stock };
    });
    const filtered = q
      ? enriched.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.sku.toLowerCase().includes(q) ||
            r.model.toLowerCase().includes(q)
        )
      : enriched;

    if (sortBy === 'qty-asc') return [...filtered].sort((a, b) => a.qty - b.qty);
    if (sortBy === 'rev-desc') return [...filtered].sort((a, b) => b.revenue - a.revenue);
    if (sortBy === 'stock-asc') return [...filtered].sort((a, b) => a.stock - b.stock);
    return [...filtered].sort((a, b) => b.qty - a.qty);
  }, [data.products, liveProducts, search, sortBy]);

  return (
    <AdminShell sectionLabel="SALES & ANALYTICS">
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Heading & Period Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs font-semibold tracking-wider text-accent">
              SALES INTELLIGENCE · อัปเดตล่าสุด: วันนี้ 19:45 น.
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
              วิเคราะห์ข้อมูลสินค้าและยอดขาย
            </h1>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant self-start md:self-auto">
            <button
              type="button"
              onClick={() => setPeriod('monthly')}
              className={`px-4 py-2 rounded-md text-xs font-display font-semibold whitespace-nowrap ${
                period === 'monthly'
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              รายเดือน (2569)
            </button>
            <button
              type="button"
              onClick={() => setPeriod('yearly')}
              className={`px-4 py-2 rounded-md text-xs font-display font-semibold whitespace-nowrap ${
                period === 'yearly'
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              รายปี (2565–2569)
            </button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
              <span>รายได้รวมทั้งหมด</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-dark-on-surface tabular-nums">
              {data.kpi.revenue}
            </div>
            <div className="mt-1 text-xs text-success font-semibold">
              {data.kpi.revenueGrowth}{' '}
              <span className="font-normal text-dark-on-surface-variant">
                {data.kpi.revenueSub}
              </span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
              <span>จำนวนสินค้าที่ขายได้</span>
              <Package className="w-4 h-4 text-accent" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-accent tabular-nums">
              {data.kpi.units}
            </div>
            <div className="mt-1 text-xs text-success font-semibold">
              {data.kpi.unitsGrowth}{' '}
              <span className="font-normal text-dark-on-surface-variant">
                {data.kpi.unitsSub}
              </span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
              <span>สินค้าขายดีที่สุด</span>
              <Trophy className="w-4 h-4 text-dark-primary" />
            </div>
            <div className="mt-2 font-display text-xl font-bold text-dark-on-surface truncate">
              {data.kpi.topSku}
            </div>
            <div className="mt-1 text-xs text-dark-on-surface-variant">{data.kpi.topSub}</div>
          </div>

          <div className="p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
              <span>บิลขาย / ออเดอร์ทั้งหมด</span>
              <Receipt className="w-4 h-4 text-dark-on-surface-variant" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-dark-on-surface tabular-nums">
              {data.kpi.orders}
            </div>
            <div className="mt-1 text-xs text-dark-on-surface-variant">
              เฉลี่ย {data.kpi.ordersAvg} · {data.kpi.ordersSub}
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Revenue Bar Chart */}
          <section className="lg:col-span-8 p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="mb-4">
              <h2 className="font-display text-lg font-bold text-dark-on-surface">{data.title}</h2>
              <p className="text-xs text-dark-on-surface-variant mt-0.5">{data.subtitle}</p>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.series} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2E2E34" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#ACAAAE', fontSize: 12 }}
                    axisLine={{ stroke: '#2E2E34' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#ACAAAE', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#19191D',
                      border: '1px solid #2E2E34',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#FBF8FC',
                    }}
                    formatter={(value: unknown) => [formatBaht(Number(value)), 'รายได้รวม']}
                  />
                  <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                    {data.series.map((entry, idx) => (
                      <Cell
                        key={`cell-${idx}`}
                        fill={entry.revenue === maxRev ? '#FACC15' : '#DC2626'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Product Share Donut */}
          <section className="lg:col-span-4 p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col">
            <h2 className="font-display text-lg font-bold text-dark-on-surface">
              สัดส่วนสินค้าที่ขายเยอะ – น้อย
            </h2>
            <p className="text-xs text-dark-on-surface-variant mt-0.5 mb-3">
              รวมทั้งหมด {data.totalQty.toLocaleString('en-US')} ชิ้น
            </p>
            <div className="h-[190px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.products}
                    dataKey="qty"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={2}
                  >
                    {data.products.map((entry) => (
                      <Cell key={entry.sku} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#19191D',
                      border: '1px solid #2E2E34',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#FBF8FC',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-3 space-y-2 text-xs flex-1">
              {data.products.map((p) => (
                <li key={p.sku} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: p.color }}
                    />
                    <span className="truncate text-dark-on-surface">{p.name}</span>
                  </div>
                  <span className="font-mono text-dark-on-surface-variant shrink-0 tabular-nums">
                    {p.qty} ({((p.qty / data.totalQty) * 100).toFixed(1)}%)
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Ranking Table */}
        <section className="rounded-xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden">
          <div className="p-4 border-b border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-dark-on-surface">
                รายการสินค้าที่ถูกขาย ({tableRows.length} รายการ)
              </h2>
              <p className="text-xs text-dark-on-surface-variant">
                เรียงลำดับจากยอดขาย พร้อมซิงก์สต็อกคงเหลือจริงจากคลัง
              </p>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-dark-on-surface-variant absolute left-3 top-2.5" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ค้นหา SKU หรือชื่อสินค้า..."
                  className="h-9 pl-8 pr-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-xs"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="h-9 px-2.5 rounded-lg bg-dark-surface border border-dark-outline-variant text-xs"
              >
                <option value="qty-desc">จำนวนขาย: มาก → น้อย</option>
                <option value="qty-asc">จำนวนขาย: น้อย → มาก</option>
                <option value="rev-desc">ยอดขายรวม: มาก → น้อย</option>
                <option value="stock-asc">สต็อกคงเหลือ: น้อย → มาก</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[860px]">
              <thead>
                <tr className="border-b border-dark-outline-variant bg-dark-surface-container-low text-xs font-display font-semibold text-dark-on-surface-variant">
                  <th className="py-3 px-4">อันดับ / สินค้า / รหัส SKU</th>
                  <th className="py-3 px-3">รุ่นรถที่รองรับ</th>
                  <th className="py-3 px-3 text-right">จำนวนที่ขายได้</th>
                  <th className="py-3 px-3 text-right">ราคาขายเฉลี่ย</th>
                  <th className="py-3 px-3 text-right">ยอดขายรวม</th>
                  <th className="py-3 px-3">สถานะยอดขาย</th>
                  <th className="py-3 px-4 text-right">สต็อกคงเหลือ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-outline-variant/60 text-sm">
                {tableRows.map((row, idx) => (
                  <tr
                    key={row.sku}
                    className="hover:bg-dark-surface-container-high transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-accent w-6">#{idx + 1}</span>
                        <SmartImage
                          src={row.image}
                          alt={row.name}
                          className="w-10 h-10 rounded-lg object-cover shrink-0 bg-dark-surface"
                        />
                        <div>
                          <div className="font-semibold text-dark-on-surface">{row.name}</div>
                          <div className="text-[11px] font-mono text-dark-on-surface-variant">
                            {row.sku}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-dark-on-surface-variant">{row.model}</td>
                    <td className="py-3 px-3 text-right font-mono font-semibold tabular-nums">
                      {row.qty.toLocaleString('en-US')} ชิ้น
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      {formatBaht(row.unitPrice)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-accent tabular-nums">
                      {formatBaht(row.revenue)}
                    </td>
                    <td className="py-3 px-3 text-xs font-semibold">
                      <span
                        className={
                          row.tier === 'ขายดี'
                            ? 'text-success'
                            : row.tier === 'สต็อกต่ำ'
                            ? 'text-warning'
                            : 'text-dark-on-surface-variant'
                        }
                      >
                        {row.tier}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      <span className={row.stock < 10 ? 'text-warning font-semibold' : ''}>
                        {row.stock} ชิ้น
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
