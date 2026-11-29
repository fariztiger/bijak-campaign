"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, ChevronLeft, ChevronRight, Minus, Plus, ShoppingBag, ShoppingCart, ZoomIn, ZoomOut } from "lucide-react";
import { BookCover } from "@/components/art/Cover";
import { BookMockup } from "@/components/art/BookMockup";
import { PriceBlock, WishButton, addToCart } from "@/components/common/ui";
import { ScaledPage } from "@/components/reader/PreviewPages";
import { AVAIL_LABEL, FORMAT_LABEL, describe, editionName, levelName, productTitle, relatedProducts, streamName, type Product } from "@/data/catalogue";
import { BANDS, LEVELS, pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { dismissOverlays, openQuick, openReader } from "@/store/ui";
import { useShop } from "@/store/shop";

const SLIDES = ["front", "angle", "p3", "p4", "p5", "detail"] as const;
type Slide = (typeof SLIDES)[number];

function Gallery({ p }: { p: Product }) {
  const lang = useLang();
  const t = useT();
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const band = BANDS[p.band];
  const names: Record<Slide, string> = {
    front: t("Front cover", "Kulit depan"), angle: t("Angled view", "Pandangan serong"), p3: t("Concept page", "Halaman konsep"),
    p4: t("Visual activity page", "Halaman aktiviti visual"), p5: t("Exercise page", "Halaman latihan"), detail: t("Illustration close-up", "Ilustrasi dekat"),
  };
  const go = (d: number) => { setZoom(false); setI((x) => (x + d + SLIDES.length) % SLIDES.length); };
  const render = (s: Slide, live = false) => {
    switch (s) {
      case "front": return <div className="h-[92%] aspect-[3/4] overflow-hidden rounded-md shadow-2xl"><BookCover product={p} lang={lang} /></div>;
      case "angle": return <div className="w-full"><BookMockup product={p} lang={lang} /></div>;
      case "p3": return <div className="h-[92%] aspect-[3/4] overflow-hidden rounded-md shadow-2xl"><ScaledPage p={p} index={3} lang={lang} live={live} /></div>;
      case "p4": return <div className="h-[92%] aspect-[3/4] overflow-hidden rounded-md shadow-2xl"><ScaledPage p={p} index={4} lang={lang} live={live} /></div>;
      case "p5": return <div className="h-[92%] aspect-[3/4] overflow-hidden rounded-md shadow-2xl"><ScaledPage p={p} index={5} lang={lang} live={live} /></div>;
      default: return <div className="h-[92%] aspect-[6/5] overflow-hidden rounded-xl shadow-2xl"><BookCover product={p} lang={lang} viewBox="190 330 410 340" /></div>;
    }
  };
  return (
    <div>
      <div
        className="relative flex aspect-[5/6] w-full items-center justify-center overflow-hidden rounded-3xl outline-offset-4"
        style={{ background: band.grad }}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${t("Product images", "Imej produk")}: ${names[SLIDES[i]]}`}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      >
        <motion.div
          key={SLIDES[i]}
          initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}
          className="flex h-full w-full items-center justify-center"
          style={{ transform: zoom ? "scale(2.1)" : "scale(1)", transformOrigin: origin, transition: "transform .35s ease", cursor: zoom ? "zoom-out" : "zoom-in" }}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
            setZoom((z) => !z);
          }}
          onMouseMove={(e) => {
            if (!zoom) return;
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
          }}
        >
          {render(SLIDES[i])}
        </motion.div>
        <button type="button" onClick={() => go(-1)} aria-label={t("Previous image", "Imej sebelumnya")} className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow"><ChevronLeft aria-hidden /></button>
        <button type="button" onClick={() => go(1)} aria-label={t("Next image", "Imej seterusnya")} className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow"><ChevronRight aria-hidden /></button>
        <button type="button" onClick={() => { setOrigin("50% 50%"); setZoom((z) => !z); }} aria-pressed={zoom} aria-label={zoom ? t("Zoom out", "Zum keluar") : t("Zoom in", "Zum masuk")} className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow">{zoom ? <ZoomOut size={18} aria-hidden /> : <ZoomIn size={18} aria-hidden />}</button>
        <span className="chip absolute bottom-3 left-3 bg-white/90">{names[SLIDES[i]]} · {i + 1}/{SLIDES.length}</span>
      </div>
      <ul className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label={t("Image thumbnails", "Lakaran kecil imej")}>
        {SLIDES.map((s, k) => (
          <li key={s} className="flex-none">
            <button type="button" onClick={() => { setZoom(false); setI(k); }} aria-label={names[s]} aria-current={k === i} className={`block h-20 w-16 overflow-hidden rounded-xl border-2 transition ${k === i ? "border-violet shadow-md" : "border-ink/10 opacity-80 hover:opacity-100"}`} style={{ background: band.grad }}>
              {s === "front" && <BookCover product={p} lang={lang} />}
              {s === "angle" && <div className="grid h-full place-items-center overflow-hidden"><div className="-mx-[30%] w-[160%]"><BookMockup product={p} lang={lang} angle={-30} /></div></div>}
              {s === "p3" && <ScaledPage p={p} index={3} lang={lang} />}
              {s === "p4" && <ScaledPage p={p} index={4} lang={lang} />}
              {s === "p5" && <ScaledPage p={p} index={5} lang={lang} />}
              {s === "detail" && <BookCover product={p} lang={lang} viewBox="190 330 410 340" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Accordion({ items }: { items: { id: string; title: string; body: React.ReactNode }[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="divide-y divide-ink/10 overflow-hidden rounded-3xl border border-ink/10 bg-white">
      {items.map((it) => {
        const on = open === it.id;
        return (
          <div key={it.id}>
            <h3>
              <button type="button" id={`acc-${it.id}`} aria-expanded={on} aria-controls={`acc-p-${it.id}`} onClick={() => setOpen(on ? null : it.id)} className="flex min-h-[52px] w-full items-center justify-between gap-3 px-5 py-3 text-left font-display text-lg font-bold hover:bg-violet/5">
                {it.title}
                <ChevronDown aria-hidden className={`flex-none transition ${on ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div id={`acc-p-${it.id}`} role="region" aria-labelledby={`acc-${it.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="px-5 pb-5 text-[15px] leading-relaxed text-ink/85">{it.body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function ProductDetail({ p, mode }: { p: Product; mode: "modal" | "page" }) {
  const lang = useLang();
  const t = useT();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const d = describe(p, lang);
  const rel = relatedProducts(p, 4);
  const H = mode === "page" ? "h1" : "h2";
  const qtyRef = useRef<HTMLInputElement>(null);
  const ul = (arr: string[]) => <ul className="list-disc space-y-1 pl-5">{arr.map((x) => <li key={x}>{x}</li>)}</ul>;

  const buyNow = () => {
    useShop.getState().addLine("product", p.id, qty);
    dismissOverlays();
    router.push("/checkout");
  };

  const sections = [
    { id: "overview", title: t("Product Overview", "Gambaran Produk"), body: <p>{d.detail}</p> },
    { id: "learn", title: t("What Your Child Will Learn", "Apa Yang Anak Anda Akan Pelajari"), body: ul(d.learn) },
    { id: "inside", title: t("Inside the Book", "Di Dalam Buku"), body: <div><p className="mb-2">{t("Topic coverage for this edition:", "Liputan topik untuk edisi ini:")}</p>{ul(d.inside)}<p className="mt-3 text-sm text-ink/70">{t("A 9-page sample is available through Preview Book.", "Contoh 9 halaman tersedia melalui Pratonton Buku.")}</p></div> },
    { id: "objectives", title: t("Learning Objectives", "Objektif Pembelajaran"), body: ul(d.learn) },
    { id: "real", title: t("Real-World Applications", "Aplikasi Dunia Sebenar"), body: <div><p className="font-bold">{d.realTitle}</p><p>{d.real}</p></div> },
    { id: "method", title: t("BIJAK Learning Method", "Kaedah Pembelajaran BIJAK"), body: ul(d.method) },
    { id: "parent", title: t("Parent Guidance", "Panduan Ibu Bapa"), body: <p>{d.parent}</p> },
    { id: "teacher", title: t("Teacher Guidance", "Panduan Guru"), body: <p>{d.teacher}</p> },
    { id: "specs", title: t("Product Specifications", "Spesifikasi Produk"), body: <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]">{d.specs.map(([k, v]) => (<div key={k} className="contents"><dt className="font-extrabold">{k}</dt><dd>{v}</dd></div>))}</dl> },
    { id: "delivery", title: t("Delivery and Access", "Penghantaran dan Akses"), body: <p>{d.delivery} <Link href="/policies/delivery" className="font-bold text-violet underline">{t("Delivery information", "Maklumat penghantaran")}</Link></p> },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Gallery p={p} />
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-violet/10 text-grape">{streamName(p)}</span>
          <span className="chip bg-ink/10">{levelName(p, lang)} · {pick(LEVELS[p.level].age, lang)}</span>
          <span className="chip bg-sun/40">{editionName(p, lang)}</span>
          <span className="chip bg-emerald-100 text-emerald-800">{pick(AVAIL_LABEL[p.availability], lang)}</span>
        </div>
        <H className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{productTitle(p, lang)}</H>
        <p className="mt-1 font-semibold text-ink/65">{editionName(p, lang)} · {t("Volume", "Jilid")} {p.volume} · {p.formats.map((f) => pick(FORMAT_LABEL[f], lang)).join(" · ")}</p>
        <div className="mt-4"><PriceBlock original={p.originalMinor} final={p.finalMinor} pct={p.discountPct} size="lg" /></div>
        <p className="mt-4 text-lg leading-relaxed">{d.intro}</p>
        <p className="mt-2 leading-relaxed text-ink/80">{d.detail}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-full border-2 border-ink/15 bg-white" role="group" aria-label={t("Quantity", "Kuantiti")}>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full hover:bg-violet/10" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t("Decrease quantity", "Kurangkan kuantiti")}><Minus size={18} aria-hidden /></button>
            <input ref={qtyRef} aria-label={t("Quantity", "Kuantiti")} inputMode="numeric" value={qty} onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); setQty(Number.isFinite(n) ? Math.min(99, Math.max(1, n)) : 1); }} className="w-10 bg-transparent text-center font-display text-lg font-bold outline-none" />
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full hover:bg-violet/10" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label={t("Increase quantity", "Tambah kuantiti")}><Plus size={18} aria-hidden /></button>
          </div>
          <button type="button" className="btn btn-primary flex-1 sm:flex-none" onClick={() => addToCart("product", p.id, qty)}><ShoppingCart size={18} aria-hidden /> {t("Add to Cart", "Tambah ke Troli")}</button>
          <button type="button" className="btn btn-sun flex-1 sm:flex-none" onClick={buyNow}><ShoppingBag size={18} aria-hidden /> {t("Buy Now", "Beli Sekarang")}</button>
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => openReader(p.slug)}><BookOpen size={16} aria-hidden /> {t("Preview Book", "Pratonton Buku")}</button>
          <WishButton slug={p.slug} label className="btn btn-sm btn-ghost" />
          {mode === "modal" && <Link href={`/product/${p.slug}`} onClick={() => dismissOverlays()} className="btn btn-sm btn-line text-violet">{t("Open full page", "Buka halaman penuh")}</Link>}
        </div>
        <p className="mt-3 text-xs font-semibold text-ink/55">{t("Prices in Malaysian Ringgit (MYR). Original retail price RM49.90.", "Harga dalam Ringgit Malaysia (MYR). Harga runcit asal RM49.90.")}</p>
      </div>

      <div className="lg:col-span-2">
        <Accordion items={sections} />
        <h3 className="mb-4 mt-10 text-2xl font-bold">{t("Related Products", "Produk Berkaitan")}</h3>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {rel.map((r) => (
            <li key={r.id}>
              <button type="button" onClick={() => (mode === "modal" ? openQuick(r.slug) : router.push(`/product/${r.slug}`))} className="block w-full overflow-hidden rounded-2xl border border-ink/10 bg-white text-left transition hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden" style={{ background: BANDS[r.band].grad }}>
                  <div className="mx-auto h-full w-[60%] py-2"><BookCover product={r} lang={lang} /></div>
                </div>
                <div className="p-3"><p className="text-sm font-bold">{productTitle(r, lang)}</p><p className="text-xs text-ink/60">{editionName(r, lang)}</p></div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
