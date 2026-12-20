import { boolean, integer, jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const products = pgTable('products', {
  sku: text('sku').primaryKey(),
  name: text('name').notNull(),
  shortDesc: text('short_desc').notNull().default(''),
  category: text('category').notNull(),
  categoryLabel: text('category_label').notNull().default(''),
  models: jsonb('models').$type<string[]>().notNull().default([]),
  modelGroup: text('model_group').notNull(),
  cost: integer('cost').notNull().default(0),
  wholesale: integer('wholesale').notNull().default(0),
  retailPrice: integer('retail_price').notNull().default(0),
  salePrice: integer('sale_price').notNull().default(0),
  exportPrice: integer('export_price').notNull().default(0),
  discountPct: integer('discount_pct').notNull().default(0),
  stock: integer('stock').notNull().default(0),
  image: text('image').notNull().default(''),
  material: text('material').notNull().default(''),
  surface: text('surface').notNull().default(''),
  dimension: text('dimension').notNull().default(''),
  lot: text('lot').notNull().default(''),
  prodDate: text('prod_date').notNull().default(''),
  machine: text('machine').notNull().default(''),
  qcNote: text('qc_note').notNull().default(''),
  colors: jsonb('colors').$type<string[]>().notNull().default([]),
  isBestSeller: boolean('is_best_seller').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const bills = pgTable('bills', {
  id: text('id').primaryKey(),
  date: text('date').notNull(),
  isoDate: text('iso_date').notNull(),
  customerName: text('customer_name').notNull(),
  phone: text('phone').notNull().default('-'),
  country: text('country').notNull().default(''),
  channel: text('channel').notNull(),
  tracking: text('tracking').notNull().default(''),
  status: text('status').notNull().default('paid'),
  shippingFee: integer('shipping_fee').notNull().default(0),
  items: jsonb('items')
    .$type<{ sku: string; name: string; qty: number; unitPrice: number }[]>()
    .notNull()
    .default([]),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const settings = pgTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
