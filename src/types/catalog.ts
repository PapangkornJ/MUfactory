export interface BikeFitmentItem {
  brand: string;       // เช่น "Honda"
  model: string;       // เช่น "Wave 110i"
  yearStart: number;   // เช่น 2011
  yearEnd: number;     // เช่น 2024
  note?: string;       // เช่น "เฉพาะรุ่นดิสก์หน้า"
}

export interface CatalogProduct {
  id: string;
  sku: string;
  oemCode: string;
  name: string;
  partBrand: string;
  spec?: string;
  category: string;
  thumbnailUrl?: string;
  price: number;
  stockQty: number;
  minStockAlert: number;
  shelfLocation: string;
  fitments: BikeFitmentItem[];
}

export interface StoreConfig {
  shopName: string;
  lineOaId: string; // เช่น "@motoparts_b2b"
}