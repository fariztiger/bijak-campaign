"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Minimize, PanelBottom, ShoppingCart, X, ZoomIn, ZoomOut, ShoppingBag } from "lucide-react";
import { getProduct, productTitle, type Product } from "@/data/catalogue";
import { BANDS } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { closeReader, dismissOverlays, readerToProduct, useUI as useUIStore } from "@/store/ui";
import { useRouter } from "next/navigation";
import { useShop } from "@/store/shop";
import { useDialog, useReducedMotion, useScrollLock } from "@/components/common/hooks";
import { addToCart } from "@/components/common/ui";
import { formatMYR } from "@/lib/pricing";
import { PAGE_COUNT, PAGE_H, PAGE_W, PageView, ScaledPage } from "./PreviewPages";

const LAST = PAGE_COUNT - 1;
const spreadOf = (cur: number) => (cur === 0 ? 0 : Math.ceil(cur / 2));
const L = (s: number) => (s === 0 ? null : 2 * s - 1);
const R = (s: number) => (2 * s <= LAST ? 2 * s : null);
const curOfSpread = (s: number) => (s === 0 ? 0 : 2 * s - 1);

type Flip = { dir: 1 | -1; to: number } | null;

function PageBox({ p, index, w, lang, live, gutter }: { p: Product; index: number | null; w: number; lang: "en" | "ms"; live?: boolean; gutter?: "left" | "right" }) {
  const h = (w * PAGE_H) / PAGE_W;
  const s = w / PAGE_W;
  if (index === null) return <div style={{ width: w, height: h }} />;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", background: "#fffdf8" }}>
      <div style={{ width: PAGE_W, height: PAGE_H, transform: `scale(${s})`, transformOrigin: "0 0", pointerEvents: live ? "auto" : "none" }}>
        <PageView p={p} index={index} lang={lang} live={live} />
      </div>
      {gutter && index !== 0 && <div aria-hidden style={{ position: "absolute", top: 0, bottom: 0, [gutter === "left" ? "left" : "right"]: 0, width: "9%", background: `linear-gradient(${gutter === "left" ? "90deg" : "270deg"}, rgba(0,0,0,.22), rgba(0,0,0,0))`, pointerEvents: "none" }} />}
    </div>
  );
}

