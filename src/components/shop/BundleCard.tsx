"use client";
import { useState } from "react";
import { ChevronDown, ShoppingCart } from "lucide-react";
import { BookCover } from "@/components/art/Cover";
import { PriceBlock, addToCart } from "@/components/common/ui";
import { bundlePricing, editionName, levelName, productTitle, type Bundle } from "@/data/catalogue";
import { BANDS, pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { openQuick } from "@/store/ui";

export function BundleCard({ b, open: initial = false }: { b: Bundle; open?: boolean }) {
  const lang = useLang();
  const t = useT();
  const [open, setOpen] = useState(initial);
  const bp = bundlePricing(b);
  const covers = bp.items.slice(0, 4);
  return (
    <article className="flex flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_14px_40px_-18px_rgba(40,20,120,.35)]">
      <div className="relative flex h-52 items-end justify-center overflow-hidden px-4 pt-6" style={{ background: BANDS[b.band].grad }}>
        <div className="flex items-end justify-center">
          {covers.map((p, i) => (
            <div key={p.id} className="relative -mx-3 aspect-[3/4] w-[5.4rem] overflow-hidden rounded-md shadow-xl ring-2 ring-white transition hover:-translate-y-2 sm:w-24" style={{ transform: `rotate(${(i - (covers.length - 1) / 2) * 6}deg) translateY(${Math.abs(i - (covers.length - 1) / 2) * 6}px)`, zIndex: 10 - Math.abs(i - 1.5) }}>
              <BookCover product={p} lang={lang} />
            </div>
          ))}
        </div>
        <span className="chip absolute right-3 top-3 bg-bubble text-white shadow">-{b.discountPct}%</span>
        <span className="chip absolute left-3 top-3 bg-white/90 shadow">{bp.items.length} {t("books", "buku")}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-bold leading-snug">{pick(b.name, lang)}</h3>
        <p className="text-sm text-ink/70">{pick(b.desc, lang)}</p>
        <PriceBlock original={bp.originalMinor} final={bp.finalMinor} pct={b.discountPct} size="md" />
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex items-center justify-between rounded-2xl bg-cream px-4 py-2.5 text-left text-sm font-extrabold">
          {t("See every book included", "Lihat setiap buku disertakan")} <ChevronDown size={16} aria-hidden className={open ? "rotate-180" : ""} />
        </button>
        {open && (
          <ul className="space-y-1.5">
            {bp.items.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => openQuick(p.slug)} className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left hover:bg-violet/10">
                  <span className="block h-12 w-9 flex-none overflow-hidden rounded"><BookCover product={p} lang={lang} /></span>
                  <span className="text-sm"><strong className="block">{productTitle(p, lang)}</strong><span className="text-ink/60">{levelName(p, lang)} · {editionName(p, lang)}</span></span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="btn btn-primary mt-auto" onClick={() => addToCart("bundle", b.id, 1)}><ShoppingCart size={18} aria-hidden /> {t("Add Bundle to Cart", "Tambah Bundel ke Troli")}</button>
      </div>
    </article>
  );
}
