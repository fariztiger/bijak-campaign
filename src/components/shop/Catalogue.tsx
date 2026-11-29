"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Filter, Search, X } from "lucide-react";
import { Mascot } from "@/components/art/Mascots";
import { Breadcrumbs } from "@/components/common/ui";
import { useDialog, useScrollLock } from "@/components/common/hooks";
import { PRODUCTS, searchText, AVAIL_LABEL, FORMAT_LABEL, type Product } from "@/data/catalogue";
import { BANDS, EDITIONS, EDITION_KEYS, LEVELS, LEVEL_KEYS, STREAMS, pick, type Band, type EditionKey, type Format, type LevelKey, type Stream } from "@/data/meta";
import { useB, useLang, useT } from "@/lib/i18n";
import { formatMYR } from "@/lib/pricing";
import { ProductCard } from "./ProductCard";

interface F {
  q: string; streams: Stream[]; bands: Band[]; levels: LevelKey[]; editions: EditionKey[];
  min: number; max: number; disc: number; formats: Format[]; avail: ("available" | "preorder")[]; sort: string;
}
const MIN = 4200, MAX = 4800;
const EMPTY: F = { q: "", streams: [], bands: [], levels: [], editions: [], min: MIN, max: MAX, disc: 0, formats: [], avail: [], sort: "featured" };

const list = <T extends string>(v: string | null, ok: readonly string[]) => (v ? (v.split(",").filter((x) => ok.includes(x)) as T[]) : []);
function fromParams(sp: URLSearchParams): F {
  return {
    ...EMPTY,
    q: sp.get("q") ?? "",
    streams: list<Stream>(sp.get("stream"), ["math", "sains"]),
    bands: list<Band>(sp.get("band"), ["kg", "lp", "up", "ls", "us"]),
    levels: list<LevelKey>(sp.get("level"), LEVEL_KEYS),
    editions: list<EditionKey>(sp.get("edition"), EDITION_KEYS),
    formats: list<Format>(sp.get("format"), ["printable", "digital", "interactive"]),
    sort: sp.get("sort") ?? "featured",
  };
}

