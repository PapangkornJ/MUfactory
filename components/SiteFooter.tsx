'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, Clock, Copy } from 'lucide-react';
import { useStore } from '@/lib/store-context';

export function SiteFooter() {
  const { showToast, setIsAdminModalOpen } = useStore();

  const handleCopyLine = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('@mufactory35').catch(() => {});
    }
    showToast('คัดลอก LINE ID: @mufactory35 แล้ว');
  };

  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant mt-20 no-print">
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-bold">
              <span>
                MU<span className="text-dark-primary">-</span>FAC
              </span>
              <span aria-hidden="true" className="text-dark-outline-variant font-normal">
                ·
              </span>
              <span className="text-sm font-semibold text-dark-on-surface-variant">
                บริษัท วีไบค์
              </span>
            </div>
            <p className="mt-3 text-sm text-dark-on-surface-variant leading-relaxed">
              MU-FAC (Mu-Factory) อะไหล่แต่งมอเตอร์ไซค์ CNC คุณภาพสูง จัดจำหน่ายร่วมกับ บริษัท วีไบค์ ประเทศไทย
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-dark-on-surface-variant">
              <div>Facebook: Mufactory35</div>
              <button
                type="button"
                onClick={handleCopyLine}
                className="inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                <span>LINE OA: @mufactory35</span>
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-display text-sm font-semibold text-dark-on-surface mb-4">
              เกี่ยวกับเรา
            </h3>
            <ul className="space-y-2.5 text-sm text-dark-on-surface-variant">
              <li>
                <Link href="/about" className="hover:text-dark-on-surface transition-colors">
                  เกี่ยวกับเรา & โรงงาน
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-dark-on-surface transition-colors">
                  ติดต่อเรา
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-dark-on-surface transition-colors">
                  ข้อกำหนดและเงื่อนไข
                </Link>
              </li>
              <li>
                <Link href="/terms#privacy" className="hover:text-dark-on-surface transition-colors">
                  นโยบายความเป็นส่วนตัว (PDPA)
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-display text-sm font-semibold text-dark-on-surface mb-4">
              บริการลูกค้า
            </h3>
            <ul className="space-y-2.5 text-sm text-dark-on-surface-variant">
              <li>
                <Link href="/support" className="hover:text-dark-on-surface transition-colors">
                  การจัดส่งสินค้า & คำถามที่พบบ่อย
                </Link>
              </li>
              <li>
                <Link href="/support#track" className="hover:text-dark-on-surface transition-colors">
                  เช็คสถานะการจัดส่ง
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-dark-on-surface transition-colors">
                  การรับประกันสินค้า 1 ปี
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsAdminModalOpen(true)}
                  className="hover:text-accent transition-colors text-left"
                >
                  ระบบจัดการหลังบ้าน (Admin)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-dark-on-surface mb-4">
              MADE IN THAILAND · SINCE 1982
            </h3>
            <ul className="space-y-2.5 text-sm text-dark-on-surface-variant">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-dark-primary shrink-0" />
                <span className="tabular-nums">02-123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-dark-primary shrink-0" />
                <span>sales@mufactory35.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span>จันทร์–เสาร์ 09:00–18:00 น.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-dark-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-dark-on-surface-variant">
          <span>© 2026 MU-FAC (MU-FACTORY) · บริษัท วีไบค์ · MADE IN THAILAND</span>
          <span className="font-display tracking-wider text-dark-on-surface-variant/80">
            BEST PRICE · HIGH QUALITY PRODUCT
          </span>
        </div>
      </div>
    </footer>
  );
}
