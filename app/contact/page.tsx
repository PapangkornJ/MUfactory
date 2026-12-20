'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Copy, Send, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { useStore } from '@/lib/store-context';

export default function ContactUsPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('สอบถามราคาปลีก / สเปกสินค้า');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      showToast('กรุณากรอกข้อมูลติดต่อและข้อความให้ครบถ้วน');
      return;
    }
    setSent(true);
    showToast('ส่งข้อความถึงทีมงาน MU-FAC แล้ว');
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-10">
        <div className="max-w-3xl mb-10">
          <p className="font-display text-xs font-semibold tracking-wider text-accent">
            CONTACT US · MU-FAC x WEBIKE
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-dark-on-surface">
            ติดต่อเรา (MU-FAC x บริษัท วีไบค์)
          </h1>
          <p className="mt-2 text-sm text-dark-on-surface-variant">
            สอบถามข้อมูลอะไหล่แต่ง CNC สมัครตัวแทนขายส่ง หรือนัดเข้ารับสินค้าหน้าโรงงาน
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant space-y-5">
              <h2 className="font-display text-xl font-bold text-dark-on-surface">
                ช่องทางติดต่อและโรงงาน
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-dark-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-dark-on-surface">
                      โรงงาน MU-FAC (บจก. เสรีกรุ๊ป จำกัด)
                    </div>
                    <div className="text-dark-on-surface-variant mt-0.5">
                      เขตบางขุนเทียน กรุงเทพมหานคร 10150 ประเทศไทย
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-dark-primary shrink-0" />
                  <span className="tabular-nums">02-123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-dark-primary shrink-0" />
                  <span>sales@mufactory35.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent shrink-0" />
                  <span>จันทร์–เสาร์ 09:00–18:00 น.</span>
                </div>
              </div>

              <div className="pt-4 border-t border-dark-outline-variant flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-dark-on-surface-variant">LINE Official</div>
                  <div className="font-mono text-sm font-semibold text-success">@mufactory35</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof navigator !== 'undefined' && navigator.clipboard) {
                      navigator.clipboard.writeText('@mufactory35').catch(() => {});
                    }
                    showToast('คัดลอก LINE ID: @mufactory35 แล้ว');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold hover:border-success"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>คัดลอก LINE ID</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
            <h2 className="font-display text-xl font-bold text-dark-on-surface mb-5">
              ส่งข้อความติดต่อทีมงาน
            </h2>

            {sent ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-success mx-auto" />
                <h3 className="font-display text-lg font-bold text-dark-on-surface">
                  ส่งข้อความสำเร็จแล้ว
                </h3>
                <p className="text-sm text-dark-on-surface-variant">
                  ทีมงานจะตอบกลับผ่าน {contact} ภายในเวลาทำการ (จันทร์–เสาร์ 09:00–18:00 น.)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="mt-3 px-4 py-2 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold"
                >
                  ส่งข้อความใหม่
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
                      className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                      เบอร์โทรศัพท์ หรือ LINE ID / อีเมล
                    </label>
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                    หัวข้อที่ต้องการติดต่อ
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                  >
                    <option>สอบถามราคาปลีก / สเปกสินค้า</option>
                    <option>สมัครตัวแทนขายส่ง / อู่ซ่อม</option>
                    <option>สั่งซื้อส่งออกต่างประเทศ (Export)</option>
                    <option>แจ้งเคลมสินค้า / การรับประกัน</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                    รายละเอียดข้อความ
                  </label>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="ระบุรุ่นรถ รหัส SKU หรือจำนวนที่ต้องการสอบถาม..."
                    className="w-full px-3 py-2 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm hover:bg-red-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>ส่งข้อความติดต่อ</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
