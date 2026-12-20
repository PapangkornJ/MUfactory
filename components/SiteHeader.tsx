'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  Lock,
  Globe,
  Coins,
  ChevronDown,
  Phone,
  Mail,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '@/lib/store-context';
import { CURRENCY_META, CurrencyCode, I18N, LangCode } from '@/lib/mufac-data';
import { CartDrawer } from './CartDrawer';
import { AdminLoginModal } from './AdminLoginModal';
import { ToastBanner } from './ToastBanner';

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cartCount,
    setIsCartOpen,
    setIsAdminModalOpen,
    currency,
    setCurrency,
    lang,
    setLang,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [langOpen, setLangOpen] = useState(false);
  const [currOpen, setCurrOpen] = useState(false);

  const t = I18N[lang];

  const navItems = [
    { href: '/', label: t.navHome },
    { href: '/products', label: t.navProducts },
    { href: '/models', label: t.navModels },
    { href: '/warranty', label: t.navWarranty },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    setMobileOpen(false);
  };

  return (
    <>
      <div className="sticky top-0 z-40 no-print">
        {/* Utility bar — desktop */}
        <div className="hidden lg:block bg-dark-surface-container-lowest border-b border-dark-outline-variant/60 text-xs text-dark-on-surface-variant">
          <div className="max-w-[1280px] mx-auto px-6 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 whitespace-nowrap">
              <span className="font-display font-semibold tracking-wider text-dark-on-surface">
                MADE IN THAILAND
              </span>
              <span aria-hidden="true" className="text-dark-outline-variant">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-dark-primary" />
                02-123-4567
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-dark-primary" />
                sales@mufactory35.com
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-accent" />
                ส่งด่วนทั่วไทยภายใน 24 ชม.
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-success" />
                รับประกันสินค้า 1 ปีเต็ม
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setLangOpen((v) => !v);
                    setCurrOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-2 py-1 hover:text-dark-on-surface transition-colors whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{lang === 'ZH' ? '中文' : lang}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {langOpen && (
                  <div className="absolute right-0 mt-1 w-28 bg-dark-surface-container-high border border-dark-outline-variant rounded-lg shadow-xl py-1 z-50">
                    {(['TH', 'EN', 'ZH', 'ID'] as LangCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setLang(code);
                          setLangOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs hover:bg-dark-surface-bright transition-colors ${
                          lang === code ? 'text-accent font-semibold' : 'text-dark-on-surface'
                        }`}
                      >
                        {code === 'TH' ? 'ไทย (TH)' : code === 'ZH' ? '中文 (ZH)' : code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Currency Switcher */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setCurrOpen((v) => !v);
                    setLangOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-2 py-1 hover:text-dark-on-surface transition-colors whitespace-nowrap tabular-nums"
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>{CURRENCY_META[currency].label}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {currOpen && (
                  <div className="absolute right-0 mt-1 w-28 bg-dark-surface-container-high border border-dark-outline-variant rounded-lg shadow-xl py-1 z-50">
                    {(['THB', 'CNY', 'IDR', 'USD'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setCurrency(code);
                          setCurrOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs hover:bg-dark-surface-bright transition-colors tabular-nums ${
                          currency === code ? 'text-accent font-semibold' : 'text-dark-on-surface'
                        }`}
                      >
                        {CURRENCY_META[code].label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <span aria-hidden="true" className="text-dark-outline-variant">|</span>

              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-dark-on-surface hover:text-accent transition-colors whitespace-nowrap font-medium"
              >
                <Lock className="w-3.5 h-3.5 text-dark-primary" />
                <span>{t.adminPortal}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <header className="bg-dark-surface/95 backdrop-blur-md border-b border-dark-outline-variant">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
            {/* Zone 1: Brand wordmark */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="เปิดเมนู"
                className="md:hidden p-2 -ml-2 text-dark-on-surface hover:text-accent"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link
                href="/"
                className="font-display text-2xl font-bold tracking-tight text-dark-on-surface whitespace-nowrap shrink-0 flex items-center"
              >
                <span>MU</span>
                <span className="text-dark-primary">-</span>
                <span>FAC</span>
              </Link>
            </div>

            {/* Zone 2: Nav Links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-display font-semibold tracking-wide">
              {navItems.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-dark-on-surface'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-dark-primary" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Search + Cart */}
            <div className="flex items-center gap-3 shrink-0">
              <form onSubmit={handleSearch} className="hidden sm:flex items-center relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-44 lg:w-56 h-9 pl-3 pr-9 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-sm text-dark-on-surface placeholder:text-dark-on-surface-variant focus:outline-none focus:border-dark-primary transition-colors"
                />
                <button
                  type="submit"
                  aria-label="ค้นหา"
                  className="absolute right-2.5 text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-dark-primary text-dark-on-primary text-sm font-display font-semibold hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="tabular-nums">{cartCount}</span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-dark-surface-container-low border-r border-dark-outline-variant p-5 flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-dark-outline-variant">
              <span className="font-display text-lg font-bold tracking-tight">
                MU<span className="text-dark-primary">-</span>FAC MENU
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSearch} className="mt-4 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full h-10 pl-3 pr-9 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-sm text-dark-on-surface"
              />
              <button
                type="submit"
                aria-label="ค้นหา"
                className="absolute right-2.5 top-2.5 text-dark-on-surface-variant"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            <nav className="mt-5 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-display font-semibold ${
                    pathname === item.href
                      ? 'bg-dark-primary/15 text-dark-on-surface'
                      : 'text-dark-on-surface-variant hover:bg-dark-surface-container'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/cart"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-display font-semibold text-dark-on-surface-variant hover:bg-dark-surface-container"
              >
                ตะกร้าสินค้าและชำระเงิน ({cartCount})
              </Link>
              <Link
                href="/support"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm text-dark-on-surface-variant hover:bg-dark-surface-container"
              >
                ติดตามพัสดุ & บริการลูกค้า
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm text-dark-on-surface-variant hover:bg-dark-surface-container"
              >
                เกี่ยวกับเรา & ราคาส่ง
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm text-dark-on-surface-variant hover:bg-dark-surface-container"
              >
                ติดต่อเรา
              </Link>
            </nav>

            <div className="mt-auto pt-4 border-t border-dark-outline-variant space-y-3">
              <div className="flex items-center justify-between gap-2">
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as LangCode)}
                  className="flex-1 h-9 px-2 rounded bg-dark-surface-container border border-dark-outline-variant text-xs text-dark-on-surface"
                >
                  <option value="TH">TH</option>
                  <option value="EN">EN</option>
                  <option value="ZH">中文</option>
                  <option value="ID">ID</option>
                </select>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="flex-1 h-9 px-2 rounded bg-dark-surface-container border border-dark-outline-variant text-xs text-dark-on-surface"
                >
                  <option value="THB">฿ THB</option>
                  <option value="CNY">¥ CNY</option>
                  <option value="IDR">Rp IDR</option>
                  <option value="USD">$ USD</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsAdminModalOpen(true);
                }}
                className="w-full h-10 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-sm font-display font-semibold flex items-center justify-center gap-2 hover:border-dark-primary transition-colors"
              >
                <Lock className="w-4 h-4 text-dark-primary" />
                เข้าสู่ระบบหลังบ้าน (Admin)
              </button>
            </div>
          </div>
        </div>
      )}

      <CartDrawer />
      <AdminLoginModal />
      <ToastBanner />
    </>
  );
}
