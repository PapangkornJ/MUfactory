'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Wrench } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MOTORCYCLE_MODELS } from '@/lib/mufac-data';

export default function ModelsPage() {
  const [brand, setBrand] = useState<'all' | 'Honda' | 'Yamaha'>('all');

  const visibleModels =
    brand === 'all'
      ? MOTORCYCLE_MODELS
      : MOTORCYCLE_MODELS.filter((m) => m.brand === brand);

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-10">
        <div className="max-w-3xl mb-8">
          <p className="font-display text-xs font-semibold tracking-wider text-accent">
            FITMENT GUIDE · ตรงรุ่น 100%
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-dark-on-surface">
            รุ่นรถที่รองรับอะไหล่ MU-FAC
          </h1>
          <p className="mt-2 text-sm text-dark-on-surface-variant leading-relaxed">
            ตรวจสอบความเข้ากันได้ของชุดเบรก CNC 5 แกน ขาจับปั๊มตรงรุ่น ชุดชามข้าง และโช้คหลังสำหรับ Honda และ Yamaha
          </p>
        </div>

        {/* Brand Filter */}
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant mb-8">
          {[
            { key: 'all', label: `ทุกยี่ห้อ (${MOTORCYCLE_MODELS.length} รุ่น)` },
            { key: 'Honda', label: 'Honda' },
            { key: 'Yamaha', label: 'Yamaha' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setBrand(tab.key as 'all' | 'Honda' | 'Yamaha')}
              className={`px-4 py-2 rounded-md text-xs font-display font-semibold transition-colors whitespace-nowrap ${
                brand === tab.key
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleModels.map((model) => (
            <article
              key={model.id}
              className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-dark-on-surface-variant">
                  <span className="font-display font-semibold text-accent">{model.segment}</span>
                  <span className="tabular-nums">{model.itemCount} รายการ</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-dark-on-surface">
                  {model.name}
                </h2>
                <p className="mt-2 text-sm text-dark-on-surface-variant leading-relaxed">
                  {model.desc}
                </p>

                <div className="mt-4 pt-4 border-t border-dark-outline-variant space-y-1.5 text-xs text-dark-on-surface-variant">
                  <div className="flex items-center justify-between">
                    <span>สเปกจานเบรกมาตรฐาน</span>
                    <span className="font-mono text-dark-on-surface">{model.discSpec}</span>
                  </div>
                  <div className="flex items-start gap-2 pt-1">
                    <Wrench className="w-3.5 h-3.5 text-dark-primary mt-0.5 shrink-0" />
                    <span>{model.highlights.join(' · ')}</span>
                  </div>
                </div>
              </div>

              <Link
                href={`/products?model=${encodeURIComponent(model.filterKey)}`}
                className="mt-6 h-10 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant hover:border-accent hover:text-accent text-xs font-display font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>ดูสินค้าตรงรุ่น</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
