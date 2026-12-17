import CatalogClient from "@/components/catalog/CatalogClient";
import { MOCK_PARTS, MOCK_STORE_CONFIG } from "@/data/mock-parts";

export default async function HomePage() {
  // ใน Phase เชื่อมต่อ Database จริง:
  // สามารถ Fetch หน้าแรก 20 รายการ + StoreSetting จาก Prisma/Meilisearch ที่ Server Component ตรงนี้
  return (
    <CatalogClient
      initialProducts={MOCK_PARTS}
      storeConfig={MOCK_STORE_CONFIG}
      totalCatalogCount={124850}
    />
  );
}