function Reader({ product }: { product: Product }) {
  const lang = useLang();
  const t = useT();
  const reduce = useReducedMotion();
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [cur, setCur] = useState(0);
  const [flip, setFlip] = useState<Flip>(null);
  const [zoom, setZoom] = useState(1);
  const [thumbs, setThumbs] = useState(true);
  const [full, setFull] = useState(false);
  const [vp, setVp] = useState({ w: 1200, h: 800 });
  const touch = useRef<{ x: number; y: number } | null>(null);
  const band = BANDS[product.band];

  useScrollLock(true);
  useDialog(root, true, closeReader);

  useEffect(() => {
    const f = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  useEffect(() => {
    if (vp.w < 700) setThumbs(false);
  }, [vp.w]);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const f = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);

  const wide = vp.w >= 900 && vp.w / vp.h > 1.15;
  const spread = spreadOf(cur);
  const maxSpread = spreadOf(LAST);

  // base page width fits stage
  const pw = useMemo(() => {
    const aw = Math.max(200, size.w - 24), ah = Math.max(260, size.h - 24);
    const byH = (ah * PAGE_W) / PAGE_H;
    const byW = wide ? aw / 2 : aw;
    return Math.floor(Math.min(byH, byW)) * zoom;
  }, [size, wide, zoom]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (flip) return;
      const to = wide ? curOfSpread(spread + dir) : cur + dir;
      if (to < 0 || to > LAST || (wide && (spread + dir < 0 || spread + dir > maxSpread))) return;
      if (reduce) { setCur(to); return; }
      setFlip({ dir, to });
    },
    [flip, wide, spread, cur, maxSpread, reduce],
  );
  const jump = (i: number) => { if (!flip) setCur(wide ? curOfSpread(spreadOf(i)) : i); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(2.2, +(z + 0.4).toFixed(1)));
      else if (e.key === "-") setZoom((z) => Math.max(1, +(z - 0.4).toFixed(1)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else root.current?.requestFullscreen?.().catch(() => {});
  };

  const canPrev = wide ? spread > 0 : cur > 0;
  const canNext = wide ? spread < maxSpread : cur < LAST;
  const label = cur === 0 && !flip
    ? t("Cover", "Kulit")
    : wide && spread > 0
      ? `${t("Pages", "Halaman")} ${L(spread)}${R(spread) ? "–" + R(spread) : ""} ${t("of", "daripada")} ${LAST}`
      : `${t("Page", "Halaman")} ${cur} ${t("of", "daripada")} ${LAST}`;

  const commit = () => { if (flip) { setCur(flip.to); setFlip(null); } };
  const dur = 0.85;
  const ease = [0.45, 0.05, 0.25, 1] as const;

  /* ---------- render pages ---------- */
  let book: React.ReactNode = null;
  if (pw > 0 && size.w > 0) {
    if (wide) {
      const s = spread;
      const tgt = flip ? spreadOf(flip.to) : s;
      const leftIdx = flip ? (flip.dir === 1 ? L(s) : L(s - 1)) : L(s);
      const rightIdx = flip ? (flip.dir === 1 ? R(s + 1) : R(s)) : R(s);
      const frontIdx = flip ? (flip.dir === 1 ? R(s) : L(s)) : null;
      const backIdx = flip ? (flip.dir === 1 ? L(s + 1) : R(s - 1)) : null;
      book = (
        <motion.div style={{ width: pw * 2, height: (pw * PAGE_H) / PAGE_W, position: "relative", perspective: pw * 4 }} animate={{ x: tgt === 0 ? -pw / 2 : 0 }} transition={{ duration: reduce ? 0 : dur, ease }} className="flex-none">
          <div style={{ position: "absolute", left: 0, top: 0, boxShadow: leftIdx !== null ? "0 20px 50px rgba(0,0,0,.45)" : "none" }}>
            <PageBox p={product} index={leftIdx} w={pw} lang={lang} live={!flip} gutter="right" />
          </div>
          <div style={{ position: "absolute", left: pw, top: 0, boxShadow: "0 20px 50px rgba(0,0,0,.45)" }}>
            <PageBox p={product} index={rightIdx} w={pw} lang={lang} live={!flip} gutter="left" />
          </div>
          {flip && (
            <motion.div
              key={`${flip.dir}-${flip.to}`}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: flip.dir === 1 ? -180 : 180 }}
              transition={{ duration: dur, ease }}
              onAnimationComplete={commit}
              style={{ position: "absolute", top: 0, left: flip.dir === 1 ? pw : 0, width: pw, height: (pw * PAGE_H) / PAGE_W, transformStyle: "preserve-3d", transformOrigin: flip.dir === 1 ? "left center" : "right center", zIndex: 5 }}
            >
              <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
                <PageBox p={product} index={frontIdx} w={pw} lang={lang} gutter={flip.dir === 1 ? "left" : "right"} />
              </div>
              <div style={{ position: "absolute", inset: 0, transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
                <PageBox p={product} index={backIdx} w={pw} lang={lang} gutter={flip.dir === 1 ? "right" : "left"} />
              </div>
            </motion.div>
          )}
        </motion.div>
      );
    } else {
      const under = flip ? (flip.dir === 1 ? flip.to : cur) : cur;
      const h = (pw * PAGE_H) / PAGE_W;
      book = (
        <div style={{ width: pw, height: h, position: "relative", perspective: pw * 3, boxShadow: "0 18px 44px rgba(0,0,0,.45)" }} className="flex-none">
          <PageBox p={product} index={under} w={pw} lang={lang} live={!flip} />
          {flip && (
            <motion.div
              key={`${flip.dir}-${flip.to}`}
              initial={{ rotateY: flip.dir === 1 ? 0 : -180 }}
              animate={{ rotateY: flip.dir === 1 ? -180 : 0 }}
              transition={{ duration: dur * 0.85, ease }}
              onAnimationComplete={commit}
              style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "left center", zIndex: 5 }}
            >
              <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
                <PageBox p={product} index={flip.dir === 1 ? cur : flip.to} w={pw} lang={lang} />
              </div>
              <div style={{ position: "absolute", inset: 0, transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: "linear-gradient(90deg,#e8dfc9,#fffdf8)" }} />
            </motion.div>
          )}
        </div>
      );
    }
  }

  const onPointerDown = (e: React.PointerEvent) => { touch.current = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = touch.current; touch.current = null;
    if (!s || zoom > 1) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5 && e.pointerType !== "mouse") go(dx < 0 ? 1 : -1);
  };

  const iconBtn = "grid h-11 w-11 place-items-center rounded-full bg-white/12 text-white transition hover:bg-white/25 disabled:opacity-35";

  return (
    <motion.div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={`${t("Book preview", "Pratonton buku")}: ${productTitle(product, lang)}`}
      tabIndex={-1}
      className="on-dark fixed inset-0 z-[90] flex flex-col text-white"
      style={{ background: `radial-gradient(1200px 700px at 50% 30%, ${band.accent}55, transparent 60%), linear-gradient(160deg,#0d0a2e,#1a1350 55%,#08081f)` }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      {/* top bar */}
      <div className="flex flex-none items-center gap-2 px-3 py-2 sm:px-5">
        <button type="button" onClick={closeReader} className="btn btn-sm bg-white/15 text-white hover:bg-white/25" data-autofocus>
          <X size={18} aria-hidden /> <span className="hidden sm:inline">{t("Close preview", "Tutup pratonton")}</span><span className="sm:hidden">{t("Close", "Tutup")}</span>
        </button>
        <button type="button" onClick={() => readerToProduct(product.slug)} className="btn btn-sm hidden bg-white/15 text-white hover:bg-white/25 md:inline-flex">
          <ChevronLeft size={16} aria-hidden /> {t("Back to product", "Kembali ke produk")}
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate font-display text-sm font-bold sm:text-base">{productTitle(product, lang)}</p>
          <p className="text-xs font-semibold text-white/70" aria-live="polite">{label}</p>
        </div>
        <button type="button" onClick={() => { addToCart("product", product.id, 1); }} className="btn btn-sm btn-sun">
          <ShoppingCart size={16} aria-hidden /> <span className="hidden sm:inline">{t("Add to Cart", "Tambah ke Troli")} · {formatMYR(product.finalMinor)}</span><span className="sm:hidden">{formatMYR(product.finalMinor)}</span>
        </button>
      </div>

      {/* stage */}
      <div className="relative min-h-0 flex-1">
        <div ref={stage} className="absolute inset-0 flex overflow-auto" onPointerDown={onPointerDown} onPointerUp={onPointerUp} style={{ touchAction: zoom > 1 ? "pan-x pan-y" : "pan-y" }}>
          <motion.div className="m-auto p-3" initial={{ opacity: 0, scale: 0.88, rotateY: -14 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: reduce ? 0 : 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
            {book}
          </motion.div>
        </div>
        <button type="button" onClick={() => go(-1)} disabled={!canPrev || !!flip} aria-label={t("Previous page", "Halaman sebelumnya")} className={`${iconBtn} absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur sm:left-4`}>
          <ChevronLeft aria-hidden />
        </button>
        <button type="button" onClick={() => go(1)} disabled={!canNext || !!flip} aria-label={t("Next page", "Halaman seterusnya")} className={`${iconBtn} absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur sm:right-4`}>
          <ChevronRight aria-hidden />
        </button>
        {cur === 0 && !flip && (
          <p className="pointer-events-none absolute bottom-3 left-0 right-0 text-center text-sm font-bold text-white/80">{t("Tap › or press the right arrow to open the book", "Ketik › atau tekan anak panah kanan untuk membuka buku")}</p>
        )}
      </div>

      {/* thumbnails */}
      {thumbs && (
        <div className="flex-none border-t border-white/10 bg-black/30 px-3 py-2">
          <ul className="no-scrollbar mx-auto flex max-w-full gap-2 overflow-x-auto" aria-label={t("Page thumbnails", "Lakaran kecil halaman")}>
            {Array.from({ length: PAGE_COUNT }, (_, i) => {
              const active = wide ? spreadOf(i) === spread : i === cur;
              return (
                <li key={i} className="flex-none">
                  <button type="button" onClick={() => jump(i)} aria-label={i === 0 ? t("Cover", "Kulit") : `${t("Page", "Halaman")} ${i}`} aria-current={active} className={`block w-14 overflow-hidden rounded-md border-2 transition sm:w-16 ${active ? "border-sun" : "border-white/20 opacity-70 hover:opacity-100"}`}>
                    <ScaledPage p={product} index={i} lang={lang} />
                  </button>
                  <p className="mt-0.5 text-center text-[10px] font-bold text-white/70">{i === 0 ? "◼" : i}</p>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* controls */}
      <div className="flex flex-none flex-wrap items-center justify-center gap-2 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:gap-3">
        <button type="button" className={iconBtn} onClick={() => go(-1)} disabled={!canPrev || !!flip} aria-label={t("Previous page", "Halaman sebelumnya")}><ChevronLeft aria-hidden /></button>
        <span className="min-w-[8.5rem] text-center text-sm font-extrabold" aria-hidden>{label}</span>
        <button type="button" className={iconBtn} onClick={() => go(1)} disabled={!canNext || !!flip} aria-label={t("Next page", "Halaman seterusnya")}><ChevronRight aria-hidden /></button>
        <span className="mx-1 hidden h-6 w-px bg-white/20 sm:block" />
        <button type="button" className={iconBtn} onClick={() => setZoom((z) => Math.max(1, +(z - 0.4).toFixed(1)))} disabled={zoom <= 1} aria-label={t("Zoom out", "Zum keluar")}><ZoomOut aria-hidden /></button>
        <span className="w-12 text-center text-xs font-extrabold">{Math.round(zoom * 100)}%</span>
        <button type="button" className={iconBtn} onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.4).toFixed(1)))} disabled={zoom >= 2.2} aria-label={t("Zoom in", "Zum masuk")}><ZoomIn aria-hidden /></button>
        <button type="button" className={iconBtn} onClick={() => setThumbs((v) => !v)} aria-pressed={thumbs} aria-label={t("Toggle thumbnails", "Togol lakaran kecil")}><PanelBottom aria-hidden /></button>
        <button type="button" className={iconBtn} onClick={toggleFull} aria-label={full ? t("Exit fullscreen", "Keluar skrin penuh") : t("Fullscreen", "Skrin penuh")}>{full ? <Minimize aria-hidden /> : <Expand aria-hidden />}</button>
        <button type="button" className="btn btn-sm hidden bg-white/15 text-white hover:bg-white/25 lg:inline-flex" onClick={() => { useShop.getState().addLine("product", product.id, 1); dismissOverlays(); router.push("/checkout"); }}>
          <ShoppingBag size={16} aria-hidden /> {t("Buy now", "Beli sekarang")}
        </button>
      </div>
    </motion.div>
  );
}

export default function BookReader() {
  const slug = useUIStore((s) => s.reader);
  const product = slug ? getProduct(slug) : undefined;
  return <AnimatePresence>{product && <Reader key={product.id} product={product} />}</AnimatePresence>;
}
