"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Menu, Search, ShoppingCart, X } from "lucide-react";
import { BookCover } from "@/components/art/Cover";
import { useDialog, useScrollLock } from "@/components/common/hooks";
import { PRODUCTS, getProduct, productTitle, searchText } from "@/data/catalogue";
import { BANDS, EDITIONS, EDITION_KEYS, LEVELS, LEVEL_KEYS, pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { useShop } from "@/store/shop";
import { openQuick, useUI } from "@/store/ui";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden>
        <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc933" /><stop offset="1" stopColor="#ff4fa3" /></linearGradient></defs>
        <rect x="3" y="3" width="42" height="42" rx="14" fill="url(#lg)" />
        <path d="M15 12h10a7 7 0 0 1 3 13 7.5 7.5 0 0 1-3 11H15z" fill="#fff" />
        <path d="M20 17v5h5a2.5 2.5 0 0 0 0-5zM20 27v5h5.5a2.5 2.5 0 0 0 0-5z" fill="#6c3df0" />
        <path d="M36 9l1.6 3.4L41 14l-3.4 1.6L36 19l-1.6-3.4L31 14l3.4-1.6z" fill="#1b1340" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-2xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>BIJAK</span>
        <span className={`block text-[10px] font-extrabold uppercase tracking-[0.28em] ${light ? "text-white/75" : "text-violet"}`}>Production</span>
      </span>
    </span>
  );
}

export function LangToggle({ className = "" }: { className?: string }) {
  const lang = useLang();
  const setLang = useShop((s) => s.setLang);
  return (
    <div role="group" aria-label="Language / Bahasa" className={`inline-flex rounded-full border-2 border-current p-0.5 text-xs font-extrabold ${className}`}>
      {(["en", "ms"] as const).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} aria-label={l === "en" ? "English" : "Bahasa Melayu"} className={`min-h-[30px] min-w-[38px] rounded-full px-2 ${lang === l ? "bg-ink text-white" : "opacity-70 hover:opacity-100"}`}>
          {l === "en" ? "EN" : "BM"}
        </button>
      ))}
    </div>
  );
}

