# MU-FAC Performance Parts

เว็บร้านอะไหล่แต่งมอเตอร์ไซค์ CNC (MU-FAC x บริษัท วีไบค์) — หน้าร้านค้า + ระบบหลังบ้าน (สต็อก, ออกบิล, ประวัติบิล, วิเคราะห์ยอดขาย)

**Stack:** Next.js 15 · React 19 · Tailwind 4 · Postgres (Neon / Supabase) ผ่าน Drizzle ORM · Meilisearch Cloud

## ตั้งค่าครั้งแรก

1. สร้างฐานข้อมูล Postgres ที่ [Neon](https://neon.tech) หรือ [Supabase](https://supabase.com) แล้วคัดลอก connection string
2. (ไม่บังคับ) สร้าง project ที่ [Meilisearch Cloud](https://www.meilisearch.com/cloud) แล้วคัดลอก URL กับ Default Admin API Key
3. ```
   npm install
   cp .env.example .env.local     # แล้วกรอกค่าทั้งหมด
   npm run db:setup               # สร้างตาราง + ใส่สินค้า/บิลตัวอย่าง + สร้าง index ค้นหา
   npm run dev
   ```
4. เปิด http://localhost:3000 — กด "เข้าสู่ระบบหลังบ้าน" เพื่อเข้า /admin

## Deploy บน Vercel
ใส่ Environment Variables ทุกตัวใน `.env.example` ที่ Project Settings แล้ว deploy
(รัน `npm run db:setup` หนึ่งครั้งจากเครื่องคุณโดยใช้ DATABASE_URL ตัวจริง เพื่อสร้างตารางบนฐานข้อมูลจริง)

## คำสั่งที่มี
| คำสั่ง | ทำอะไร |
|---|---|
| `npm run db:migrate` | สร้าง/อัปเดตตารางตามโฟลเดอร์ `drizzle/` |
| `npm run db:seed` | ใส่ข้อมูลตัวอย่าง (เฉพาะตารางที่ยังว่าง) และสร้าง index ค้นหา |
| `npm run search:reindex` | สร้าง index Meilisearch ใหม่จากฐานข้อมูล |
| `npm run db:generate` | สร้างไฟล์ migration ใหม่หลังแก้ `lib/db/schema.ts` |

## โครงสร้างข้อมูลและความปลอดภัย
- สินค้า / บิล / ส่วนลดทั้งร้าน เก็บใน Postgres (ตะกร้า สกุลเงิน ภาษา ยังเก็บในเบราว์เซอร์ของลูกค้าแต่ละคน)
- ราคาทุนและราคาส่ง (`cost`, `wholesale`) **ไม่ถูกส่งไปหน้าร้านค้า** เห็นเฉพาะตอนล็อกอินหลังบ้าน
- API ฝั่งแอดมินทั้งหมด (`/api/admin/*`) ตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์
- การออกบิลตัดสต็อกในธุรกรรมเดียวกัน; เลขที่บิลและวันที่กำหนดโดยเซิร์ฟเวอร์ (เวลาไทย)
- ถ้า Meilisearch ล่มหรือไม่ได้ตั้งค่า การค้นหาจะ fallback เป็น SQL อัตโนมัติ
- ถ้ายังไม่ได้ตั้ง `DATABASE_URL` หน้าร้านจะแสดงสินค้าตัวอย่างแบบอ่านอย่างเดียว และหลังบ้านบันทึกไม่ได้

โฟลเดอร์ `design/` คือแบบ HTML ต้นฉบับสำหรับอ้างอิง
