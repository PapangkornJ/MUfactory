'use client';

import React, { useState } from 'react';
import {
  Search,
  Truck,
  CheckCircle2,
  Camera,
  FileCheck2,
  ChevronDown,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { FAQ_ITEMS, SHIPPING_RECORDS, ShippingRecord } from '@/lib/mufac-data';

export default function SupportShippingPage() {
  const [trackingInput, setTrackingInput] = useState('TH0128945512');
  const [result, setResult] = useState<ShippingRecord | null>(SHIPPING_RECORDS[0]);
  const [notFound, setNotFound] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const q = trackingInput.trim().toLowerCase();
    const match = SHIPPING_RECORDS.find(
      (r) => r.tracking.toLowerCase() === q || r.orderId.toLowerCase() === q
    );
    if (match) {
      setResult(match);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-10 space-y-12">
        <div className="max-w-3xl">
          <p className="font-display text-xs font-semibold tracking-wider text-accent">
            CUSTOMER SUPPORT & SHIPPING
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-dark-on-surface">
            ศูนย์บริการลูกค้าสัมพันธ์ การเคลมสินค้า และติดตามพัสดุ
          </h1>
          <p className="mt-2 text-sm text-dark-on-surface-variant">
            ตรวจสอบสถานะการจัดส่งทั้งในประเทศและต่างประเทศ รวมถึงขั้นตอนการเคลมและคำถามที่พบบ่อย
          </p>
        </div>

        {/* Tracking Box */}
        <section
          id="track"
          className="p-6 sm:p-8 rounded-xl bg-dark-surface-container border border-dark-outline-variant"
        >
          <h2 className="font-display text-xl font-bold text-dark-on-surface flex items-center gap-2 mb-4">
            <Truck className="w-5 h-5 text-dark-primary" />
            ติดตามพัสดุที่จัดส่งแล้ว & สถานะการสั่งซื้อ
          </h2>

          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-dark-on-surface-variant absolute left-3 top-3" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="กรอกเลขพัสดุ หรือเลขที่บิล (เช่น TH0128945512)"
                className="w-full h-11 pl-9 pr-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm font-mono text-dark-on-surface focus:outline-none focus:border-dark-primary"
              />
            </div>
            <button
              type="submit"
              className="h-11 px-6 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              ตรวจสอบสถานะ
            </button>
          </form>

          <div className="flex flex-wrap gap-2 text-xs text-dark-on-surface-variant mb-6">
            <span>ตัวอย่างเลขพัสดุ:</span>
            {SHIPPING_RECORDS.map((r) => (
              <button
                key={r.tracking}
                type="button"
                onClick={() => {
                  setTrackingInput(r.tracking);
                  setResult(r);
                  setNotFound(false);
                }}
                className="font-mono text-accent hover:underline"
              >
                {r.tracking}
              </button>
            ))}
          </div>

          {notFound && (
            <div className="p-4 rounded-lg bg-dark-surface border border-warning/40 text-sm text-warning">
              ไม่พบข้อมูลพัสดุที่ระบุ กรุณาตรวจสอบเลขพัสดุอีกครั้ง หรือทักแชท LINE OA (@mufactory35)
            </div>
          )}

          {result && (
            <div className="p-5 rounded-xl bg-dark-surface border border-dark-outline-variant space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono text-dark-on-surface-variant">
                    {result.orderId} · {result.courier}
                  </div>
                  <div className="font-display text-lg font-bold text-dark-on-surface mt-0.5">
                    {result.status}
                  </div>
                </div>
                <div className="text-right text-xs text-dark-on-surface-variant">
                  <div>{result.customer}</div>
                  <div className="mt-0.5">อัปเดต: {result.updatedAt}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { s: 1, label: 'รับคำสั่งซื้อ' },
                  { s: 2, label: 'แพ็ก & ส่งออก' },
                  { s: 3, label: 'อยู่ระหว่างขนส่ง' },
                  { s: 4, label: 'จัดส่งสำเร็จ' },
                ].map((step) => {
                  const done = result.step >= step.s;
                  return (
                    <div
                      key={step.s}
                      className={`p-3 rounded-lg border text-xs font-display font-semibold flex items-center gap-2 ${
                        done
                          ? 'bg-success/10 border-success/40 text-dark-on-surface'
                          : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface-variant'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${done ? 'text-success' : 'opacity-30'}`}
                      />
                      <span>{step.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Claim Steps */}
        <section>
          <h2 className="font-display text-2xl font-bold text-dark-on-surface mb-6">
            การเคลมสินค้าและการรับประกันคุณภาพ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Camera,
                step: '01. ถ่ายวิดีโอ & รูปถ่ายหลักฐาน',
                desc: 'บันทึกวิดีโอขณะแกะกล่องพัสดุและรูปจุดที่พบปัญหาให้ชัดเจน',
              },
              {
                icon: FileCheck2,
                step: '02. ส่งเรื่องแจ้งเคลม & ตรวจสิทธิ์',
                desc: 'ส่งข้อมูลพร้อมเลขที่บิลทาง LINE OA (@mufactory35) เพื่อให้ทีม QC ตรวจสอบ',
              },
              {
                icon: CheckCircle2,
                step: '03. เปลี่ยนชิ้นใหม่ / คืนเงิน 100%',
                desc: 'กรณีผลิตพลาดจากโรงงาน จัดส่งชิ้นใหม่ให้ทันทีโดยไม่มีค่าใช้จ่ายเพิ่ม',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant"
                >
                  <Icon className="w-6 h-6 text-dark-primary mb-3" />
                  <h3 className="font-display font-bold text-base text-dark-on-surface">
                    {item.step}
                  </h3>
                  <p className="mt-2 text-sm text-dark-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="font-display text-2xl font-bold text-dark-on-surface mb-6">
            คำถามที่พบบ่อย: การติดตั้งและรุ่นรถ (FAQ)
          </h2>
          <div className="divide-y divide-dark-outline-variant rounded-xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-dark-surface-container-high transition-colors"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-dark-on-surface">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-accent shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-dark-on-surface-variant leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