function SearchBox({ onDone }: { onDone?: () => void }) {
  const t = useT();
  const lang = useLang();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const sugg = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return PRODUCTS.filter((p) => s.split(/\s+/).every((w) => searchText(p).includes(w))).slice(0, 5);
  }, [q]);
  return (
    <div className="relative w-full">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.push(`/shop${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
          setOpen(false);
          onDone?.();
        }}
      >
        <label htmlFor="site-search" className="sr-only">{t("Search books", "Cari buku")}</label>
        <div className="flex items-center rounded-full border-2 border-ink/15 bg-white pl-4 pr-1 focus-within:border-violet">
          <Search size={18} className="text-ink/50" aria-hidden />
          <input id="site-search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} placeholder={t("Search maths, science, Standard 3…", "Cari matematik, sains, Darjah 3…")} className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" autoComplete="off" />
          <button type="submit" className="btn btn-sm btn-primary !min-h-[36px]">{t("Search", "Cari")}</button>
        </div>
      </form>
      {open && sugg.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl" role="listbox">
          {sugg.map((p) => (
            <li key={p.id} role="option" aria-selected="false">
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setOpen(false); setQ(""); onDone?.(); openQuick(p.slug); }} className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-violet/10">
                <span className="block h-12 w-9 flex-none overflow-hidden rounded"><BookCover product={p} lang={lang} /></span>
                <span><span className="block text-sm font-bold">{productTitle(p, lang)}</span><span className="block text-xs text-ink/60">{pick(EDITIONS[p.edition].name, lang)}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const MiniCover = ({ slug }: { slug: string }) => {
  const lang = useLang();
  const p = getProduct(slug);
  if (!p) return null;
  return <span className="block aspect-[3/4] w-16 flex-none overflow-hidden rounded-lg shadow-lg ring-2 ring-white"><BookCover product={p} lang={lang} /></span>;
};

function Mega({ kind, close }: { kind: "level" | "col"; close: () => void }) {
  const t = useT();
  const lang = useLang();
  const groups = [
    { band: "kg", cover: "math-ages-4-5", href: "/shop?band=kg", levels: ["k1", "k2"] },
    { band: "lp", cover: "math-standard-1", href: "/shop?band=lp", levels: ["s1", "s2", "s3"] },
    { band: "up", cover: "sains-standard-4", href: "/shop?band=up", levels: ["s4", "s5", "s6"] },
    { band: "ls", cover: "math-form-1", href: "/shop?band=ls", levels: ["f1", "f2", "f3"] },
    { band: "us", cover: "sains-form-4", href: "/shop?band=us", levels: ["f4", "f5"] },
  ] as const;
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="absolute left-0 right-0 top-full z-40 border-t border-ink/10 bg-white shadow-2xl">
      <div className="container-x py-6">
        {kind === "level" ? (
          <div className="grid grid-cols-5 gap-4">
            {groups.map((g) => (
              <div key={g.band} className="rounded-2xl p-3" style={{ background: BANDS[g.band].grad }}>
                <Link href={g.href} onClick={close} className="flex items-start gap-3">
                  <MiniCover slug={g.cover} />
                  <span className={BANDS[g.band].dark ? "text-white" : "text-ink"}>
                    <span className="block font-display text-base font-bold leading-tight">{pick(BANDS[g.band].label, lang)}</span>
                    <span className="mt-1 block text-xs font-semibold opacity-85">{pick(BANDS[g.band].universe, lang)}</span>
                  </span>
                </Link>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {g.levels.map((lv) => (
                    <Link key={lv} href={`/shop?level=${lv}`} onClick={close} className="chip bg-white/90 text-ink hover:bg-sun">{pick(LEVELS[lv].label, lang)}</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-[2fr_1fr] gap-6">
            <ul className="grid grid-cols-4 gap-3">
              {EDITION_KEYS.map((k) => (
                <li key={k}>
                  <Link href={`/shop?edition=${k}`} onClick={close} className="block rounded-2xl p-3 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-lg" style={{ background: `linear-gradient(135deg,${EDITIONS[k].c1},${EDITIONS[k].c2})`, color: EDITIONS[k].text }}>
                    {pick(EDITIONS[k].name, lang)}
                    <span className="mt-1 block text-[11px] font-semibold opacity-85">{pick(EDITIONS[k].tag, lang)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-cream p-4">
              <p className="font-display text-lg font-bold">{t("Bundles & collections", "Bundel & koleksi")}</p>
              <p className="mt-1 text-sm text-ink/70">{t("Starter packs and mega packs, with every included book visible.", "Pek permulaan dan pek mega, dengan setiap buku boleh disemak.")}</p>
              <div className="mt-3 flex gap-2"><Link href="/bundles" onClick={close} className="btn btn-sm btn-primary">{t("View Bundles", "Lihat Bundel")}</Link><Link href="/collections" onClick={close} className="btn btn-sm btn-ghost">{t("All Collections", "Semua Koleksi")}</Link></div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function MobileNav() {
  const open = useUI((s) => s.navOpen);
  const t = useT();
  const lang = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const close = () => useUI.setState({ navOpen: false });
  const pathname = usePathname();
  useEffect(() => { useUI.setState({ navOpen: false }); }, [pathname]);
  return <AnimatePresence>{open && <Inner key="n" />}</AnimatePresence>;
  function Inner() {
    useScrollLock(true);
    useDialog(ref, true, close);
    const links: [string, string, string][] = [
      ["/", "Home", "Utama"], ["/shop?stream=math", "BIJAK Math", "BIJAK Math"], ["/shop?stream=sains", "BIJAK Sains", "BIJAK Sains"],
      ["/collections", "Collections", "Koleksi"], ["/learn", "Interactive Learning", "Pembelajaran Interaktif"], ["/method", "Our Learning Method", "Kaedah Pembelajaran Kami"],
      ["/parents", "For Parents", "Untuk Ibu Bapa"], ["/educators", "For Educators", "Untuk Pendidik"], ["/partnerships", "Partnerships", "Perkongsian"],
      ["/join", "Join the Movement", "Sertai Gerakan"], ["/about", "About Us", "Tentang Kami"], ["/contact", "Contact", "Hubungi Kami"],
    ];
    return (
      <motion.div className="fixed inset-0 z-[85] xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="absolute inset-0 bg-ink/55" onClick={close} aria-hidden />
        <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={t("Menu", "Menu")} tabIndex={-1} className="absolute bottom-0 left-0 top-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-cream p-5" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}>
          <div className="mb-4 flex items-center justify-between">
            <Logo />
            <button type="button" onClick={close} data-autofocus aria-label={t("Close menu", "Tutup menu")} className="grid h-11 w-11 place-items-center rounded-full bg-white"><X aria-hidden /></button>
          </div>
          <LangToggle className="mb-3 self-start text-ink" />
          <nav aria-label={t("Mobile navigation", "Navigasi mudah alih")}>
            <ul className="space-y-1">
              {links.map(([h, en, ms]) => (
                <li key={h}><Link href={h} onClick={close} className="block rounded-2xl px-4 py-3 font-display text-lg font-bold hover:bg-white">{t(en, ms)}</Link></li>
              ))}
            </ul>
            <p className="mb-2 mt-5 px-4 text-xs font-extrabold uppercase tracking-widest text-violet">{t("Shop by level", "Beli mengikut peringkat")}</p>
            <ul className="flex flex-wrap gap-2 px-3">
              {LEVEL_KEYS.map((k) => <li key={k}><Link href={`/shop?level=${k}`} onClick={close} className="chip bg-white py-2 text-sm">{pick(LEVELS[k].label, lang)}</Link></li>)}
            </ul>
          </nav>
        </motion.div>
      </motion.div>
    );
  }
}

export function Header() {
  const t = useT();
  const lang = useLang();
  const pathname = usePathname();
  const [mega, setMega] = useState<null | "level" | "col">(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wishCount = useShop((s) => s.wishlist.length);
  const cartCount = useShop((s) => s.lines.reduce((a, l) => a + l.qty, 0));
  useEffect(() => setMega(null), [pathname]);
  const hold = (k: "level" | "col" | null) => { if (timer.current) clearTimeout(timer.current); if (k) setMega(k); else timer.current = setTimeout(() => setMega(null), 140); };
  const nav = [
    { h: "/", en: "Home", ms: "Utama" }, { h: "/shop?stream=math", en: "BIJAK Math", ms: "BIJAK Math" }, { h: "/shop?stream=sains", en: "BIJAK Sains", ms: "BIJAK Sains" },
  ];
  const nav2 = [{ h: "/learn", en: "Interactive Learning", ms: "Pembelajaran Interaktif" }, { h: "/method", en: "Our Learning Method", ms: "Kaedah Kami" }];
  const top = [{ h: "/parents", en: "For Parents", ms: "Untuk Ibu Bapa" }, { h: "/educators", en: "For Educators", ms: "Untuk Pendidik" }, { h: "/partnerships", en: "Partnerships", ms: "Perkongsian" }, { h: "/about", en: "About Us", ms: "Tentang Kami" }, { h: "/contact", en: "Contact", ms: "Hubungi" }];
  const linkCls = "rounded-full px-3.5 py-2 font-display text-[15px] font-bold transition hover:bg-violet/10 hover:text-violet";
  void lang;
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/90 backdrop-blur-xl" onMouseLeave={() => hold(null)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[200] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:font-bold">{t("Skip to content", "Langkau ke kandungan")}</a>
      <div className="hide-present hidden bg-ink text-white xl:block">
        <div className="container-x flex items-center justify-between py-1.5 text-[13px] font-semibold">
          <p className="text-white/85">✦ {t("Learn Smarter. Think Deeper. Build the Future.", "Belajar Lebih Bijak. Fikir Lebih Mendalam. Bina Masa Depan.")}</p>
          <ul className="flex items-center gap-1">
            {top.map((l) => <li key={l.h}><Link href={l.h} className="rounded-full px-3 py-1 hover:bg-white/15">{t(l.en, l.ms)}</Link></li>)}
          </ul>
        </div>
      </div>
      <div className="container-x flex items-center gap-3 py-2.5">
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow xl:hidden" onClick={() => useUI.setState({ navOpen: true })} aria-label={t("Open menu", "Buka menu")}><Menu aria-hidden /></button>
        <Link href="/" aria-label="BIJAK Production — Home"><Logo /></Link>
        <nav aria-label={t("Primary", "Utama")} className="ml-4 hidden items-center xl:flex">
          <ul className="flex items-center">
            {nav.map((l) => <li key={l.h}><Link href={l.h} className={linkCls}>{t(l.en, l.ms)}</Link></li>)}
            <li onMouseEnter={() => hold("col")}>
              <button type="button" className={`${linkCls} inline-flex items-center gap-1`} aria-expanded={mega === "col"} onClick={() => setMega(mega === "col" ? null : "col")}>{t("Collections", "Koleksi")} <ChevronDown size={15} aria-hidden /></button>
            </li>
            <li onMouseEnter={() => hold("level")}>
              <button type="button" className={`${linkCls} inline-flex items-center gap-1`} aria-expanded={mega === "level"} onClick={() => setMega(mega === "level" ? null : "level")}>{t("Shop by Level", "Beli Ikut Peringkat")} <ChevronDown size={15} aria-hidden /></button>
            </li>
            {nav2.map((l) => <li key={l.h}><Link href={l.h} className={linkCls}>{t(l.en, l.ms)}</Link></li>)}
          </ul>
        </nav>
        <div className="ml-auto hidden w-72 xl:block 2xl:w-80"><SearchBox /></div>
        <div className="ml-auto flex items-center gap-1.5 xl:ml-0">
          <LangToggle className="hidden sm:inline-flex" />
          <Link href="/wishlist" aria-label={`${t("Wishlist", "Senarai hajat")} (${wishCount})`} className="relative grid h-11 w-11 place-items-center rounded-full bg-white shadow hover:bg-bubble/10">
            <Heart aria-hidden />
            {wishCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-bubble px-1 text-[11px] font-extrabold text-white">{wishCount}</span>}
          </Link>
          <button type="button" id="cart-btn" onClick={() => useUI.setState({ cartOpen: true })} aria-label={`${t("Open cart", "Buka troli")} (${cartCount})`} className="relative grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow hover:bg-violet">
            <ShoppingCart aria-hidden />
            {cartCount > 0 && <motion.span key={cartCount} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-sun px-1 text-[11px] font-extrabold text-ink">{cartCount}</motion.span>}
          </button>
        </div>
      </div>
      <div className="container-x pb-2.5 xl:hidden"><SearchBox /></div>
      <AnimatePresence>{mega && <Mega key={mega} kind={mega} close={() => setMega(null)} />}</AnimatePresence>
      <MobileNav />
    </header>
  );
}
