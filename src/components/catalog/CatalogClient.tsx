"use client";

import React, { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
} from "@tanstack/react-table";
import {
  Search,
  RotateCcw,
  MessageSquare,
  Package,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import { CatalogProduct, StoreConfig } from "@/types/catalog";

interface CatalogClientProps {
  initialProducts: CatalogProduct[];
  storeConfig: StoreConfig;
  totalCatalogCount?: number; // แสดงจำนวน SKU ทั้งหมดในระบบจริง
}

const columnHelper = createColumnHelper<CatalogProduct>();

function buildLineOrderUrl(
  lineOaId: string,
  product: CatalogProduct,
  qty: number
): string {
  const cleanId = lineOaId.startsWith("@") ? lineOaId : `@${lineOaId}`;
  const message = [
    `[สั่งซื้ออะไหล่ B2B]`,
    `SKU: ${product.sku}`,
    `OEM: ${product.oemCode}`,
    `รายการ: ${product.name} (${product.partBrand})`,
    `ราคา/หน่วย: ฿${product.price.toLocaleString("th-TH")}`,
    `จำนวนที่ต้องการ: ${qty} ชิ้น`,
  ].join("\n");

  return `https://line.me/R/oaMessage/${encodeURIComponent(cleanId)}/?${encodeURIComponent(message)}`;
}

export default function CatalogClient({
  initialProducts,
  storeConfig,
  totalCatalogCount = 124850,
}: CatalogClientProps) {
  // ----------------------------------------------------------------
  // Cascading Filter & Search State
  // ----------------------------------------------------------------
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);

  // เก็บจำนวนสั่งซื้อแยกตาม SKU เพื่อส่งเข้า LINE
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const getQty = (id: string) => quantities[id] ?? 1;
  const setQty = (id: string, val: number, stockQty: number) => {
    const safeVal =
      Number.isNaN(val) || val < 1
        ? 1
        : Math.min(Math.floor(val), stockQty);
    setQuantities((prev) => ({ ...prev, [id]: safeVal }));
  };

  // ----------------------------------------------------------------
  // Dynamic Options สำหรับ Cascading Filter (Brand -> Model -> Year)
  // ----------------------------------------------------------------
  const brandOptions = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => p.fitments.forEach((f) => set.add(f.brand)));
    return Array.from(set).sort();
  }, [initialProducts]);

  const modelOptions = useMemo(() => {
    if (!selectedBrand) return [];
    const set = new Set<string>();
    initialProducts.forEach((p) =>
      p.fitments.forEach((f) => {
        if (f.brand === selectedBrand) set.add(f.model);
      })
    );
    return Array.from(set).sort();
  }, [initialProducts, selectedBrand]);

  const yearOptions = useMemo(() => {
    if (!selectedBrand || !selectedModel) return [];
    let minYear = 9999;
    let maxYear = 0;
    initialProducts.forEach((p) =>
      p.fitments.forEach((f) => {
        if (f.brand === selectedBrand && f.model === selectedModel) {
          if (f.yearStart < minYear) minYear = f.yearStart;
          if (f.yearEnd > maxYear) maxYear = f.yearEnd;
        }
      })
    );
    if (minYear > maxYear) return [];
    const years: number[] = [];
    for (let y = maxYear; y >= minYear; y--) years.push(y);
    return years;
  }, [initialProducts, selectedBrand, selectedModel]);

  const categoryOptions = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => set.add(p.category));
    return Array.from(set).sort();
  }, [initialProducts]);

  // ----------------------------------------------------------------
  // Filter Execution (ใน Production ส่วนนี้จะส่ง Query ไปยัง Meilisearch API)
  // ----------------------------------------------------------------
  const filteredData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const yearNum = selectedYear ? Number(selectedYear) : null;

    return initialProducts.filter((item) => {
      if (selectedCategory && item.category !== selectedCategory) return false;

      if (selectedBrand) {
        const matchFitment = item.fitments.some((f) => {
          if (f.brand !== selectedBrand) return false;
          if (selectedModel && f.model !== selectedModel) return false;
          if (yearNum && (yearNum < f.yearStart || yearNum > f.yearEnd))
            return false;
          return true;
        });
        if (!matchFitment) return false;
      }

      if (q) {
        const matchText =
          item.sku.toLowerCase().includes(q) ||
          item.oemCode.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.partBrand.toLowerCase().includes(q) ||
          item.fitments.some((f) =>
            `${f.brand} ${f.model}`.toLowerCase().includes(q)
          );
        if (!matchText) return false;
      }

      return true;
    });
  }, [
    initialProducts,
    searchQuery,
    selectedBrand,
    selectedModel,
    selectedYear,
    selectedCategory,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedYear("");
    setSelectedCategory("");
  };

  // ----------------------------------------------------------------
  // TanStack Table Column Definitions
  // ----------------------------------------------------------------
  const columns = useMemo(
    () => [
      columnHelper.display({
        id: "thumbnail",
        header: () => <span className="sr-only">รูป</span>,
        size: 48,
        cell: ({ row }) => (
          <div className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#CBD5E1] bg-[#F8FAFC] text-[#64748B]">
            {row.original.thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={row.original.thumbnailUrl}
                alt={row.original.sku}
                className="h-full w-full object-cover"
              />
            ) : (
              <Package className="h-4 w-4 stroke-[1.5]" />
            )}
          </div>
        ),
      }),
      columnHelper.accessor("sku", {
        header: "รหัส SKU / OEM",
        size: 165,
        cell: (info) => {
          const item = info.row.original;
          return (
            <div className="leading-tight">
              <div className="font-mono text-[12px] font-bold tracking-tight text-[#0F2942] tabular-nums">
                {item.sku}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#64748B] tabular-nums">
                OEM: {item.oemCode}
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("name", {
        header: "รายการอะไหล่ / ยี่ห้อ",
        size: 280,
        cell: (info) => {
          const item = info.row.original;
          return (
            <div className="leading-snug">
              <div className="text-[13px] font-semibold text-[#0F172A]">
                {item.name}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#475569]">
                <span className="font-medium text-[#0F2942]">
                  {item.partBrand}
                </span>
                <span className="text-[#CBD5E1]">|</span>
                <span>{item.category}</span>
                {item.spec && (
                  <>
                    <span className="text-[#CBD5E1]">|</span>
                    <span className="text-[#64748B]">{item.spec}</span>
                  </>
                )}
              </div>
            </div>
          );
        },
      }),
      columnHelper.display({
        id: "fitments",
        header: "รุ่นรถที่รองรับ (Compatibility)",
        size: 260,
        cell: ({ row }) => {
          const fitments = row.original.fitments;
          return (
            <div className="flex flex-wrap gap-1">
              {fitments.map((f, idx) => (
                <span
                  key={`${f.brand}-${f.model}-${idx}`}
                  title={f.note || undefined}
                  className="inline-flex items-center rounded-[2px] border border-[#CBD5E1] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] leading-none text-[#334155]"
                >
                  <span className="font-semibold">{f.brand}</span>
                  <span className="mx-1 text-[#94A3B8]">/</span>
                  <span>{f.model}</span>
                  <span className="ml-1 font-mono text-[10px] text-[#64748B] tabular-nums">
                    ({String(f.yearStart).slice(2)}-{String(f.yearEnd).slice(2)})
                  </span>
                </span>
              ))}
            </div>
          );
        },
      }),
      columnHelper.accessor("price", {
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="ml-auto flex items-center gap-1 font-semibold hover:text-[#0F2942]"
          >
            ราคา (฿)
            <ArrowUpDown className="h-3 w-3" />
          </button>
        ),
        size: 100,
        cell: (info) => (
          <div className="text-right font-mono text-[13px] font-bold text-[#0F172A] tabular-nums">
            {info.getValue().toLocaleString("th-TH", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>
        ),
      }),
      columnHelper.accessor("stockQty", {
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="mx-auto flex items-center gap-1 font-semibold hover:text-[#0F2942]"
          >
            สต็อกคงเหลือ
            <ArrowUpDown className="h-3 w-3" />
          </button>
        ),
        size: 120,
        cell: (info) => {
          const qty = info.getValue();
          const min = info.row.original.minStockAlert;

          // ใช้สี เขียว / เหลือง / แดง เฉพาะสถานะสต็อกเท่านั้น
          let statusClasses =
            "border-emerald-700/30 bg-emerald-50 text-emerald-800";
          let dotColor = "bg-emerald-600";
          let label = `พร้อมส่ง (${qty})`;

          if (qty === 0) {
            statusClasses = "border-red-700/30 bg-red-50 text-red-800";
            dotColor = "bg-red-600";
            label = "สินค้าหมด (0)";
          } else if (qty <= min) {
            statusClasses = "border-amber-600/40 bg-amber-50 text-amber-900";
            dotColor = "bg-amber-500";
            label = `เหลือน้อย (${qty})`;
          }

          return (
            <div className="flex flex-col items-center">
              <span
                className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${statusClasses}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                {label}
              </span>
              <span className="mt-0.5 font-mono text-[10px] text-[#64748B]">
                Bin: {info.row.original.shelfLocation}
              </span>
            </div>
          );
        },
      }),
      columnHelper.display({
        id: "actions",
        header: () => <div className="text-right">สั่งซื้อด่วน</div>,
        size: 170,
        cell: ({ row }) => {
          const item = row.original;
          const isOutOfStock = item.stockQty === 0;
          const currentQty = getQty(item.id);
          const lineUrl = buildLineOrderUrl(
            storeConfig.lineOaId,
            item,
            currentQty
          );

          return (
            <div className="flex items-center justify-end gap-1">
              <input
                type="number"
                min={1}
                max={item.stockQty > 0 ? item.stockQty : 999}
                value={currentQty}
                onChange={(e) =>
                  setQty(item.id, Number(e.target.value), item.stockQty)
                }
                disabled={isOutOfStock}
                aria-label={`จำนวนสั่งซื้อ ${item.sku}`}
                className="h-7 w-12 rounded-[2px] border border-[#CBD5E1] bg-white px-1 text-center font-mono text-[12px] text-[#0F172A] tabular-nums focus:border-[#0F2942] focus:outline-none disabled:bg-[#F1F5F9] disabled:text-[#94A3B8]"
              />
              <a
                href={isOutOfStock ? undefined : lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={isOutOfStock}
                onClick={(e) => {
                  if (isOutOfStock) e.preventDefault();
                }}
                className={`inline-flex h-7 items-center gap-1.5 rounded-[2px] px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
                  isOutOfStock
                    ? "cursor-not-allowed border border-[#CBD5E1] bg-[#F1F5F9] text-[#94A3B8]"
                    : "bg-[#0F2942] text-white hover:bg-[#193B5C]"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                {isOutOfStock ? "รอสินค้าเข้า" : "สั่งผ่าน LINE"}
              </a>
            </div>
          );
        },
      }),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quantities, storeConfig.lineOaId]
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 20,
      },
    },
  });

  const hasActiveFilter = Boolean(
    searchQuery ||
      selectedBrand ||
      selectedModel ||
      selectedYear ||
      selectedCategory
  );

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Top Industrial Header Bar */}
      <header className="border-b-2 border-[#0F2942] bg-[#0F2942] text-white">
        <div className="mx-auto flex h-11 max-w-[1440px] items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold tracking-wider uppercase">
              {storeConfig.shopName}
            </span>
            <span className="hidden border-l border-white/25 pl-3 text-[11px] text-slate-300 sm:inline">
              B2B MOTORCYCLE PARTS ELECTRONIC CATALOG
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hidden font-mono text-slate-300 tabular-nums md:inline">
              INDEXED SKUS: {totalCatalogCount.toLocaleString("en-US")}
            </span>
            <span className="rounded-[2px] border border-white/25 bg-white/10 px-2 py-0.5 font-mono">
              LINE OA: {storeConfig.lineOaId}
            </span>
            <a
              href="/admin/inventory"
              className="border-l border-white/25 pl-3 font-medium text-slate-200 underline-offset-2 hover:text-white hover:underline"
            >
              ระบบจัดการสต็อก (Admin)
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-3 py-3 sm:px-4">
        {/* Cascading Filter & Search Strip */}
        <section
          aria-label="ตัวกรองและค้นหาอะไหล่"
          className="mb-3 rounded-[2px] border border-[#CBD5E1] bg-[#F8FAFC] p-2.5"
        >
          <div className="mb-2 flex items-center justify-between border-b border-[#E2E8F0] pb-1.5">
            <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#0F2942]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>ค้นหาและคัดกรองรุ่นรถ (PARTS LOOKUP)</span>
            </div>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-[2px] border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] font-medium text-[#334155] hover:border-[#0F2942] hover:text-[#0F2942]"
              >
                <RotateCcw className="h-3 w-3" />
                ล้างตัวกรอง
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
            {/* 1. Brand */}
            <div className="lg:col-span-2">
              <label className="mb-0.5 block text-[11px] font-semibold text-[#475569]">
                1. ยี่ห้อรถ (Brand)
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setSelectedModel("");
                  setSelectedYear("");
                }}
                className="h-8 w-full rounded-[2px] border border-[#CBD5E1] bg-white px-2 text-[12px] text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
              >
                <option value="">-- ทุกยี่ห้อ --</option>
                {brandOptions.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Model */}
            <div className="lg:col-span-2">
              <label className="mb-0.5 block text-[11px] font-semibold text-[#475569]">
                2. รุ่นรถ (Model)
              </label>
              <select
                value={selectedModel}
                disabled={!selectedBrand}
                onChange={(e) => {
                  setSelectedModel(e.target.value);
                  setSelectedYear("");
                }}
                className="h-8 w-full rounded-[2px] border border-[#CBD5E1] bg-white px-2 text-[12px] text-[#0F172A] focus:border-[#0F2942] focus:outline-none disabled:bg-[#F1F5F9] disabled:text-[#94A3B8]"
              >
                <option value="">
                  {selectedBrand ? "-- ทุกรุ่น --" : "เลือกยี่ห้อก่อน"}
                </option>
                {modelOptions.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Year */}
            <div className="lg:col-span-1">
              <label className="mb-0.5 block text-[11px] font-semibold text-[#475569]">
                3. ปี (Year)
              </label>
              <select
                value={selectedYear}
                disabled={!selectedModel}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="h-8 w-full rounded-[2px] border border-[#CBD5E1] bg-white px-2 font-mono text-[12px] text-[#0F172A] focus:border-[#0F2942] focus:outline-none disabled:bg-[#F1F5F9] disabled:text-[#94A3B8]"
              >
                <option value="">ทุกปี</option>
                {yearOptions.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Category */}
            <div className="lg:col-span-3">
              <label className="mb-0.5 block text-[11px] font-semibold text-[#475569]">
                4. หมวดหมู่อะไหล่ (Category)
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-8 w-full rounded-[2px] border border-[#CBD5E1] bg-white px-2 text-[12px] text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
              >
                <option value="">-- ทุกหมวดหมู่ --</option>
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Quick Search */}
            <div className="sm:col-span-2 lg:col-span-4">
              <label className="mb-0.5 block text-[11px] font-semibold text-[#475569]">
                ค้นหาด่วน (รหัส SKU, รหัส OEM, ชื่ออะไหล่, รุ่นรถ)
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="เช่น BRK-HON, 06455-KWB, ผ้าเบรก, Wave 110i..."
                  className="h-8 w-full rounded-[2px] border border-[#CBD5E1] bg-white pr-3 pl-8 text-[12px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F2942] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Status & Row Count Bar */}
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="text-[#475569]">
            พบรายการอะไหล่{" "}
            <span className="font-mono font-bold text-[#0F2942] tabular-nums">
              {filteredData.length.toLocaleString("th-TH")}
            </span>{" "}
            รายการ
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#475569]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-600" /> พร้อมส่ง
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> เหลือน้อย
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-red-600" /> สินค้าหมด
            </span>
          </div>
        </div>

        {/* High-Density Data Table */}
        <div className="overflow-x-auto rounded-[2px] border border-[#CBD5E1] bg-white">
          <table className="w-full border-collapse text-left">
            <thead className="border-b-2 border-[#0F2942] bg-[#F1F5F9] text-[11px] font-bold tracking-wide text-[#334155] uppercase">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      style={{ width: header.getSize() }}
                      className="border-r border-[#CBD5E1] px-2.5 py-2 whitespace-nowrap last:border-r-0"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[13px]">
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="py-10 text-center text-[13px] text-[#64748B]"
                  >
                    ไม่พบรายการอะไหล่ที่ตรงกับเงื่อนไขการค้นหา
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="even:bg-[#FAFBFC] hover:bg-[#EFF6FF]"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="border-r border-[#E2E8F0] px-2.5 py-1.5 align-middle last:border-r-0"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Compact Table Pagination */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-[12px] text-[#334155]">
          <div className="flex items-center gap-2">
            <span>แสดงหน้าละ</span>
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="h-7 rounded-[2px] border border-[#CBD5E1] bg-white px-1.5 font-mono text-[12px]"
            >
              {[15, 20, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span>รายการ</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] tabular-nums">
              หน้า {table.getState().pagination.pageIndex + 1} /{" "}
              {Math.max(table.getPageCount(), 1)}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="inline-flex h-7 items-center rounded-[2px] border border-[#CBD5E1] bg-white px-2 hover:border-[#0F2942] disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                ก่อนหน้า
              </button>
              <button
                type="button"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="inline-flex h-7 items-center rounded-[2px] border border-[#CBD5E1] bg-white px-2 hover:border-[#0F2942] disabled:opacity-40"
              >
                ถัดไป
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}