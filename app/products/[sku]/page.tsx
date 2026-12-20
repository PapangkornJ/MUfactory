'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ShoppingCart,
  MessageCircle,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductCard } from '@/components/ProductCard';
import { SmartImage } from '@/components/SmartImage';
import { useStore } from '@/lib/store-context';
import { formatCurrency } from '@/lib/mufac-data';

export default function ProductDetailPage() {
  const params = useParams();
  const skuParam = String(params?.sku || '');
  const { products, currency, getEffectivePrice, addToCart, showToast } = useStore();

  const product = products.find((p) => p.sku === skuParam) || products[0];
  const [qty, setQty] = useState(1);

  const effectivePrice = getEffectivePrice(product);
  const savings = Math.max(0, product.salePrice - effectivePrice);
  const related = products.filter((p) => p.sku !== product.sku).slice(0, 4);

  const handleCopyInquiry = () => {
    const text = `สอบถามอะไหล่ MU-FAC: ${product.name} (SKU: ${product.sku}) จำนวน ${qty} ชิ้น`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('คัดลอกข้อความสอบถามสำหรับ LINE OA (@mufactory35) แล้ว');
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-dark-on-surface-variant mb-6">
          <Link href="/products" className="inline-flex items-center gap-1 hover:text-dark-on-surface">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>สินค้าทั้งหมด</span>
          </Link>
          <span aria-hidden="true">/</span>
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true">/</span>
          <span className="font-mono text-dark-on-surface">{product.sku}</span>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-dark-surface-container border border-dark-outline-variant">
              <SmartImage
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3 text-xs text-dark-on-surface-variant">
              <div className="p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-success shrink-0" />
                <span>รับประกัน 1 ปีเต็ม</span>
              </div>
              <div className="p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex items-center gap-2">
                <Truck className="w-4 h-4 text-accent shrink-0" />
                <span>ส่งด่วนตัดรอบ 15:00</span>
              </div>
              <div className="p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-dark-primary shrink-0" />
                <span>แท้จากโรงงานไทย</span>
              </div>
            </div>
          </div>

          {/* Info & Purchase */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-dark-on-surface-variant">
                SKU: {product.sku}
              </span>
              <span className={product.stock < 10 ? 'text-warning font-semibold' : 'text-success font-semibold'}>
                {product.stock < 10 ? `ใกล้หมด (${product.stock} ชิ้น)` : `พร้อมส่ง (${product.stock} ชิ้น)`}
              </span>
            </div>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
              {product.name}
            </h1>
            {product.shortDesc && (
              <p className="mt-2 text-sm text-dark-on-surface-variant leading-relaxed">
                {product.shortDesc}
              </p>
            )}

            {/* Price */}
            <div className="mt-5 pb-5 border-b border-dark-outline-variant flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl sm:text-4xl font-bold text-accent tabular-nums">
                {formatCurrency(effectivePrice, currency)}
              </span>
              {savings > 0 && (
                <>
                  <span className="text-base text-dark-on-surface-variant line-through tabular-nums">
                    {formatCurrency(product.salePrice, currency)}
                  </span>
                  <span className="text-xs font-semibold text-success">
                    ประหยัด {formatCurrency(savings, currency)}
                  </span>
                </>
              )}
            </div>

            {/* Quantity + CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between border border-dark-outline-variant rounded-lg bg-dark-surface h-12 px-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono text-sm tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                  className="p-2.5 text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.sku, qty)}
                className="flex-1 h-12 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>เพิ่มลงตะกร้า</span>
              </button>

              <button
                type="button"
                onClick={handleCopyInquiry}
                className="h-12 px-5 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-sm font-display font-semibold flex items-center justify-center gap-2 hover:border-success hover:text-success transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>ทักแชทเพจร้าน</span>
              </button>
            </div>

            {/* Technical Specs — all values come from the back-office stock page */}
            {(product.material || product.models.length > 0 || product.qcNote) && (
              <div className="mt-8 pt-6 border-t border-dark-outline-variant">
                <h2 className="font-display text-sm font-bold text-dark-on-surface mb-4">
                  ข้อมูลทางเทคนิค
                </h2>
                <dl className="divide-y divide-dark-outline-variant/60 text-sm">
                  {product.material && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-dark-on-surface-variant shrink-0">วัสดุ</dt>
                      <dd className="text-dark-on-surface text-right">{product.material}</dd>
                    </div>
                  )}
                  {product.models.length > 0 && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-dark-on-surface-variant shrink-0">รุ่นรถที่รองรับ</dt>
                      <dd className="text-dark-on-surface text-right">{product.models.join(' · ')}</dd>
                    </div>
                  )}
                  {product.qcNote && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-dark-on-surface-variant shrink-0">หมายเหตุ</dt>
                      <dd className="text-dark-on-surface text-right">{product.qcNote}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16 pt-12 border-t border-dark-outline-variant">
          <h2 className="font-display text-2xl font-bold text-dark-on-surface mb-6">
            อะไหล่ที่แนะนำคู่กัน
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.sku} product={p} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
