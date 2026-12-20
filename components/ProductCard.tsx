'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product, formatCurrency } from '@/lib/mufac-data';
import { useStore } from '@/lib/store-context';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { currency, getEffectivePrice, addToCart } = useStore();
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount = effectivePrice < product.salePrice;
  const isLowStock = product.stock < 10;

  return (
    <article className="group flex flex-col bg-dark-surface-container border border-dark-outline-variant rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-dark-outline">
      {/* Product image */}
      <Link
        href={`/products/${product.sku}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-dark-surface-container-low block"
      >
        <SmartImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.isBestSeller && (
          <span className="absolute top-3 left-3 text-[11px] font-display font-bold tracking-wider px-2 py-0.5 rounded bg-dark-primary text-dark-on-primary">
            BEST SELLER
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Quiet unboxed metadata */}
        <div className="flex items-center justify-between gap-2 text-[11px] text-dark-on-surface-variant">
          <span className="font-mono">SKU: {product.sku}</span>
          <span className={isLowStock ? 'text-warning font-medium' : 'text-success font-medium'}>
            {isLowStock ? `ใกล้หมด · ${product.stock}` : `พร้อมส่ง · ${product.stock}`}
          </span>
        </div>

        <Link
          href={`/products/${product.sku}`}
          className="mt-2 font-display font-semibold text-base text-dark-on-surface group-hover:text-accent transition-colors line-clamp-2 min-h-[2.75rem]"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-dark-on-surface-variant line-clamp-1">
          {product.models.length > 0 ? product.models.join(' · ') : product.shortDesc}
        </p>

        {/* Price baseline aligned at bottom */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-lg text-accent tabular-nums">
              {formatCurrency(effectivePrice, currency)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-dark-on-surface-variant line-through tabular-nums">
                {formatCurrency(product.salePrice, currency)}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => addToCart(product.sku, 1)}
              className="flex-1 h-9 rounded-lg bg-dark-primary text-dark-on-primary text-xs font-display font-semibold flex items-center justify-center gap-1.5 hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>เพิ่มลงตะกร้า</span>
            </button>
            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(product)}
                aria-label="ดูสเปกด่วน"
                className="h-9 px-2.5 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:border-dark-outline transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
