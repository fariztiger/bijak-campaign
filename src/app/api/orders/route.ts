import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { affiliateCommissions, affiliates, orders } from "@/db/schema";
import { computeTotals } from "@/lib/cart";
import { MY_STATES, PROMO_CODES } from "@/lib/pricing";
import { newRef } from "@/server/ids";

export const dynamic = "force-dynamic";

const addr = z.object({
  line1: z.string().trim().min(3).max(160), line2: z.string().trim().max(160).optional().or(z.literal("")),
  city: z.string().trim().min(2).max(80), postcode: z.string().regex(/^\d{5}$/), state: z.enum(MY_STATES as [string, ...string[]]),
});
const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{8,16}$/),
  delivery: addr.optional(),
  billing: addr.optional(),
  lines: z.array(z.object({ kind: z.enum(["product", "bundle"]), id: z.string().max(80), qty: z.number().int().min(1).max(99) })).min(1).max(40),
  promo: z.string().trim().max(30).nullish(),
  paymentMethod: z.enum(["fpx", "duitnow", "card", "tng"]),
  accept: z.literal(true),
  lang: z.enum(["en", "ms"]).default("en"),
  referralCode: z.string().regex(/^[A-Za-z0-9_-]{2,40}$/).nullish(),
  campaign: z.string().max(60).nullish(),
});

/**
 * Sandbox checkout: prices, discounts, shipping and promo are recomputed on the server from the catalogue.
 * No payment is processed and no card data is accepted. Orders are always flagged simulated.
 */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, error: "validation", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  const d = parsed.data;
  const lines = d.lines.map((l) => ({ key: `${l.kind}:${l.id}`, kind: l.kind, id: l.id, qty: l.qty }));
  const promo = d.promo && PROMO_CODES[d.promo.toUpperCase()] ? d.promo.toUpperCase() : null;
  const totals = computeTotals(lines, { promo, state: d.delivery?.state });
  if (totals.lines.length !== lines.length) return Response.json({ ok: false, error: "unknown_item" }, { status: 400 });
  if (totals.hasPhysical && !d.delivery) return Response.json({ ok: false, error: "validation", issues: { delivery: ["required"] } }, { status: 400 });

  const ref = newRef("BJK", 9);
  const items = totals.lines.map((l) => ({
    kind: l.line.kind, id: l.line.id, qty: l.line.qty, unitOriginalMinor: l.originalMinor, unitFinalMinor: l.finalMinor, discountPct: l.discountPct,
    books: l.items.map((p) => p.slug),
  }));
  try {
    await db.insert(orders).values({
      ref, email: d.email.toLowerCase(), name: d.name, phone: d.phone, delivery: d.delivery ?? null, billing: d.billing ?? d.delivery ?? null, items,
      originalMinor: totals.originalMinor, subtotalMinor: totals.subtotalMinor, promoCode: promo, promoMinor: totals.promoMinor, shippingMinor: totals.shippingMinor,
      totalMinor: totals.totalMinor, paymentMethod: d.paymentMethod, simulated: true, status: "simulated_confirmed",
      referralCode: d.referralCode?.toUpperCase() ?? null, campaign: d.campaign ?? null, lang: d.lang,
    });
    if (d.referralCode) {
      const [aff] = await db.select().from(affiliates).where(eq(affiliates.code, d.referralCode.toUpperCase())).limit(1);
      if (aff?.active) {
        await db.insert(affiliateCommissions).values({ orderRef: ref, affiliateCode: aff.code, amountMinor: Math.floor((totals.subtotalMinor * aff.commissionBps) / 10000), status: "simulated" });
      }
    }
    return Response.json({ ok: true, ref, totalMinor: totals.totalMinor, simulated: true });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
