'use client';

import React, { useState } from 'react';
import { ShieldCheck, RefreshCw, Wrench, CheckCircle2, MessageCircle } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { useStore } from '@/lib/store-context';

export default function WarrantyPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [model, setModel] = useState('Honda Lead 125');
  const [detail, setDetail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !orderRef.trim()) {
      showToast('กรุณากรอกชื่อ เบอร์โทร และเลขที่บิลให้ครบถ้วน');
      return;
    }
    setSubmitted(true);
    showToast('ส่งเรื่องลงทะเบียน / แจ้งเคลมเรียบร้อยแล้ว');
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-10">
        <div className="max-w-3xl mb-10">
          <p className="font-display text-xs font-semibold tracking-wider text-success">
            FACTORY WARRANTY · รับประกันจากโรงงาน MU-FAC
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-dark-on-surface">
            การรับประกันสินค้าแท้ MU-FAC
          </h1>
          <p className="mt-2 text-sm text-dark-on-surface-variant leading-relaxed">
            มั่นใจทุกชิ้นงาน CNC 5 แกน ผลิตโดย บจก. เสรีกรุ๊ป จำกัด พร้อมการดูแลหลังการขายและอะไหล่ซ่อมบำรุงครบทุกชิ้น
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: ShieldCheck,
              title: 'รับประกันคุณภาพ 1 ปีเต็ม',
              desc: 'ครอบคลุมความผิดพลาดจากกระบวนการผลิต การรั่วซึมของซีลปั๊ม และการลอกของงานชุบ Hard Anodized',
            },
            {
              icon: RefreshCw,
              title: 'เปลี่ยนใหม่ทันทีกรณีผลิตพลาด',
              desc: 'หากพบสินค้ามีตำหนิจากการผลิตก่อนติดตั้ง โรงงานเปลี่ยนชิ้นใหม่ให้ฟรีพร้อมออกค่าจัดส่งให้ทั้งหมด',
            },
            {
              icon: Wrench,
              title: 'มีอะไหล่ซ่อมบำรุงครบทุกชิ้น',
              desc: 'จำหน่ายแยกชิ้นครบทั้งชุดซีล ลูกสูบ บูทล้อ น็อตไทเทเนียม และจานเบรกซ่อมบำรุงระยะยาว',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant"
              >
                <Icon className="w-6 h-6 text-accent mb-3" />
                <h2 className="font-display text-lg font-bold text-dark-on-surface">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-dark-on-surface-variant leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Registration / Claim form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <h2 className="font-display text-xl font-bold text-dark-on-surface mb-5">
              แจ้งเคลมสินค้า / ลงทะเบียนรับประกัน
            </h2>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-success mx-auto" />
                <h3 className="font-display text-lg font-bold text-dark-on-surface">
                  ได้รับข้อมูลเรียบร้อยแล้ว
                </h3>
                <p className="text-sm text-dark-on-surface-variant">
                  ทีมวิศวกร QC และแอดมิน MU-FAC จะตรวจสอบและติดต่อกลับทางโทรศัพท์ {phone} ภายใน 24 ชม.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold"
                >
                  แจ้งรายการอื่นเพิ่มเติม
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                      ชื่อ-นามสกุล / ชื่อร้านค้า
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="เช่น คุณสมชาย ใจดี"
                      className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                      เบอร์โทรศัพท์
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08X-XXX-XXXX"
                      className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                      เลขที่บิล / รหัสคำสั่งซื้อ
                    </label>
                    <input
                      type="text"
                      value={orderRef}
                      onChange={(e) => setOrderRef(e.target.value)}
                      placeholder="เช่น INV-202612-0048"
                      className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm font-mono text-dark-on-surface focus:outline-none focus:border-dark-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                      รุ่นรถที่ติดตั้ง
                    </label>
                    <input
                      type="text"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                    รายละเอียดสินค้าหรืออาการที่พบ
                  </label>
                  <textarea
                    rows={4}
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder="ระบุรหัส SKU และลักษณะอาการเพื่อความรวดเร็วในการตรวจสอบ"
                    className="w-full px-3 py-2 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="h-11 px-6 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 transition-colors"
                >
                  ส่งข้อมูลรับประกัน / แจ้งเคลม
                </button>
              </form>
            )}
          </div>

          {/* Terms & Fast Line Claim */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
              <h2 className="font-display text-lg font-bold text-dark-on-surface mb-3">
                เงื่อนไขการรับประกัน
              </h2>
              <ul className="space-y-2.5 text-sm text-dark-on-surface-variant list-disc pl-5">
                <li>สินค้าต้องมีใบเสร็จรับเงินหรือหลักฐานคำสั่งซื้อจาก MU-FAC หรือตัวแทนจำหน่ายทางการ</li>
                <li>ไม่ครอบคลุมความเสียหายจากการติดตั้งผิดวิธี ดัดแปลงชิ้นส่วน หรืออุบัติเหตุจากการขับขี่</li>
                <li>สีชุบ Hard Anodized ไม่ครอบคลุมการใช้น้ำยาล้างคราบกรดรุนแรง</li>
                <li>แนะนำถ่ายวิดีโอขณะแกะกล่องสินค้าเพื่อความรวดเร็วกรณีเคลมขนส่ง</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
              <h3 className="font-display text-lg font-bold text-dark-on-surface">
                ติดต่อเคลมด่วนทาง LINE OA
              </h3>
              <p className="mt-2 text-sm text-dark-on-surface-variant">
                ส่งรูปถ่าย/วิดีโออาการสินค้าให้แอดมินประเมินสิทธิ์รับประกันได้ทันที จันทร์–เสาร์ 09:00–18:00 น.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText('@mufactory35').catch(() => {});
                  }
                  showToast('คัดลอก LINE ID: @mufactory35 สำหรับแจ้งเคลมแล้ว');
                }}
                className="mt-4 w-full h-11 rounded-lg bg-success text-on-success font-display font-bold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>คัดลอก LINE: @mufactory35</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
