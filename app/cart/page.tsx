'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ShoppingBag,
  ChevronRight,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  Copy,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SmartImage } from '@/components/SmartImage';
import { useStore } from '@/lib/store-context';
import { formatCurrency } from '@/lib/mufac-data';

export default function CartCheckoutPage() {
  const {
    cart,
    products,
    currency,
    getEffectivePrice,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    showToast,
  } = useStore();

  const [name, setName] = useState('คุณกิตติศักดิ์ วงศ์สุวรรณ');
  const [phone, setPhone] = useState('089-512-3344');
  const [address, setAddress] = useState('99/124 หมู่บ้านเรซซิ่งวิลล์ ถ.พระราม 2 แขวงแสมดำ เขตบางขุนเทียน');
  const [province, setProvince] = useState('กรุงเทพมหานคร 10150');
  const [note, setNote] = useState('Honda Lead 125 สีแดง-ดำ');
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);

  const shippingFee = cartSubtotal >= 1500 || cart.length === 0 ? 0 : 60;
  const grandTotal = cartSubtotal + shippingFee;

  const handleCopyLineOrder = () => {
    const orderId = `ORD-2026-${String(Math.floor(1000 + Math.random() * 8999))}`;
    const itemLines = cart
      .map((item) => {
        const p = products.find((x) => x.sku === item.sku);
        if (!p) return '';
        const unit = getEffectivePrice(p);
        return `• ${p.name} (${p.sku}) x${item.qty} = ${formatCurrency(unit * item.qty, currency)}`;
      })
      .filter(Boolean)
      .join('\n');

    const summary = [
      `[คำสั่งซื้อ MU-FAC #${orderId}]`,
      itemLines,
      `ค่าจัดส่ง: ${shippingFee === 0 ? 'ฟรี' : formatCurrency(shippingFee, currency)}`,
      `ยอดรวมสุทธิ: ${formatCurrency(grandTotal, currency)}`,
      `ผู้รับ: ${name} (${phone})`,
      `ที่อยู่: ${address} ${province}`,
      note ? `หมายเหตุ: ${note}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopiedOrderId(orderId);
    showToast(`คัดลอกรายการสั่งซื้อ #${orderId} แล้ว`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs text-dark-on-surface-variant hover:text-dark-on-surface mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>เลือกสินค้าเพิ่ม</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-display text-xs font-semibold tracking-wider text-accent flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5" />
              CART & LINE ORDER
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-dark-on-surface">
              ตะกร้าสินค้าและสรุปรายการสั่งซื้อ
            </h1>
            <p className="mt-1 text-sm text-dark-on-surface-variant">
              ตรวจสอบรายการอะไหล่ กรอกข้อมูลผู้รับ แล้วส่งรายการเพื่อสั่งซื้อและชำระเงินผ่าน LINE OA (@mufactory35)
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-display font-semibold">
            <span className="text-accent">1. ตะกร้าสินค้า</span>
            <ChevronRight className="w-3.5 h-3.5 text-dark-outline" />
            <span className="text-dark-on-surface">2. ข้อมูลจัดส่ง</span>
            <ChevronRight className="w-3.5 h-3.5 text-dark-outline" />
            <span className="text-success">3. สั่งซื้อทาง LINE</span>
          </div>
        </div>

        {copiedOrderId && (
          <div className="mb-6 p-4 rounded-xl bg-success/10 border border-success/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-display font-bold text-dark-on-surface">
                  คัดลอกรายการสั่งซื้อ #{copiedOrderId} แล้ว
                </div>
                <p className="text-xs text-dark-on-surface-variant mt-0.5">
                  กรุณากดวางข้อความในแชท LINE OA (@mufactory35) เพื่อยืนยันสต็อกและชำระเงินกับแอดมิน
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => showToast('LINE OA ID: @mufactory35 — พร้อมวางข้อความสั่งซื้อ')}
              className="px-4 py-2 rounded-lg bg-success text-on-success font-display font-bold text-xs whitespace-nowrap"
            >
              เปิดแชท LINE OA
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Items + Shipping form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Cart items */}
            <section className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-bold text-dark-on-surface">
                  รายการสินค้าในตะกร้า
                </h2>
                <span className="text-xs text-dark-on-surface-variant tabular-nums">
                  {cart.length} รายการ
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="py-10 text-center text-sm text-dark-on-surface-variant">
                  ตะกร้าสินค้าของคุณยังว่างอยู่
                  <div className="mt-3">
                    <Link
                      href="/products"
                      className="inline-block px-4 py-2 rounded-lg bg-dark-primary text-dark-on-primary text-xs font-display font-semibold"
                    >
                      เลือกชมสินค้า
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-dark-outline-variant">
                  {cart.map((item) => {
                    const product = products.find((p) => p.sku === item.sku);
                    if (!product) return null;
                    const unitPrice = getEffectivePrice(product);
                    return (
                      <div key={item.sku} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                        <SmartImage
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-20 rounded-lg object-cover shrink-0 bg-dark-surface"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] font-mono text-dark-on-surface-variant">
                            SKU: {product.sku}
                          </div>
                          <div className="font-display font-semibold text-base text-dark-on-surface">
                            {product.name}
                          </div>
                          <div className="text-xs text-dark-on-surface-variant mt-0.5">
                            {product.models.length > 0 && <>รุ่น: {product.models.join(' · ')}</>}
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center border border-dark-outline-variant rounded-lg bg-dark-surface">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.sku, -1)}
                                className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-mono tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.sku, 1)}
                                className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="font-mono font-semibold text-accent tabular-nums">
                                {formatCurrency(unitPrice * item.qty, currency)}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.sku)}
                                aria-label="ลบสินค้า"
                                className="text-dark-on-surface-variant hover:text-dark-error"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Shipping Details */}
            <section className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
              <h2 className="font-display text-lg font-bold text-dark-on-surface flex items-center gap-2 mb-5">
                <Truck className="w-5 h-5 text-accent" />
                ข้อมูลผู้รับและที่อยู่จัดส่ง
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                    ชื่อ-นามสกุลผู้รับ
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
                    เบอร์โทรศัพท์ติดต่อ
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary tabular-nums"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                    ที่อยู่จัดส่ง (บ้านเลขที่ / ซอย / ถนน / แขวง-ตำบล)
                  </label>
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                    จังหวัด / รหัสไปรษณีย์
                  </label>
                  <input
                    type="text"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                    หมายเหตุถึงร้าน (เช่น รุ่นรถ / สีหมุด)
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right: Summary & LINE OA Checkout */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <section className="p-6 rounded-xl bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-dark-outline-variant">
                <div>
                  <div className="text-[11px] font-display tracking-wider text-success">
                    LINE OFFICIAL ACCOUNT
                  </div>
                  <div className="font-display text-xl font-bold text-dark-on-surface mt-0.5">
                    @mufactory35
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof navigator !== 'undefined' && navigator.clipboard) {
                      navigator.clipboard.writeText('@mufactory35').catch(() => {});
                    }
                    showToast('คัดลอก LINE ID: @mufactory35 แล้ว');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-xs font-display font-semibold hover:border-success"
                >
                  <Copy className="w-3.5 h-3.5" />
                  คัดลอก LINE ID
                </button>
              </div>

              <ul className="py-4 space-y-2.5 text-xs text-dark-on-surface-variant">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  <span>กดปุ่มด้านล่างเพื่อคัดลอกรายการสินค้าและที่อยู่จัดส่งอัตโนมัติ</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  <span>ส่งข้อความในแชท LINE ให้แอดมินเช็กสต็อกและสรุปยอดโอน</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  <span>ชำระเงินและแจ้งสลิปในแชท LINE ได้ทันที (ตอบไวภายใน 5 นาที)</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-dark-outline-variant space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-dark-on-surface-variant">ยอดรวมค่าสินค้า</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(cartSubtotal, currency)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-on-surface-variant">ค่าจัดส่ง (ฟรีเมื่อครบ ฿1,500)</span>
                  <span className="font-mono text-success tabular-nums">
                    {shippingFee === 0 ? 'ฟรี' : formatCurrency(shippingFee, currency)}
                  </span>
                </div>
                <div className="pt-3 border-t border-dark-outline-variant flex justify-between items-baseline">
                  <span className="font-display font-bold">ยอดรวมโดยประมาณ</span>
                  <span className="font-display text-2xl font-bold text-accent tabular-nums">
                    {formatCurrency(grandTotal, currency)}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={handleCopyLineOrder}
                  className="w-full h-11 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-700 disabled:opacity-50 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span>คัดลอกรายการและสั่งซื้อทาง LINE</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast('เปิดช่องทางสั่งซื้อ LINE OA: @mufactory35')}
                  className="w-full h-11 rounded-lg bg-success text-on-success font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>เปิดแชท LINE OA (@mufactory35)</span>
                </button>
              </div>

              <p className="mt-4 text-center text-[11px] text-dark-on-surface-variant">
                รับประกันสินค้าแท้จากโรงงาน MU-FAC 1 ปีเต็ม · ส่งด่วนตัดรอบ 15:00 น.
              </p>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
