'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Package,
  Factory,
  ShieldCheck,
  Truck,
  Copy,
  MessageCircle,
  ShoppingBag,
  Store,
  PlayCircle,
  X,
  Plus,
  Minus,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductCard } from '@/components/ProductCard';
import { SmartImage } from '@/components/SmartImage';
import { useStore } from '@/lib/store-context';
import { Product, formatCurrency, I18N } from '@/lib/mufac-data';

const TICKER_ITEMS = [
  'CNC 5-AXIS 7075-T6 ALUMINUM',
  'HARD ANODIZED FINISH',
  'LEAD 125 / GIORNO+ / PCX 160 / WAVE 125i',
  'MADE IN THAILAND SINCE 1982',
  '1-YEAR FACTORY WARRANTY',
  'DIRECT FITMENT 100%',
];

const MODEL_CARDS = [
  {
    title: 'Honda Lead 125 / Giorno+',
    count: '24 รายการ',
    desc: 'จานเบรก CNC 220 มม., ปั๊มแมลงสาบ, ปั๊ม HP CNC 5 แกน',
    href: '/products?model=Lead+125',
  },
  {
    title: 'Honda PCX 160 / Wave 125i',
    count: '18 รายการ',
    desc: 'ปั๊มค้างคาว Series 7, ฝาปิดปั๊ม 2-Tone ไดร์สี',
    href: '/products?model=PCX+160',
  },
  {
    title: 'Yamaha Mio / Fino',
    count: '16 รายการ',
    desc: 'ฝาปิดปั๊มเดิม 2-Tone, ชุดบูทไมล์ + บูทล้อ CNC',
    href: '/products?model=Mio',
  },
  {
    title: 'ดูอะไหล่ทุกรุ่นรถ',
    count: '88 รายการ',
    desc: 'รวมอะไหล่แต่ง CNC ตรงรุ่น Honda และ Yamaha',
    href: '/models',
  },
];