function apply(f: F): Product[] {
  const words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const out = PRODUCTS.filter((p) => {
    if (words.length && !words.every((w) => searchText(p).includes(w))) return false;
    if (f.streams.length && !f.streams.includes(p.stream)) return false;
    if (f.bands.length && !f.bands.includes(p.band)) return false;
    if (f.levels.length && !f.levels.includes(p.level)) return false;
    if (f.editions.length && !f.editions.includes(p.edition)) return false;
    if (p.finalMinor < f.min || p.finalMinor > f.max) return false;
    if (p.discountPct < f.disc) return false;
    if (f.formats.length && !f.formats.some((x) => p.formats.includes(x))) return false;
    if (f.avail.length && !f.avail.includes(p.availability)) return false;
    return true;
  });
  const s = f.sort;
  out.sort((a, b) =>
    s === "newest" ? b.release - a.release
    : s === "price-asc" ? a.finalMinor - b.finalMinor || a.featured - b.featured
    : s === "price-desc" ? b.finalMinor - a.finalMinor || a.featured - b.featured
    : s === "discount" ? b.discountPct - a.discountPct || a.featured - b.featured
    : a.featured - b.featured);
  return out;
}

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-ink/10 pb-4">
      <legend className="mb-2 font-display text-base font-bold">{title}</legend>
      <div className="space-y-1.5">{children}</div>
    </fieldset>
  );
}
function Check({ label, checked, onChange, count }: { label: string; checked: boolean; onChange: () => void; count?: number }) {
  return (
    <label className="flex min-h-[32px] cursor-pointer items-center gap-2.5 text-sm font-semibold">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4.5 w-4.5 accent-[#6c3df0]" style={{ width: 18, height: 18 }} />
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-xs text-ink/45">{count}</span>}
    </label>
  );
}

function FilterPanel({ f, set }: { f: F; set: (p: Partial<F>) => void }) {
  const t = useT();
  const b = useB();
  const cnt = (fn: (p: Product) => boolean) => PRODUCTS.filter(fn).length;
  return (
    <div className="space-y-4">
      <Group title={t("Subject", "Subjek")}>
        {(["math", "sains"] as Stream[]).map((s) => <Check key={s} label={`${STREAMS[s].name} — ${b(STREAMS[s].full)}`} checked={f.streams.includes(s)} onChange={() => set({ streams: toggle(f.streams, s) })} count={cnt((p) => p.stream === s)} />)}
      </Group>
      <Group title={t("Educational stage", "Peringkat pendidikan")}>
        {(Object.keys(BANDS) as Band[]).map((k) => <Check key={k} label={b(BANDS[k].label)} checked={f.bands.includes(k)} onChange={() => set({ bands: toggle(f.bands, k) })} count={cnt((p) => p.band === k)} />)}
      </Group>
      <Group title={t("Individual level", "Peringkat individu")}>
        <div className="grid grid-cols-2 gap-x-2">
          {LEVEL_KEYS.map((k) => <Check key={k} label={b(LEVELS[k].label)} checked={f.levels.includes(k)} onChange={() => set({ levels: toggle(f.levels, k) })} />)}
        </div>
      </Group>
      <Group title={t("Edition", "Edisi")}>
        {EDITION_KEYS.map((k) => <Check key={k} label={b(EDITIONS[k].name)} checked={f.editions.includes(k)} onChange={() => set({ editions: toggle(f.editions, k) })} count={cnt((p) => p.edition === k)} />)}
      </Group>
      <Group title={t("Price range", "Julat harga")}>
        <div className="space-y-2">
          <label className="block text-xs font-bold">{t("From", "Dari")} {formatMYR(f.min)}<input type="range" min={MIN} max={MAX} step={10} value={f.min} onChange={(e) => set({ min: Math.min(+e.target.value, f.max) })} className="mt-1 w-full accent-[#6c3df0]" aria-label={t("Minimum price", "Harga minimum")} /></label>
          <label className="block text-xs font-bold">{t("To", "Hingga")} {formatMYR(f.max)}<input type="range" min={MIN} max={MAX} step={10} value={f.max} onChange={(e) => set({ max: Math.max(+e.target.value, f.min) })} className="mt-1 w-full accent-[#6c3df0]" aria-label={t("Maximum price", "Harga maksimum")} /></label>
        </div>
      </Group>
      <Group title={t("Discount", "Diskaun")}>
        {[0, 5, 8, 10, 12, 15].map((d) => (
          <label key={d} className="flex min-h-[32px] cursor-pointer items-center gap-2.5 text-sm font-semibold">
            <input type="radio" name="disc" checked={f.disc === d} onChange={() => set({ disc: d })} style={{ width: 18, height: 18, accentColor: "#6c3df0" }} />
            {d === 0 ? t("Any discount", "Sebarang diskaun") : `${d}% ${t("or more", "atau lebih")}`}
          </label>
        ))}
      </Group>
      <Group title={t("Format", "Format")}>
        {(["printable", "digital", "interactive"] as Format[]).map((x) => <Check key={x} label={b(FORMAT_LABEL[x])} checked={f.formats.includes(x)} onChange={() => set({ formats: toggle(f.formats, x) })} count={cnt((p) => p.formats.includes(x))} />)}
      </Group>
      <Group title={t("Availability", "Ketersediaan")}>
        {(["available", "preorder"] as const).map((x) => <Check key={x} label={b(AVAIL_LABEL[x])} checked={f.avail.includes(x)} onChange={() => set({ avail: toggle(f.avail, x) })} count={cnt((p) => p.availability === x)} />)}
      </Group>
    </div>
  );
}

function Drawer({ f, set, count, onClear, close }: { f: F; set: (p: Partial<F>) => void; count: number; onClear: () => void; close: () => void }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  useScrollLock(true);
  useDialog(ref, true, close);
  return (
    <motion.div className="fixed inset-0 z-[85] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-ink/55" onClick={close} aria-hidden />
      <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={t("Filters", "Penapis")} tabIndex={-1} className="absolute inset-x-0 bottom-0 top-10 flex flex-col rounded-t-[28px] bg-cream" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 32, stiffness: 320 }}>
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
          <h2 className="font-display text-xl font-bold">{t("Filters", "Penapis")}</h2>
          <button type="button" onClick={close} data-autofocus aria-label={t("Close filters", "Tutup penapis")} className="grid h-10 w-10 place-items-center rounded-full bg-white"><X aria-hidden /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4"><FilterPanel f={f} set={set} /></div>
        <div className="grid grid-cols-2 gap-3 border-t border-ink/10 bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={onClear} className="btn btn-ghost">{t("Clear all", "Kosongkan")}</button>
          <button type="button" onClick={close} className="btn btn-primary">{t("Show", "Papar")} {count} {t("books", "buku")}</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Catalogue() {
  const t = useT();
  const b = useB();
  const lang = useLang();
  const sp = useSearchParams();
  const key = sp.toString();
  const [f, setF] = useState<F>(() => fromParams(sp));
  const [drawer, setDrawer] = useState(false);
  useEffect(() => { setF(fromParams(new URLSearchParams(key))); }, [key]);
  const set = (p: Partial<F>) => setF((x) => ({ ...x, ...p }));
  const clear = () => setF({ ...EMPTY });
  const results = useMemo(() => apply(f), [f]);

  const chips: { label: string; off: () => void }[] = [];
  if (f.q.trim()) chips.push({ label: `“${f.q.trim()}”`, off: () => set({ q: "" }) });
  f.streams.forEach((s) => chips.push({ label: STREAMS[s].name, off: () => set({ streams: f.streams.filter((x) => x !== s) }) }));
  f.bands.forEach((s) => chips.push({ label: b(BANDS[s].label), off: () => set({ bands: f.bands.filter((x) => x !== s) }) }));
  f.levels.forEach((s) => chips.push({ label: b(LEVELS[s].label), off: () => set({ levels: f.levels.filter((x) => x !== s) }) }));
  f.editions.forEach((s) => chips.push({ label: b(EDITIONS[s].name), off: () => set({ editions: f.editions.filter((x) => x !== s) }) }));
  f.formats.forEach((s) => chips.push({ label: b(FORMAT_LABEL[s]), off: () => set({ formats: f.formats.filter((x) => x !== s) }) }));
  f.avail.forEach((s) => chips.push({ label: b(AVAIL_LABEL[s]), off: () => set({ avail: f.avail.filter((x) => x !== s) }) }));
  if (f.disc) chips.push({ label: `${f.disc}%+`, off: () => set({ disc: 0 }) });
  if (f.min !== MIN || f.max !== MAX) chips.push({ label: `${formatMYR(f.min)} – ${formatMYR(f.max)}`, off: () => set({ min: MIN, max: MAX }) });

  const only = f.streams.length === 1 ? f.streams[0] : null;
  const title = only === "math" ? t("BIJAK Math Collection", "Koleksi BIJAK Math") : only === "sains" ? t("BIJAK Sains Collection", "Koleksi BIJAK Sains") : t("All Learning Collections", "Semua Koleksi Pembelajaran");
  const sub = only ? b(STREAMS[only].blurb) : t("Mathematics and Science books for every stage, from kindergarten to Form 5.", "Buku Matematik dan Sains untuk setiap peringkat, dari tadika hingga Tingkatan 5.");

  return (
    <div>
      <section className="relative overflow-hidden" style={{ background: only === "sains" ? "linear-gradient(120deg,#d1fae5,#a7f3d0 50%,#bae6fd)" : only === "math" ? "linear-gradient(120deg,#fde68a,#fbcfe8 55%,#ddd6fe)" : "linear-gradient(120deg,#ddd6fe,#fbcfe8 50%,#fde68a)" }}>
        <div className="container-x relative py-8 sm:py-12">
          <Breadcrumbs items={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Shop", "Kedai"), href: only ? "/shop" : undefined }, ...(only ? [{ label: STREAMS[only].name }] : [])]} />
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-lg text-ink/75">{sub}</p>
          <Mascot k={only === "sains" ? "luna" : only === "math" ? "numi" : "nova"} size={150} className="float-a absolute -bottom-2 right-4 hidden md:block" />
        </div>
      </section>

      <div className="container-x py-8">
        <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
          <aside className="hidden lg:block" aria-label={t("Filters", "Penapis")}>
            <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto rounded-3xl border border-ink/10 bg-white p-5 no-scrollbar">
              <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl font-bold">{t("Filters", "Penapis")}</h2>{chips.length > 0 && <button type="button" onClick={clear} className="text-sm font-bold text-violet underline">{t("Clear all", "Kosongkan")}</button>}</div>
              <FilterPanel f={f} set={set} />
            </div>
          </aside>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex min-w-[200px] flex-1 items-center rounded-full border-2 border-ink/15 bg-white px-4 focus-within:border-violet">
                <Search size={18} className="text-ink/50" aria-hidden />
                <label htmlFor="cat-q" className="sr-only">{t("Search the catalogue", "Cari katalog")}</label>
                <input id="cat-q" value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder={t("Search by title, topic or level", "Cari ikut tajuk, topik atau peringkat")} className="h-11 min-w-0 flex-1 bg-transparent px-3 outline-none" />
                {f.q && <button type="button" onClick={() => set({ q: "" })} aria-label={t("Clear search", "Kosongkan carian")}><X size={16} aria-hidden /></button>}
              </div>
              <button type="button" onClick={() => setDrawer(true)} className="btn btn-ghost btn-sm lg:hidden"><Filter size={16} aria-hidden /> {t("Filters", "Penapis")}{chips.length > 0 && <span className="chip bg-violet text-white">{chips.length}</span>}</button>
              <label className="flex items-center gap-2 text-sm font-bold">
                <span className="hidden sm:inline">{t("Sort by", "Susun mengikut")}</span>
                <select value={f.sort} onChange={(e) => set({ sort: e.target.value })} className="field !w-auto !py-2 !text-sm">
                  <option value="featured">{t("Featured", "Pilihan")}</option>
                  <option value="newest">{t("Newest", "Terbaharu")}</option>
                  <option value="price-asc">{t("Price: Low to High", "Harga: Rendah ke Tinggi")}</option>
                  <option value="price-desc">{t("Price: High to Low", "Harga: Tinggi ke Rendah")}</option>
                  <option value="discount">{t("Highest Discount", "Diskaun Tertinggi")}</option>
                </select>
              </label>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2" aria-live="polite">
              <p className="mr-2 text-sm font-extrabold">{results.length} {results.length === 1 ? t("book", "buku") : t("books", "buku")}</p>
              {chips.map((c, i) => (
                <button key={i} type="button" onClick={c.off} className="chip bg-violet/10 py-1.5 text-grape hover:bg-violet/20" aria-label={`${t("Remove filter", "Buang penapis")} ${c.label}`}>{c.label} <X size={12} aria-hidden /></button>
              ))}
              {chips.length > 1 && <button type="button" onClick={clear} className="text-sm font-bold text-violet underline">{t("Clear all filters", "Kosongkan semua penapis")}</button>}
            </div>
            {results.length === 0 ? (
              <div className="mt-8 rounded-3xl border-2 border-dashed border-ink/20 bg-white p-10 text-center">
                <Mascot k="mochi" size={140} className="float-a mx-auto" />
                <h2 className="mt-3 text-2xl font-bold">{t("No books match these filters yet", "Tiada buku sepadan dengan penapis ini")}</h2>
                <p className="mx-auto mt-2 max-w-md text-ink/70">{t("Try removing a filter, widening the price range, or searching for a different topic such as “fractions” or “electricity”.", "Cuba buang penapis, luaskan julat harga, atau cari topik lain seperti “pecahan” atau “elektrik”.")}</p>
                <button type="button" onClick={clear} className="btn btn-primary mt-5">{t("Clear all filters", "Kosongkan semua penapis")}</button>
              </div>
            ) : (
              <ul className="mt-5 grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {results.map((p) => (
                    <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.28 }}>
                      <ProductCard p={p} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>
      </div>
      <AnimatePresence>{drawer && <Drawer f={f} set={set} count={results.length} onClear={clear} close={() => setDrawer(false)} />}</AnimatePresence>
      <span className="hidden">{lang}{pick(["", ""], lang)}</span>
    </div>
  );
}
