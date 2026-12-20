'use client';

import React from 'react';
import Link from 'next/link';
import { Factory, Award, Globe2, ArrowRight, Quote } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SmartImage } from '@/components/SmartImage';

const REVIEWS = [
  {
    name: 'ช่างเอก เรซซิ่งช็อป',
    role: 'เจ้าของอู่แต่ง · นนทบุรี',
    quote:
      'สั่งปั๊ม HP กับจาน 220 มม. ไปใส่ Lead 125 ลูกค้าหลายสิบคัน งานกัด CNC เนียนมาก ใส่ตรงรุ่นไม่ต้องรองแหวนเพิ่ม',
  },
  {
    name: 'K-Speed Motorsport',
    role: 'ตัวแทนขายส่ง · กรุงเทพมหานคร',
    quote:
      'ราคาส่งจากโรงงานชัดเจน สต็อกนิ่ง ออกบิลไว และมีอะไหล่ซ่อมบำรุงแยกชิ้นให้ตลอด ลูกค้าจบงานง่ายมาก',
  },
  {
    name: 'Manila Moto Parts PH',
    role: 'ผู้นำเข้าต่างประเทศ · ฟิลิปปินส์',
    quote:
      'We import MU-FAC 7075 CNC calipers monthly via DHL Express. Hard anodized finish holds up exceptionally well in tropical heat.',
  },
];

export default function AboutWholesalePage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-10 space-y-16">
        {/* Hero split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-display text-xs font-semibold tracking-wider text-accent">
              ABOUT & WHOLESALE · SINCE 1982
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-dark-on-surface leading-tight">
              เกี่ยวกับบริษัท วีไบค์ และโรงงานผลิตอะไหล่ CNC มาตรฐานไทย
            </h1>
            <p className="mt-4 text-sm sm:text-base text-dark-on-surface-variant leading-relaxed">
              MU-FAC (Mu-Factory) ภายใต้การผลิตของ บริษัท เสรีกรุ๊ป จำกัด ก่อตั้งตั้งแต่ปี พ.ศ. 2525 และจัดจำหน่ายอย่างเป็นทางการร่วมกับ บริษัท วีไบค์ ประเทศไทย มุ่งเน้นชิ้นงานอลูมิเนียม 7075-T6 กัดด้วยเครื่อง CNC 5 แกน ควบคุมความคลาดเคลื่อนระดับไมครอน
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 transition-colors"
              >
                <span>สมัครตัวแทน / ขอราคาส่ง</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-sm font-display font-semibold hover:border-accent transition-colors"
              >
                <span>ชมแค็ตตาล็อกสินค้า</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
            <SmartImage
              src="/images/hero-cnc-parts.jpg"
              alt="อะไหล่แต่งมอเตอร์ไซค์ CNC สีแดงและทองจากโรงงาน MU-FAC"
              className="w-full h-full object-cover min-h-[280px]"
            />
          </div>
        </section>

        {/* Key metrics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-dark-outline-variant py-10">
          <div className="flex items-start gap-4">
            <Factory className="w-6 h-6 text-dark-primary shrink-0 mt-1" />
            <div>
              <div className="font-display text-2xl font-bold tabular-nums text-dark-on-surface">
                40+ ปี
              </div>
              <div className="text-sm font-semibold mt-0.5">ประสบการณ์โรงงานผลิตในไทย</div>
              <p className="text-xs text-dark-on-surface-variant mt-1">
                เครื่องจักร CNC 5 แกน และไลน์ชุบแข็ง Hard Anodize ครบวงจร
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Award className="w-6 h-6 text-accent shrink-0 mt-1" />
            <div>
              <div className="font-display text-2xl font-bold tabular-nums text-dark-on-surface">
                ±0.02 mm
              </div>
              <div className="text-sm font-semibold mt-0.5">มาตรฐานความแม่นยำ QC</div>
              <p className="text-xs text-dark-on-surface-variant mt-1">
                ผ่านการทดสอบแรงดันน้ำมันเบรก 120 Bar ทุกชิ้นก่อนจัดส่ง
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Globe2 className="w-6 h-6 text-success shrink-0 mt-1" />
            <div>
              <div className="font-display text-2xl font-bold tabular-nums text-dark-on-surface">
                8 ประเทศ
              </div>
              <div className="text-sm font-semibold mt-0.5">ส่งออกตัวแทนขายส่งทั่วอาเซียน</div>
              <p className="text-xs text-dark-on-surface-variant mt-1">
                รองรับราคาส่งในประเทศ ราคาส่งออก และจัดส่งผ่าน DHL Express
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-dark-on-surface mb-6">
            รีวิวจากลูกค้าและอู่ช่างที่ติดตั้งจริง
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <article
                key={r.name}
                className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-5 h-5 text-accent mb-3" />
                  <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                    {r.quote}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-dark-outline-variant">
                  <div className="font-display font-bold text-sm text-dark-on-surface">
                    {r.name}
                  </div>
                  <div className="text-xs text-dark-on-surface-variant mt-0.5">{r.role}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
