'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/lib/store-context';

const CATEGORIES = [
  { key: 'all', label: 'ทุกหมวดหมู่' },
  { key: 'caliper', label: 'ปั๊มเบรก CNC' },
  { key: 'disc', label: 'จานเบรก CNC' },
  { key: 'cover', label: 'ฝาปิด & บูทล้อ' },
  { key: 'drivetrain', label: 'ชุดขับเคลื่อน' },
  { key: 'suspension', label: 'โช้คหลัง & ช่วงล่าง' },
];


const CURATED_MODELS = ['Lead 125', 'Giorno+', 'PCX 160', 'Wave 125i', 'Mio / Fino', 'NMAX'];

const norm = (x: string) => x.toLowerCase().trim();

/** True if a model typed in the stock page ("Honda PCX 160") fits a filter ("PCX 160" or "Mio / Fino"). */
function modelMatches(model: string, filter: string) {
  const m = norm(model);
  return filter
    .split('/')
    .map(norm)
    .filter(Boolean)
    .some((part) => m.includes(part) || (m.length >= 3 && part.includes(m)));
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialModel = searchParams.get('model') || 'ทั้งหมด';

  const { products, getEffectivePrice } = useStore();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('all');
  const [modelFilter, setModelFilter] = useState(initialModel);

  // Car-model dropdown: the usual models, plus any other model typed in the stock page,
  // so new models added in the back office show up here automatically.
  const modelOptions = useMemo(() => {
    const extras: string[] = [];
    for (const p of products) {
      for (const m of p.models) {
        const covered = CURATED_MODELS.some((c) => modelMatches(m, c));
        if (!covered && !extras.some((e) => norm(e) === norm(m))) extras.push(m);
      }
    }
    const list = ['ทั้งหมด', ...CURATED_MODELS, ...extras.sort()];
    if (!list.some((o) => norm(o) === norm(modelFilter))) list.push(modelFilter);
    return list;
  }, [products, modelFilter]);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'stock-desc'>('default');

  // Server-side search (Meilisearch, typo tolerant). While it loads or if it fails we filter locally.
  const [remote, setRemote] = useState<{ q: string; skus: string[] | null }>({ q: '', skus: null });
  useEffect(() => {
    const q = query.trim();
    if (!q) return;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
        const data = await res.json();
        setRemote({ q, skus: res.ok && Array.isArray(data.skus) ? data.skus : null });
      } catch {}
    }, 250);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const remoteSkus = q && remote.q === query.trim() ? remote.skus : null;
    const list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      // Car-model filter reads "รุ่นรถที่รองรับ" straight from the stock page.
      if (modelFilter !== 'ทั้งหมด' && !p.models.some((m) => modelMatches(m, modelFilter))) {
        return false;
      }
      if (remoteSkus) {
        if (!remoteSkus.includes(p.sku)) return false;
      } else if (q) {
        const hay = `${p.name} ${p.sku} ${p.shortDesc} ${p.models.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    }
    if (sortBy === 'stock-desc') {
      return [...list].sort((a, b) => b.stock - a.stock);
    }
    if (remoteSkus) {
      return [...list].sort((a, b) => remoteSkus.indexOf(a.sku) - remoteSkus.indexOf(b.sku));
    }
    return list;
  }, [products, category, modelFilter, query, sortBy, getEffectivePrice, remote]);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setModelFilter('ทั้งหมด');
    setSortBy('default');
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="font-display text-xs font-semibold tracking-wider text-accent">
          MU-FAC CATALOG · ตรงรุ่น 100%
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-dark-on-surface">
          สินค้าทั้งหมดจาก MU-FAC
        </h1>
        <p className="mt-2 text-sm text-dark-on-surface-variant">
          อะไหล่แต่งมอเตอร์ไซค์ CNC 5 แกนแท้จากโรงงาน พร้อมสต็อกเรียลไทม์ {products.length} รายการ
        </p>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-dark-surface-container border border-dark-outline-variant mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-dark-on-surface-variant absolute left-3 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาชื่ออะไหล่ รหัส SKU หรือรุ่นรถ..."
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
            />
          </div>

          <select
            value={modelFilter}
            onChange={(e) => setModelFilter(e.target.value)}
            className="h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
          >
            {modelOptions.map((m) => (
              <option key={m} value={m}>
                รุ่นรถ: {m}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
          >
            <option value="default">เรียงตาม: แนะนำ</option>
            <option value="price-asc">ราคา: ต่ำ → สูง</option>
            <option value="price-desc">ราคา: สูง → ต่ำ</option>
            <option value="stock-desc">สต็อก: มาก → น้อย</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold hover:border-accent transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ล้างตัวกรอง</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5 text-dark-on-surface-variant mr-1" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setCategory(cat.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-display font-semibold transition-colors whitespace-nowrap ${
                category === cat.key
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'bg-dark-surface text-dark-on-surface-variant hover:text-dark-on-surface border border-dark-outline-variant'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center rounded-xl bg-dark-surface-container border border-dark-outline-variant">
          <Search className="w-10 h-10 mx-auto text-dark-on-surface-variant opacity-40 mb-3" />
          <h2 className="font-display text-lg font-bold text-dark-on-surface">
            ไม่พบสินค้าที่ตรงกับตัวกรอง
          </h2>
          <p className="mt-1 text-sm text-dark-on-surface-variant">
            ลองเปลี่ยนหมวดหมู่ รุ่นรถ หรือล้างคำค้นหาเพื่อดูอะไหล่ทั้งหมด
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 px-5 py-2.5 rounded-lg bg-dark-primary text-dark-on-primary text-sm font-display font-semibold hover:bg-red-700"
          >
            ล้างตัวกรองทั้งหมด
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />
      <Suspense fallback={<div className="flex-1 max-w-[1280px] mx-auto px-6 py-16 text-sm text-dark-on-surface-variant">กำลังโหลดรายการสินค้า...</div>}>
        <ProductsContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