export default function StorefrontPage() {
  const {
    products,
    currency,
    lang,
    totalInventoryUnits,
    getEffectivePrice,
    addToCart,
    showToast,
  } = useStore();
  const [modelTab, setModelTab] = useState<'all' | 'lead' | 'pcx' | 'mio'>('all');
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [qvQty, setQvQty] = useState(1);

  const t = I18N[lang];

  const filteredProducts = useMemo(() => {
    if (modelTab === 'all') return products.slice(0, 4);
    if (modelTab === 'lead') {
      return products.filter(
        (p) => p.models.some((m) => m.includes('Lead') || m.includes('Giorno'))
      );
    }
    if (modelTab === 'pcx') {
      return products.filter(
        (p) => p.models.some((m) => m.includes('PCX') || m.includes('Wave'))
      );
    }
    return products.filter((p) => p.models.some((m) => m.includes('Mio') || m.includes('Fino')));
  }, [products, modelTab]);

  const handleCopyLine = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('@mufactory35').catch(() => {});
    }
    showToast('คัดลอก LINE ID: @mufactory35 แล้ว');
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-dark-outline-variant">
          <div className="absolute inset-0">
            <SmartImage
              src="/images/hero-cnc-parts.jpg"
              alt="อะไหล่แต่งมอเตอร์ไซค์ CNC สีแดงและทองจาก MU-FAC"
              className="w-full h-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/90 to-dark-surface/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface/40" />
          </div>

          <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-16 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="font-display text-xs font-semibold tracking-widest text-accent">
                {t.heroTag}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight text-dark-on-surface">
                {t.heroTitle}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-dark-on-surface-variant leading-relaxed max-w-xl">
                {t.heroSubtitle}
              </p>

              {/* Live stock metric inline */}
              <div className="mt-6 inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-dark-surface-container/90 border border-dark-outline-variant">
                <Package className="w-4 h-4 text-accent" />
                <span className="text-xs text-dark-on-surface-variant">
                  จำนวนอะไหล่ทั้งหมดปัจจุบัน
                </span>
                <span className="font-display font-bold text-lg text-accent tabular-nums">
                  {totalInventoryUnits.toLocaleString('en-US')}
                </span>
                <span className="text-xs text-dark-on-surface-variant">ชิ้น</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  <span>{t.heroCtaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/models"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-dark-surface-container-high/90 border border-dark-outline-variant text-dark-on-surface font-display font-semibold text-sm hover:border-accent transition-colors whitespace-nowrap"
                >
                  <span>{t.heroCtaSecondary}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Racing Ticker Band */}
        <div className="bg-dark-primary text-dark-on-primary overflow-hidden border-b border-red-900/60 select-none">
          <div className="animate-mufac-ticker py-2.5 text-xs font-display font-bold tracking-widest">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center whitespace-nowrap">
                <span className="mx-5">{item}</span>
                <span aria-hidden="true" className="text-accent">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Popular Models */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
                รุ่นรถยอดนิยม MU-FAC
              </h2>
              <p className="mt-1 text-sm text-dark-on-surface-variant">
                อะไหล่ CNC 5 แกน ตรงรุ่น ใส่ได้พอดี 100%
              </p>
            </div>
            <Link
              href="/models"
              className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-accent hover:underline whitespace-nowrap"
            >
              <span>ดูรุ่นรถทั้งหมด</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MODEL_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group p-5 rounded-xl bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-dark-on-surface-variant">
                    <span>{card.count}</span>
                    <ArrowRight className="w-4 h-4 text-dark-on-surface-variant group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-dark-on-surface group-hover:text-accent transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-dark-on-surface-variant leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
                สินค้ายอดนิยมจาก MU-FAC
              </h2>
              <p className="mt-1 text-sm text-dark-on-surface-variant tabular-nums">
                แสดงอะไหล่แท้โรงงานพร้อมส่ง {filteredProducts.length} รายการ · จำนวนสินค้าทั้งหมด {totalInventoryUnits} ชิ้น
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant">
              {[
                { key: 'all', label: 'ทุกรุ่น' },
                { key: 'lead', label: 'Lead 125 / Giorno+' },
                { key: 'pcx', label: 'PCX 160 / Wave' },
                { key: 'mio', label: 'Mio / Fino' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setModelTab(tab.key as 'all' | 'lead' | 'pcx' | 'mio')}
                  className={`px-3 py-1.5 rounded-md text-xs font-display font-semibold transition-colors whitespace-nowrap ${
                    modelTab === tab.key
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.sku}
                product={product}
                onQuickView={(p) => {
                  setQvQty(1);
                  setQuickView(p);
                }}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-sm font-display font-semibold text-dark-on-surface hover:border-accent transition-colors"
            >
              <span>ดูสินค้าทั้งหมด ({products.length} รายการ)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Factory Trust Strip */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-dark-outline-variant py-10">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-dark-primary shrink-0">
                <Factory className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-dark-on-surface">
                  โรงงานผลิตในไทย ตั้งแต่ พ.ศ. 2525
                </h3>
                <p className="mt-1 text-xs text-dark-on-surface-variant leading-relaxed">
                  ควบคุมการผลิตโดย บจก. เสรีกรุ๊ป ด้วยเครื่อง CNC 5 แกน มาตรฐานเดียวกับอะไหล่ส่งออกต่างประเทศ
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-accent shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-dark-on-surface">
                  อลูมิเนียมซีรี่ย์ 7 ฮาร์ดอโนไดซ์
                </h3>
                <p className="mt-1 text-xs text-dark-on-surface-variant leading-relaxed">
                  ชุบแข็งทนความร้อนสูง สีไม่ซีดจาง พร้อมการรับประกันคุณภาพจากโรงงาน 1 ปีเต็ม
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-success shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-dark-on-surface">
                  ส่งด่วนทั่วประเทศ
                </h3>
                <p className="mt-1 text-xs text-dark-on-surface-variant leading-relaxed">
                  ตัดรอบส่งทุกวัน 15:00 น. มีบริการเก็บเงินปลายทางและส่งออกต่างประเทศผ่าน DHL Express
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Official Channels */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-16">
          <div className="max-w-2xl mb-8">
            <p className="font-display text-xs font-semibold tracking-wider text-accent">
              ติดต่อสอบถาม & สั่งซื้อ
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-dark-on-surface">
              ช่องทางติดต่อและสั่งซื้อ Official ของ MU-FAC
            </h2>
            <p className="mt-2 text-sm text-dark-on-surface-variant">
              สอบถามสเปกอะไหล่ เช็กรุ่นรถที่ใส่ได้ หรือสั่งซื้อผ่านแชทโรงงานและมาร์เก็ตเพลสทางการ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col justify-between">
              <div>
                <div className="text-xs font-display tracking-wider text-dark-on-surface-variant">
                  FACEBOOK PAGE
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-dark-on-surface">
                  MU-FAC (Mufactory35)
                </h3>
                <p className="mt-2 text-sm text-dark-on-surface-variant">
                  อัปเดตสินค้าใหม่ รีวิวงาน CNC และโปรโมชันอะไหล่แต่ง CNC จากโรงงานโดยตรง
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-dark-on-surface-variant">
                  fb.com/Mufactory35
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold hover:border-dark-primary transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>ทักแชท Facebook</span>
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col justify-between">
              <div>
                <div className="text-xs font-display tracking-wider text-success">
                  LINE OFFICIAL
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-dark-on-surface">
                  LINE ID: @mufactory35
                </h3>
                <p className="mt-2 text-sm text-dark-on-surface-variant">
                  เช็กสต็อกด่วน สั่งซื้ออะไหล่ปลีก–ส่ง และส่งสลิปโอนเงินพร้อมออกบิลทันที
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-accent">@mufactory35</span>
                <button
                  type="button"
                  onClick={handleCopyLine}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-dark-primary text-dark-on-primary text-xs font-display font-semibold hover:bg-red-700 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>คัดลอก LINE ID</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: 'SHOPEE OFFICIAL', sub: 'Shopee: MU-FAC Official', icon: ShoppingBag },
              { title: 'LAZADA OFFICIAL', sub: 'Lazada: MU-FAC Thailand', icon: Store },
              { title: 'TIKTOK SHOP', sub: 'TikTok: @mufactory35', icon: PlayCircle },
            ].map((mp) => {
              const Icon = mp.icon;
              return (
                <Link
                  key={mp.title}
                  href="/products"
                  className="p-4 rounded-xl bg-dark-surface-container border border-dark-outline-variant hover:border-accent transition-colors flex items-center gap-3"
                >
                  <Icon className="w-5 h-5 text-accent shrink-0" />
                  <div>
                    <div className="text-[11px] font-display text-dark-on-surface-variant">
                      {mp.title}
                    </div>
                    <div className="text-sm font-semibold text-dark-on-surface">{mp.sub}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quick View Modal */}
      {quickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setQuickView(null)}
          />
          <div className="relative w-full max-w-2xl bg-dark-surface-container border border-dark-outline-variant rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-[4/3] md:aspect-auto bg-dark-surface-container-low">
              <SmartImage
                src={quickView.image}
                alt={quickView.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-mono text-dark-on-surface-variant">
                  SKU: {quickView.sku}
                </span>
                <button
                  type="button"
                  onClick={() => setQuickView(null)}
                  className="p-1 text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-dark-on-surface">
                {quickView.name}
              </h3>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-accent tabular-nums">
                  {formatCurrency(getEffectivePrice(quickView), currency)}
                </span>
                <span className="text-xs text-success">คงเหลือ {quickView.stock} ชิ้น</span>
              </div>
              <dl className="mt-4 space-y-2 text-xs border-t border-dark-outline-variant pt-4">
                <div>
                  <dt className="text-dark-on-surface-variant">วัสดุ</dt>
                  <dd className="text-dark-on-surface mt-0.5">{quickView.material || '-'}</dd>
                </div>
                <div>
                  <dt className="text-dark-on-surface-variant">รุ่นรถที่รองรับ</dt>
                  <dd className="text-dark-on-surface mt-0.5">{quickView.models.join(' · ') || '-'}</dd>
                </div>
                {quickView.qcNote && (
                  <div>
                    <dt className="text-dark-on-surface-variant">หมายเหตุ</dt>
                    <dd className="text-dark-on-surface mt-0.5">{quickView.qcNote}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-auto pt-5 flex items-center gap-3">
                <div className="inline-flex items-center border border-dark-outline-variant rounded-lg bg-dark-surface h-10">
                  <button
                    type="button"
                    onClick={() => setQvQty((q) => Math.max(1, q - 1))}
                    className="px-2.5 h-full text-dark-on-surface-variant hover:text-dark-on-surface"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-mono tabular-nums">{qvQty}</span>
                  <button
                    type="button"
                    onClick={() => setQvQty((q) => Math.min(quickView.stock || 99, q + 1))}
                    className="px-2.5 h-full text-dark-on-surface-variant hover:text-dark-on-surface"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickView.sku, qvQty);
                    setQuickView(null);
                  }}
                  className="flex-1 h-10 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 transition-colors"
                >
                  เพิ่มลงตะกร้า
                </button>
              </div>
              <Link
                href={`/products/${quickView.sku}`}
                className="mt-3 text-center text-xs text-accent hover:underline"
              >
                ดูรายละเอียดทางเทคนิคทั้งหมด
              </Link>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
