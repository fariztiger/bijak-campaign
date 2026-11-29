import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  ref: text("ref").notNull().unique(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  delivery: jsonb("delivery"),
  billing: jsonb("billing"),
  items: jsonb("items").notNull(),
  originalMinor: integer("original_minor").notNull(),
  subtotalMinor: integer("subtotal_minor").notNull(),
  promoCode: text("promo_code"),
  promoMinor: integer("promo_minor").notNull().default(0),
  shippingMinor: integer("shipping_minor").notNull().default(0),
  totalMinor: integer("total_minor").notNull(),
  paymentMethod: text("payment_method").notNull(),
  /** true = no real money moved. Always true until a live payment gateway is approved. */
  simulated: boolean("simulated").notNull().default(true),
  status: text("status").notNull().default("simulated_confirmed"),
  referralCode: text("referral_code"),
  campaign: text("campaign"),
  lang: text("lang").notNull().default("en"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  ref: text("ref").notNull().unique(),
  type: text("type").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  organisation: text("organisation"),
  role: text("role"),
  message: text("message").notNull(),
  details: jsonb("details"),
  /** recorded = stored by the server. notified = an email/CRM hand-off succeeded (not configured yet). */
  deliveryStatus: text("delivery_status").notNull().default("recorded"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  lang: text("lang").notNull().default("en"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/** Affiliate registry — commission configuration lives server-side only. */
export const affiliates = pgTable("affiliates", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  managerName: text("manager_name"),
  commissionBps: integer("commission_bps").notNull().default(0),
  active: boolean("active").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const affiliateCommissions = pgTable("affiliate_commissions", {
  id: serial("id").primaryKey(),
  orderRef: text("order_ref").notNull(),
  affiliateCode: text("affiliate_code").notNull(),
  amountMinor: integer("amount_minor").notNull(),
  /** simulated orders never create payable commission */
  status: text("status").notNull().default("simulated"),
  reversed: boolean("reversed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
