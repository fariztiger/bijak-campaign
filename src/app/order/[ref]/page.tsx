import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { OrderView } from "@/components/shop/OrderView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Order confirmation", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  if (!/^BJK-[A-Z0-9]{9}$/.test(ref)) notFound();
  const [o] = await db.select().from(orders).where(eq(orders.ref, ref)).limit(1);
  if (!o) notFound();
  const data = {
    ref: o.ref, name: o.name, email: o.email, phone: o.phone, delivery: o.delivery as Record<string, string> | null,
    items: o.items as { kind: "product" | "bundle"; id: string; qty: number; unitOriginalMinor: number; unitFinalMinor: number; discountPct: number }[],
    originalMinor: o.originalMinor, subtotalMinor: o.subtotalMinor, promoCode: o.promoCode, promoMinor: o.promoMinor, shippingMinor: o.shippingMinor,
    totalMinor: o.totalMinor, paymentMethod: o.paymentMethod, simulated: o.simulated, createdAt: o.createdAt.toISOString(),
  };
  return <OrderView o={data} />;
}
