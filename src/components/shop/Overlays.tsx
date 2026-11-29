"use client";
import { useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Check, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { BookCover } from "@/components/art/Cover";
import { Mascot } from "@/components/art/Mascots";
import { useDialog, useScrollLock } from "@/components/common/hooks";
import { getProduct, levelName, productTitle, editionName, type Product } from "@/data/catalogue";
import { BANDS, pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { computeTotals, priceLine } from "@/lib/cart";
import { formatMYR } from "@/lib/pricing";
import { useShop } from "@/store/shop";
import { closeQuick, dismissOverlays, useUI, type ConfirmState } from "@/store/ui";
import { ProductDetail } from "./ProductDetail";

const BookReader = dynamic(() => import("@/components/reader/BookReader"), { ssr: false });

function QuickViewPanel({ p }: { p: Product }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  useScrollLock(true);
  useDialog(ref, true, closeQuick);
  return (
    <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      <div className="absolute inset-0 bg-ink/65 backdrop-blur-sm" onClick={closeQuick} aria-hidden />
      <motion.div
        ref={ref} role="dialog" aria-modal="true" aria-label={t("Product details", "Butiran produk")} tabIndex={-1}
        className="absolute inset-0 overflow-y-auto overscroll-contain bg-cream sm:inset-4 sm:rounded-[32px] lg:inset-x-[5vw] lg:inset-y-6"
        initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }} transition={{ type: "spring", damping: 26, stiffness: 260 }}
      >
        <div className="sticky top-0 z-10 flex justify-end bg-gradient-to-b from-cream to-transparent p-3">
          <button type="button" onClick={closeQuick} data-autofocus className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-lg hover:bg-violet hover:text-white" aria-label={t("Close product details", "Tutup butiran produk")}><X aria-hidden /></button>
        </div>
        <div className="px-4 pb-10 sm:px-8 -mt-4"><ProductDetail p={p} mode="modal" /></div>
      </motion.div>
    </motion.div>
  );
}

function CartThumb({ items, lang }: { items: Product[]; lang: "en" | "ms" }) {
  const shown = items.slice(0, 3);
  return (
    <div className="relative h-24 w-[4.5rem] flex-none">
      {shown.map((p, i) => (
        <div key={p.id} className="absolute overflow-hidden rounded-md border-2 border-white shadow-md" style={{ width: 62, height: 83, left: i * 7, top: i * 3, zIndex: 3 - i }}>
          <BookCover product={p} lang={lang} />
        </div>
      ))}
    </div>
  );
}

function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  return <AnimatePresence>{open && <CartInner key="cart" />}</AnimatePresence>;
}

