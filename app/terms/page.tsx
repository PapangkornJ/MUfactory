'use client';

import React from 'react';
import { ShieldCheck, FileText, Lock } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export default function TermsPrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <p className="font-display text-xs font-semibold tracking-wider text-accent">
            TERMS, PRIVACY & PDPA
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-dark-on-surface">
            ข้อตกลงการใช้งาน นโยบายความเป็นส่วนตัว และความปลอดภัยข้อมูล
          </h1>
          <p className="mt-2 text-sm text-dark-on-surface-variant">
            ปรับปรุงล่าสุด: 19 ธันวาคม 2026 · บริษัท เสรีกรุ๊ป จำกัด (MU-FAC) และ บริษัท วีไบค์ ประเทศไทย
          </p>
        </div>

        <section className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant space-y-3">
          <h2 className="font-display text-lg font-bold text-dark-on-surface flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-success" />
            การรับรองความปลอดภัยเว็บไซต์และการคุ้มครองข้อมูล
          </h2>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed">
            เราคุ้มครองข้อมูลส่วนบุคคลและข้อมูลคำสั่งซื้อของลูกค้าทุกรายตามมาตรฐานการเข้ารหัส HTTPS และพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล (PDPA) ข้อมูลของคุณจะถูกใช้เพื่อการจัดส่งสินค้า ออกใบเสร็จรับเงิน และดูแลการรับประกันคุณภาพเท่านั้น
          </p>
        </section>

        <section className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant space-y-3">
          <h2 className="font-display text-lg font-bold text-dark-on-surface flex items-center gap-2">
            <FileText className="w-5 h-5 text-accent" />
            ข้อตกลง และเงื่อนไขการใช้งาน
          </h2>
          <ul className="space-y-2 text-sm text-dark-on-surface-variant list-disc pl-5 leading-relaxed">
            <li>ราคาสินค้าบนหน้าร้านอาจมีการปรับเปลี่ยนตามโปรโมชันหรืออัตราแลกเปลี่ยนสกุลเงินโดยไม่แจ้งล่วงหน้า</li>
            <li>คำสั่งซื้อจะได้รับการยืนยันสต็อกและยอดสุทธิเมื่อแอดมินตอบรับผ่านช่องทาง LINE OA (@mufactory35)</li>
            <li>การติดตั้งอะไหล่เบรกและช่วงล่างควรดำเนินการโดยช่างผู้ชำนาญการเพื่อความปลอดภัยในการใช้งาน</li>
            <li>สินค้าที่มีตำหนิจากการผลิตสามารถแจ้งเคลมเปลี่ยนใหม่ได้ภายในระยะเวลารับประกัน 1 ปีเต็ม</li>
          </ul>
        </section>

        <section
          id="privacy"
          className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant space-y-3"
        >
          <h2 className="font-display text-lg font-bold text-dark-on-surface flex items-center gap-2">
            <Lock className="w-5 h-5 text-dark-primary" />
            นโยบายความเป็นส่วนตัว (PDPA)
          </h2>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed">
            เราเก็บรวบรวมเฉพาะข้อมูลที่จำเป็นต่อการบริการ ได้แก่ ชื่อ-นามสกุล เบอร์โทรศัพท์ ที่อยู่จัดส่ง และประวัติคำสั่งซื้อ/ใบเสร็จ โดยไม่มีการจำหน่ายหรือส่งต่อข้อมูลส่วนบุคคลให้แก่บุคคลภายนอกที่ไม่เกี่ยวข้องกับการจัดส่งสินค้า ท่านสามารถติดต่อขอแก้ไขหรือลบข้อมูลส่วนบุคคลได้ตลอดเวลาที่ sales@mufactory35.com
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
