CREATE TABLE "bills" (
	"id" text PRIMARY KEY NOT NULL,
	"date" text NOT NULL,
	"iso_date" text NOT NULL,
	"customer_name" text NOT NULL,
	"phone" text DEFAULT '-' NOT NULL,
	"country" text DEFAULT '' NOT NULL,
	"channel" text NOT NULL,
	"tracking" text DEFAULT '' NOT NULL,
	"status" text DEFAULT 'paid' NOT NULL,
	"shipping_fee" integer DEFAULT 0 NOT NULL,
	"items" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"sku" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"short_desc" text DEFAULT '' NOT NULL,
	"category" text NOT NULL,
	"category_label" text DEFAULT '' NOT NULL,
	"models" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"model_group" text NOT NULL,
	"cost" integer DEFAULT 0 NOT NULL,
	"wholesale" integer DEFAULT 0 NOT NULL,
	"retail_price" integer DEFAULT 0 NOT NULL,
	"sale_price" integer DEFAULT 0 NOT NULL,
	"export_price" integer DEFAULT 0 NOT NULL,
	"discount_pct" integer DEFAULT 0 NOT NULL,
	"stock" integer DEFAULT 0 NOT NULL,
	"image" text DEFAULT '' NOT NULL,
	"material" text DEFAULT '' NOT NULL,
	"surface" text DEFAULT '' NOT NULL,
	"dimension" text DEFAULT '' NOT NULL,
	"lot" text DEFAULT '' NOT NULL,
	"prod_date" text DEFAULT '' NOT NULL,
	"machine" text DEFAULT '' NOT NULL,
	"qc_note" text DEFAULT '' NOT NULL,
	"colors" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_best_seller" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "settings" (
	"key" text PRIMARY KEY NOT NULL,
	"value" text NOT NULL
);
