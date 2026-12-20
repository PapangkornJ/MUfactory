'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Package,
  BarChart3,
  Receipt,
  History,
  Store,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store-context';
import { ToastBanner } from './ToastBanner';

const ADMIN_LINKS = [
  { href: '/admin/inventory', label: 'จัดการสต็อกสินค้า', icon: Package },
  { href: '/admin/analytics', label: 'วิเคราะห์ยอดขาย', icon: BarChart3 },
  { href: '/admin/billing', label: 'ออกบิล / ใบเสร็จ', icon: Receipt },
  { href: '/admin/bills', label: 'ประวัติบิลลูกค้า', icon: History },
];

export function AdminShell({
  sectionLabel,
  children,
}: {
  sectionLabel: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { logoutAdmin } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface flex flex-col">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 bg-dark-surface-container-lowest border-b border-dark-outline-variant no-print">
        <div className="px-4 lg:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              href="/admin/inventory"
              className="font-display font-bold text-base tracking-tight whitespace-nowrap shrink-0"
            >
              MU<span className="text-dark-primary">-</span>FAC ADMIN
            </Link>
            <span aria-hidden="true" className="text-dark-outline-variant hidden sm:inline">
              ·
            </span>
            <span className="text-xs text-dark-on-surface-variant hidden sm:inline truncate">
              {sectionLabel}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline text-xs text-dark-on-surface-variant whitespace-nowrap">
              LINE OA: @mufactory35
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-xs font-display font-semibold hover:border-dark-primary transition-colors whitespace-nowrap"
            >
              <Store className="w-3.5 h-3.5 text-accent" />
              <span>กลับหน้าร้านค้า</span>
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logoutAdmin();
                router.push('/');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-surface-container border border-dark-outline-variant text-xs font-display font-semibold hover:border-dark-primary transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5 text-accent" />
              <span>ออกจากระบบ</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 bg-dark-surface-container-low border-r border-dark-outline-variant flex-col p-4 no-print">
          <div className="text-[11px] font-display tracking-wider text-dark-on-surface-variant px-3 mb-2">
            MU-FAC BACK OFFICE
          </div>
          <nav className="space-y-1">
            {ADMIN_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-display font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 border-t border-dark-outline-variant space-y-2">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface transition-colors"
            >
              <Store className="w-4 h-4" />
              ดูหน้าร้านค้าออนไลน์
            </Link>
            <div className="px-3 text-[11px] text-dark-on-surface-variant/75">
              บจก. เสรีกรุ๊ป จำกัด · Since 1982
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/70"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="absolute left-0 top-0 bottom-0 w-64 bg-dark-surface-container-low border-r border-dark-outline-variant p-4 flex flex-col">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-dark-outline-variant">
                <span className="font-display font-bold text-sm">MU-FAC ADMIN</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-1 text-dark-on-surface-variant"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {ADMIN_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-display font-semibold ${
                        active
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'text-dark-on-surface-variant hover:bg-dark-surface-container'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </aside>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <footer className="border-t border-dark-outline-variant bg-dark-surface-container-lowest px-6 py-4 text-xs text-dark-on-surface-variant flex flex-col sm:flex-row items-center justify-between gap-2 no-print">
        <span>© 2026 MU-FAC BACK OFFICE · บจก. เสรีกรุ๊ป จำกัด</span>
        <span>Facebook: Mufactory35 · LINE OA: @mufactory35</span>
      </footer>

      <ToastBanner />
    </div>
  );
}
