'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  INITIAL_PRODUCTS,
  Product,
  CustomerBill,
  CurrencyCode,
  LangCode,
} from './mufac-data';

export interface CartItem {
  sku: string;
  qty: number;
}

interface StoreContextValue {
  products: Product[];
  bills: CustomerBill[];
  cart: CartItem[];
  globalDiscountPct: number;
  currency: CurrencyCode;
  lang: LangCode;
  toastMessage: string | null;
  isCartOpen: boolean;
  isAdminModalOpen: boolean;
  isAdminAuth: boolean;
  setCurrency: (c: CurrencyCode) => void;
  setLang: (l: LangCode) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsAdminModalOpen: (open: boolean) => void;
  showToast: (msg: string) => void;
  loginAdmin: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  addToCart: (sku: string, qty?: number) => void;
  updateCartQty: (sku: string, delta: number) => void;
  removeFromCart: (sku: string) => void;
  clearCart: () => void;
  updateProduct: (sku: string, patch: Partial<Product>) => void;
  adjustStock: (sku: string, delta: number) => void;
  dataSource: 'loading' | 'database' | 'demo';
  addProduct: (product: Product) => Promise<boolean>;
  applyGlobalDiscount: (pct: number) => Promise<void>;
  createBill: (bill: Omit<CustomerBill, 'id' | 'date' | 'isoDate'> & { id?: string }) => Promise<CustomerBill | null>;
  getEffectivePrice: (product: Product) => number;
  cartCount: number;
  cartSubtotal: number;
  totalInventoryUnits: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  cart: 'mufac_cart_v2', // v2: drops the demo items old visitors had saved
  currency: 'mufac_currency_v1',
  lang: 'mufac_lang_v1',
};

