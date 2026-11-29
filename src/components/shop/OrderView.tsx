"use client";
import Link from "next/link";
import { CheckCircle2, Info } from "lucide-react";
import { Mascot } from "@/components/art/Mascots";
import { BookCover } from "@/components/art/Cover";
import { getBundle, getProduct, productTitle } from "@/data/catalogue";
import { pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { formatMYR } from "@/lib/pricing";

export interface OrderData {
  ref: string; name: string; email: string; phone: string; delivery: Record<string, string> | null;
  items: { kind: "product" | "bundle"; id: string; qty: number; unitOriginalMinor: number; unitFinalMinor: number; discountPct: number }[];
  originalMinor: number; subtotalMinor: number; promoCode: string | null; promoMinor: number; shippingMinor: number; totalMinor: number;
  paymentMethod: string; simulated: boolean; createdAt: string;
}
const PM: Record<string, [string, string]> = { fpx: ["FPX Online Banking", "FPX Perbankan Dalam Talian"], duitnow: ["DuitNow QR", "DuitNow QR"], card: ["Credit / Debit Card", "Kad Kredit / Debit"], tng: ["Touch 'n Go eWallet", "Touch 'n Go eWallet"] };

export function OrderView({ o }: { o: OrderData }) {
  const t = useT();
  const lang = useLang();
  return (
    <div className="container-x py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-[32px] bg-white p-6 text-center shadow-xl sm:p-10">
          <Mascot k="numi" size={130} className="float-a mx-auto" />
          <CheckCircle2 className="mx-auto mt-2 text-emerald-500" size={48} aria-hidden />
          <h1 className="mt-2 text-4xl font-bold">{t("Thank you, your order is confirmed!", "Terima kasih, pesanan anda disahkan!")}</h1>
          <p className="mt-2 text-lg">{t("Order reference", "Rujukan pesanan")}: <strong className="font-display text-2xl text-grape">{o.ref}</strong></p>
        </div>
        {o.simulated && (
          <div role="note" className="mt-5 flex gap-3 rounded-3xl border-2 border-amber-400 bg-amber-50 p-5 font-semibold text-amber-950">
            <Info className="mt-0.5 flex-none" aria-hidden />
            <p><strong className="font-display text-lg">{t("This was a simulated order.", "Ini ialah pesanan simulasi.")}</strong> {t("No payment was taken, no books will be shipped and no digital access will be issued. It shows how your real order journey will work once live payments are approved.", "Tiada bayaran diambil, tiada buku akan dihantar dan tiada akses digital dikeluarkan. Ia menunjukkan bagaimana perjalanan pesanan sebenar anda berfungsi apabila pembayaran langsung diluluskan.")}</p>
          </div>
        )}
        <section className="mt-5 rounded-3xl bg-white p-6 shadow-sm" aria-labelledby="os">
          <h2 id="os" className="font-display text-2xl font-bold">{t("Order summary", "Ringkasan pesanan")}</h2>
          <ul className="mt-3 divide-y divide-ink/10">
            {o.items.map((it) => {
              const p = it.kind === "product" ? getProduct(it.id) : undefined;
              const b = it.kind === "bundle" ? getBundle(it.id) : undefined;
              const cover = p ?? (b ? getProduct(b.slugs[0]) : undefined);
              return (
                <li key={`${it.kind}-${it.id}`} className="flex gap-3 py-3">
                  {cover && <div className="h-20 w-14 flex-none overflow-hidden rounded-md shadow ring-1 ring-ink/10"><BookCover product={cover} lang={lang} /></div>}
                  <div className="flex-1"><p className="font-display font-bold">{p ? productTitle(p, lang) : b ? pick(b.name, lang) : it.id}</p><p className="text-sm text-ink/60">{formatMYR(it.unitFinalMinor)} × {it.qty} · -{it.discountPct}%</p></div>
                  <p className="font-bold">{formatMYR(it.unitFinalMinor * it.qty)}</p>
                </li>);
            })}
          </ul>
          <dl className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 text-sm font-semibold">
            <div className="flex justify-between"><dt>{t("Original price", "Harga asal")}</dt><dd className="line-through text-ink/55">{formatMYR(o.originalMinor)}</dd></div>
            <div className="flex justify-between"><dt>{t("Subtotal after discounts", "Jumlah kecil selepas diskaun")}</dt><dd>{formatMYR(o.subtotalMinor)}</dd></div>
            {o.promoMinor > 0 && <div className="flex justify-between text-emerald-700"><dt>{t("Promo code", "Kod promosi")} {o.promoCode}</dt><dd>−{formatMYR(o.promoMinor)}</dd></div>}
            <div className="flex justify-between"><dt>{t("Delivery", "Penghantaran")}</dt><dd>{o.shippingMinor ? formatMYR(o.shippingMinor) : t("Free / digital", "Percuma / digital")}</dd></div>
            <div className="flex justify-between font-display text-xl font-bold"><dt>{t("Total", "Jumlah")}</dt><dd>{formatMYR(o.totalMinor)}</dd></div>
            <div className="flex justify-between"><dt>{t("Payment method (selected)", "Kaedah pembayaran (dipilih)")}</dt><dd>{pick(PM[o.paymentMethod] ?? ["—", "—"], lang)}</dd></div>
          </dl>
        </section>
        <section className="mt-5 grid gap-5 rounded-3xl bg-white p-6 shadow-sm sm:grid-cols-2" aria-label={t("Customer details", "Butiran pelanggan")}>
          <div data-pii><h2 className="font-display text-lg font-bold">{t("Customer", "Pelanggan")}</h2><p>{o.name}</p><p>{o.email}</p><p>{o.phone}</p></div>
          <div data-pii><h2 className="font-display text-lg font-bold">{t("Delivery", "Penghantaran")}</h2>{o.delivery ? <p>{o.delivery.line1}{o.delivery.line2 ? `, ${o.delivery.line2}` : ""}<br />{o.delivery.postcode} {o.delivery.city}, {o.delivery.state}</p> : <p>{t("Digital delivery only", "Penghantaran digital sahaja")}</p>}</div>
        </section>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/shop" className="btn btn-primary">{t("Continue exploring", "Teruskan meneroka")}</Link><Link href="/learn" className="btn btn-ghost">{t("Try interactive activities", "Cuba aktiviti interaktif")}</Link></div>
      </div>
    </div>
  );
}