function CartInner() {
  const lang = useLang();
  const t = useT();
  const lines = useShop((s) => s.lines);
  const ref = useRef<HTMLDivElement>(null);
  const close = () => useUI.setState({ cartOpen: false });
  const totals = computeTotals(lines);
    useScrollLock(true);
    useDialog(ref, true, close);
    return (
      <motion.div className="fixed inset-0 z-[85]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]" onClick={close} aria-hidden />
        <motion.aside ref={ref} role="dialog" aria-modal="true" aria-label={t("Shopping cart", "Troli membeli-belah")} tabIndex={-1}
          className="absolute bottom-0 right-0 top-0 flex w-full max-w-md flex-col bg-cream shadow-2xl"
          initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}>
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
            <h2 className="font-display text-2xl font-bold">{t("Your Cart", "Troli Anda")} <span className="text-base text-ink/55">({totals.count})</span></h2>
            <button type="button" onClick={close} data-autofocus aria-label={t("Close cart", "Tutup troli")} className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/10"><X aria-hidden /></button>
          </div>
          {totals.lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <Mascot k="kiki" size={150} className="float-a" />
              <p className="font-display text-2xl font-bold">{t("Your cart is waiting for a story", "Troli anda menanti sebuah cerita")}</p>
              <p className="text-ink/70">{t("Pick a BIJAK book and start a new learning adventure.", "Pilih buku BIJAK dan mulakan pengembaraan pembelajaran baharu.")}</p>
              <Link href="/shop" onClick={close} className="btn btn-primary">{t("Explore Collections", "Terokai Koleksi")}</Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {totals.lines.map((pl) => {
                  const first = pl.items[0];
                  const title = pl.product ? productTitle(pl.product, lang) : pick(pl.bundle!.name, lang);
                  return (
                    <li key={pl.line.key} className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm">
                      <CartThumb items={pl.items} lang={lang} />
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-bold leading-snug">{title}</p>
                        <p className="text-xs font-semibold text-ink/60">
                          {pl.product ? `${levelName(pl.product, lang)} · ${editionName(pl.product, lang)}` : `${pl.items.length} ${t("books included", "buku disertakan")}`}
                        </p>
                        <p className="mt-1 text-sm"><span className="mr-2 text-ink/50 line-through">{formatMYR(pl.originalMinor)}</span><span className="font-extrabold text-grape">{formatMYR(pl.finalMinor)}</span> <span className="chip bg-bubble/15 text-bubble">-{pl.discountPct}%</span></p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border-2 border-ink/15">
                            <button type="button" className="grid h-9 w-9 place-items-center" aria-label={t("Decrease quantity", "Kurangkan kuantiti")} onClick={() => useShop.getState().setQty(pl.line.key, pl.line.qty - 1)} disabled={pl.line.qty <= 1}><Minus size={15} aria-hidden /></button>
                            <span className="w-7 text-center font-bold" aria-live="polite">{pl.line.qty}</span>
                            <button type="button" className="grid h-9 w-9 place-items-center" aria-label={t("Increase quantity", "Tambah kuantiti")} onClick={() => useShop.getState().setQty(pl.line.key, pl.line.qty + 1)}><Plus size={15} aria-hidden /></button>
                          </div>
                          <span className="font-display text-lg font-bold">{formatMYR(pl.finalMinor * pl.line.qty)}</span>
                          <button type="button" aria-label={`${t("Remove", "Buang")} ${title}`} className="grid h-9 w-9 place-items-center rounded-full text-rose-600 hover:bg-rose-50" onClick={() => useShop.getState().removeLine(pl.line.key)}><Trash2 size={17} aria-hidden /></button>
                        </div>
                      </div>
                      <span className="sr-only">{first ? BANDS[first.band].label[0] : ""}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-ink/10 bg-white px-5 py-4">
                <dl className="space-y-1 text-sm">
                  <div className="flex justify-between"><dt>{t("Original price", "Harga asal")}</dt><dd className="line-through text-ink/55">{formatMYR(totals.originalMinor)}</dd></div>
                  <div className="flex justify-between"><dt>{t("Subtotal", "Jumlah kecil")}</dt><dd className="font-bold">{formatMYR(totals.subtotalMinor)}</dd></div>
                  <div className="flex justify-between text-emerald-700"><dt>{t("Total savings", "Jumlah penjimatan")}</dt><dd className="font-bold">−{formatMYR(totals.savingsMinor)}</dd></div>
                  <div className="flex justify-between border-t border-ink/10 pt-2 font-display text-xl font-bold"><dt>{t("Order total", "Jumlah pesanan")}</dt><dd>{formatMYR(totals.subtotalMinor)}</dd></div>
                </dl>
                <p className="mt-1 text-xs text-ink/55">{t("Delivery and promotional codes are applied at checkout.", "Penghantaran dan kod promosi dikenakan semasa pembayaran.")}</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={close} className="btn btn-ghost btn-sm">{t("Continue Shopping", "Teruskan Membeli-belah")}</button>
                  <Link href="/checkout" onClick={close} className="btn btn-primary btn-sm">{t("Checkout", "Bayar")}</Link>
                </div>
              </div>
            </>
          )}
        </motion.aside>
      </motion.div>
    );
  }

function ConfirmInner({ c }: { c: ConfirmState }) {
  const lang = useLang();
  const t = useT();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const close = () => useUI.setState({ confirm: null });
  const pl = priceLine({ key: "x", kind: c.kind, id: c.id, qty: c.qty });
  if (!pl) return null;
    useDialog(ref, true, close);
    const title = pl.product ? productTitle(pl.product, lang) : pick(pl.bundle!.name, lang);
    return (
      <motion.div className="fixed inset-0 z-[95] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.3 } }}>
        <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={close} aria-hidden />
        <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={t("Added to cart", "Ditambah ke troli")} tabIndex={-1}
          className="relative w-full max-w-md rounded-[28px] bg-white p-6 text-center shadow-2xl"
          initial={{ scale: 0.8, y: 30, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.12, x: "38vw", y: "-42vh", opacity: 0.4, transition: { duration: 0.55, ease: [0.5, 0, 0.8, 0.4] } }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.15, stiffness: 400, damping: 14 }} className="mx-auto -mt-14 grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white shadow-lg ring-8 ring-white">
            <Check size={34} strokeWidth={3} aria-hidden />
          </motion.div>
          <h2 className="mt-3 font-display text-2xl font-bold">{t("Added to your cart!", "Ditambah ke troli anda!")}</h2>
          <div className="mt-4 flex items-center gap-4 rounded-2xl bg-cream p-3 text-left">
            <motion.div initial={{ y: -30, rotate: -8, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ delay: 0.1, type: "spring" }}>
              <CartThumb items={pl.items} lang={lang} />
            </motion.div>
            <div className="min-w-0">
              <p className="font-display font-bold leading-snug">{title}</p>
              <p className="text-sm text-ink/65">{t("Quantity", "Kuantiti")}: <strong>{c.qty}</strong></p>
              <p className="font-display text-xl font-bold text-grape">{formatMYR(pl.finalMinor)} <span className="text-xs font-semibold text-ink/55">{t("each", "setiap satu")}</span></p>
            </div>
          </div>
          <div className="mt-5 grid gap-2">
            <button type="button" className="btn btn-primary" data-autofocus onClick={() => { close(); router.push("/checkout"); dismissOverlays(); }}><ShoppingBag size={18} aria-hidden /> {t("Proceed to Checkout", "Teruskan ke Pembayaran")}</button>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" className="btn btn-ghost btn-sm" onClick={close}>{t("Continue Shopping", "Teruskan Membeli-belah")}</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { useUI.setState({ confirm: null, cartOpen: true }); }}><BookOpen size={16} aria-hidden /> {t("View Cart", "Lihat Troli")}</button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

function ConfirmModal() {
  const c = useUI((s) => s.confirm);
  return <AnimatePresence>{c && <ConfirmInner key={`${c.kind}-${c.id}`} c={c} />}</AnimatePresence>;
}

function Toast() {
  const msg = useUI((s) => s.toast);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[100] flex justify-center px-4" aria-live="polite" role="status">
      <AnimatePresence>
        {msg && (
          <motion.div key={msg} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-xl">
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Overlays() {
  const quick = useUI((s) => s.quick);
  const p = quick ? getProduct(quick) : undefined;
  return (
    <>
      <AnimatePresence>{p && <QuickViewPanel key={p.id} p={p} />}</AnimatePresence>
      <BookReader />
      <CartDrawer />
      <ConfirmModal />
      <Toast />
    </>
  );
}
