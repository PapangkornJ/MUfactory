'use client';

import React from 'react';
import Link from 'next/link';
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '@/lib/store-context';
import { formatCurrency } from '@/lib/mufac-data';
import { SmartImage } from './SmartImage';

export function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    products,
    currency,
    getEffectivePrice,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      <aside className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-dark-surface-container-low border-l border-dark-outline-variant flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-outline-variant">
          <div className="flex items-center gap-2 font-display font-bold text-base">
            <ShoppingCart className="w-5 h-5 text-dark-primary" />
            <span>ตะกร้าสินค้าของคุณ</span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="py-16 text-center text-dark-on-surface-variant">
              <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm">ยังไม่มีสินค้าในตะกร้า</p>
              <Link
                href="/products"
                onClick={() => setIsCartOpen(false)}
                className="inline-block mt-4 px-4 py-2 rounded-lg bg-dark-surface-container-high text-xs font-display font-semibold text-dark-on-surface hover:bg-dark-surface-bright"
              >
                เลือกซื้ออะไหล่ทั้งหมด
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find((p) => p.sku === item.sku);
              if (!product) return null;
              const unitPrice = getEffectivePrice(product);
              return (
                <div
                  key={item.sku}
                  className="flex gap-3 p-3 rounded-xl bg-dark-surface-container border border-dark-outline-variant"
                >
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-lg object-cover shrink-0 bg-dark-surface"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-mono text-dark-on-surface-variant">
                      SKU: {product.sku}
                    </div>
                    <Link
                      href={`/products/${product.sku}`}
                      onClick={() => setIsCartOpen(false)}
                      className="text-sm font-semibold text-dark-on-surface hover:text-accent line-clamp-1"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-dark-outline-variant rounded-md bg-dark-surface">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.sku, -1)}
                          className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-mono tabular-nums">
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

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-semibold text-accent tabular-nums">
                          {formatCurrency(unitPrice * item.qty, currency)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.sku)}
                          aria-label="ลบสินค้า"
                          className="p-1 text-dark-on-surface-variant hover:text-dark-error"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-dark-outline-variant px-6 py-5 bg-dark-surface-container-lowest">
          <div className="flex items-center justify-between text-sm mb-4">
            <span className="text-dark-on-surface-variant">ยอดรวมสินค้า</span>
            <span className="text-lg font-display font-bold text-accent tabular-nums">
              {formatCurrency(cartSubtotal, currency)}
            </span>
          </div>
          <Link
            href="/cart"
            onClick={() => setIsCartOpen(false)}
            className="w-full h-11 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
          >
            <span>ไปหน้าตะกร้าและชำระเงิน</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