const DEFAULT_CART: CartItem[] = [];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [bills, setBills] = useState<CustomerBill[]>([]);
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [globalDiscountPct, setGlobalDiscountPct] = useState<number>(0);
  const [currency, setCurrencyState] = useState<CurrencyCode>('THB');
  const [lang, setLangState] = useState<LangCode>('TH');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [dataSource, setDataSource] = useState<'loading' | 'database' | 'demo'>('loading');

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
        if (savedCart) setCart(JSON.parse(savedCart));

        const savedCurrency = localStorage.getItem(STORAGE_KEYS.currency) as CurrencyCode | null;
        if (savedCurrency && ['THB', 'CNY', 'IDR', 'USD'].includes(savedCurrency)) {
          setCurrencyState(savedCurrency);
        }

        const savedLang = localStorage.getItem(STORAGE_KEYS.lang) as LangCode | null;
        if (savedLang && ['TH', 'EN', 'ZH', 'ID'].includes(savedLang)) {
          setLangState(savedLang);
        }

      } catch {
        // Ignore storage errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  const loadProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/products', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data.ok) {
        setProducts(data.products);
        setGlobalDiscountPct(data.globalDiscountPct || 0);
        setDataSource('database');
        return;
      }
    } catch {}
    setDataSource('demo'); // no database configured: read-only demo catalog
  }, []);

  const loadBills = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/bills', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data.ok) setBills(data.bills);
    } catch {}
  }, []);

  // Initial load: catalog + admin session (admin also gets internal prices and bills).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let authed = false;
      try {
        const r = await fetch('/api/admin/session', { cache: 'no-store' });
        authed = !!(await r.json()).authed;
      } catch {}
      if (cancelled) return;
      setIsAdminAuth(authed);
      await loadProducts();
      if (authed && !cancelled) await loadBills();
    })();
    return () => {
      cancelled = true;
    };
  }, [loadProducts, loadBills]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const setCurrency = useCallback((c: CurrencyCode) => {
    setCurrencyState(c);
    try {
      localStorage.setItem(STORAGE_KEYS.currency, c);
    } catch {}
  }, []);

  const setLang = useCallback((l: LangCode) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, l);
    } catch {}
  }, []);

  const loginAdmin = useCallback(
    async (username: string, password: string) => {
      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          setIsAdminAuth(true);
          await Promise.all([loadProducts(), loadBills()]);
          showToast('เข้าสู่ระบบหลังบ้าน MU-FAC สำเร็จ');
          return { ok: true };
        }
        return { ok: false, error: data.error || 'เข้าสู่ระบบไม่สำเร็จ' };
      } catch {
        return { ok: false, error: 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้' };
      }
    },
    [showToast, loadProducts, loadBills]
  );

  const logoutAdmin = useCallback(async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {}
    setIsAdminAuth(false);
    setBills([]);
    await loadProducts(); // drop internal prices from memory
    showToast('ออกจากระบบหลังบ้านแล้ว');
  }, [showToast, loadProducts]);

  const getEffectivePrice = useCallback(
    (product: Product) => {
      // Only the discount set on this product in the back office counts.
      // No discount => the retail price (salePrice) is charged as is.
      const pct = Math.max(0, Math.min(90, product.discountPct || 0));
      if (pct <= 0) return product.salePrice;
      return Math.round(product.salePrice * (1 - pct / 100));
    },
    []
  );

  const addToCart = useCallback(
    (sku: string, qty = 1) => {
      const prod = products.find((p) => p.sku === sku);
      if (!prod) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.sku === sku);
        if (existing) {
          return prev.map((item) =>
            item.sku === sku
              ? { ...item, qty: Math.min(prod.stock || 99, item.qty + qty) }
              : item
          );
        }
        return [...prev, { sku, qty }];
      });
      showToast(`เพิ่ม "${prod.name}" ลงตะกร้าแล้ว`);
    },
    [products, showToast]
  );

  const updateCartQty = useCallback((sku: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.sku === sku ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((sku: string) => {
    setCart((prev) => prev.filter((item) => item.sku !== sku));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // ---- Admin mutations: optimistic UI, persisted through the API ----
  const pendingPatches = useRef<Record<string, Partial<Product>>>({});
  const patchTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const api = useCallback(
    async (url: string, method: string, body?: unknown) => {
      try {
        const res = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: body === undefined ? undefined : JSON.stringify(body),
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401) setIsAdminAuth(false);
        return { ok: res.ok && data.ok !== false, data, error: data.error as string | undefined };
      } catch {
        return { ok: false, data: {}, error: 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้' };
      }
    },
    []
  );

  const flushPatch = useCallback(
    async (sku: string) => {
      const patch = pendingPatches.current[sku];
      delete pendingPatches.current[sku];
      delete patchTimers.current[sku];
      if (!patch) return;
      const r = await api(`/api/admin/products/${encodeURIComponent(sku)}`, 'PATCH', patch);
      if (r.ok) {
        showToast(`บันทึกข้อมูล ${sku} แล้ว`);
      } else {
        showToast(r.error || `บันทึก ${sku} ไม่สำเร็จ`);
        loadProducts();
      }
    },
    [api, showToast, loadProducts]
  );

  const updateProduct = useCallback(
    (sku: string, patch: Partial<Product>) => {
      setProducts((prev) => prev.map((p) => (p.sku === sku ? { ...p, ...patch } : p)));
      // inputs fire on every keystroke: merge and save once typing pauses
      pendingPatches.current[sku] = { ...pendingPatches.current[sku], ...patch };
      clearTimeout(patchTimers.current[sku]);
      patchTimers.current[sku] = setTimeout(() => flushPatch(sku), 700);
    },
    [flushPatch]
  );

  const adjustStock = useCallback(
    (sku: string, delta: number) => {
      setProducts((prev) =>
        prev.map((p) => (p.sku === sku ? { ...p, stock: Math.max(0, p.stock + delta) } : p))
      );
      api(`/api/admin/products/${encodeURIComponent(sku)}/stock`, 'POST', { delta }).then((r) => {
        if (!r.ok) {
          showToast(r.error || 'ปรับสต็อกไม่สำเร็จ');
          loadProducts();
        }
      });
    },
    [api, showToast, loadProducts]
  );

  const addProduct = useCallback(
    async (product: Product) => {
      const r = await api('/api/admin/products', 'POST', product);
      if (!r.ok) {
        showToast(r.error || 'เพิ่มสินค้าไม่สำเร็จ');
        return false;
      }
      setProducts((prev) => [r.data.product as Product, ...prev]);
      showToast(`เพิ่มสินค้า ${product.sku} เข้าสต็อกแล้ว`);
      return true;
    },
    [api, showToast]
  );

  const applyGlobalDiscount = useCallback(
    async (pct: number) => {
      const clamped = Math.max(0, Math.min(80, pct));
      const r = await api('/api/admin/discount', 'POST', { pct: clamped });
      if (!r.ok) {
        showToast(r.error || 'ปรับส่วนลดไม่สำเร็จ');
        return;
      }
      setGlobalDiscountPct(clamped);
      setProducts((prev) => prev.map((p) => ({ ...p, discountPct: clamped })));
      showToast(clamped === 0 ? 'รีเซ็ตส่วนลดทั้งร้านเป็น 0% แล้ว' : `ปรับใช้ส่วนลดทั้งร้าน ${clamped}% แล้ว`);
    },
    [api, showToast]
  );

  const createBill = useCallback(
    async (bill: Omit<CustomerBill, 'id' | 'date' | 'isoDate'> & { id?: string }) => {
      const r = await api('/api/admin/bills', 'POST', bill);
      if (!r.ok) {
        showToast(r.error || 'บันทึกบิลไม่สำเร็จ');
        return null;
      }
      const saved = r.data.bill as CustomerBill;
      const touched = r.data.products as Product[];
      setBills((prev) => [saved, ...prev]);
      setProducts((prev) => prev.map((p) => touched.find((t) => t.sku === p.sku) ?? p));
      showToast(`บันทึกบิล ${saved.id} และตัดสต็อกเรียบร้อยแล้ว`);
      return saved;
    },
    [api, showToast]
  );

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartSubtotal = cart.reduce((acc, item) => {
    const prod = products.find((p) => p.sku === item.sku);
    return acc + (prod ? getEffectivePrice(prod) * item.qty : 0);
  }, 0);
  const totalInventoryUnits = products.reduce((acc, p) => acc + p.stock, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        bills,
        cart,
        globalDiscountPct,
        currency,
        lang,
        toastMessage,
        isCartOpen,
        isAdminModalOpen,
        isAdminAuth,
        setCurrency,
        setLang,
        setIsCartOpen,
        setIsAdminModalOpen,
        showToast,
        loginAdmin,
        logoutAdmin,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        updateProduct,
        adjustStock,
        addProduct,
        applyGlobalDiscount,
        dataSource,
        createBill,
        getEffectivePrice,
        cartCount,
        cartSubtotal,
        totalInventoryUnits,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
