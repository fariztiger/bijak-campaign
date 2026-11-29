"use client";
import { useRef } from "react";
import { BookOpen, Eye, ShoppingCart } from "lucide-react";
import { BookMockup } from "@/components/art/BookMockup";
import { PriceBlock, WishButton, addToCart } from "@/components/common/ui";
import { AVAIL_LABEL, editionName, levelName, productTitle, subjectName, type Product } from "@/data/catalogue";
import { BANDS, EDITIONS, pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { openQuick, openReader } from "@/store/ui";

export function ProductCard({ p }: { p: Product }) {
  const lang = useLang();
  const t = useT();
  const stage = useRef<HTMLDivElement>(null);
  const band = BANDS[p.band];
  const ed = EDITIONS[p.edition];

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.setProperty("--ry", `${-24 + x * 22}deg`);
    stage.current.style.setProperty("--rx", `${5 - y * 14}deg`);
  };
  const onLeave = () => {
    stage.current?.style.removeProperty("--ry");
    stage.current?.style.removeProperty("--rx");
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_14px_40px_-18px_rgba(40,20,120,.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_50px_-18px_rgba(40,20,120,.45)]">
      <div ref={stage} onPointerMove={onMove} onPointerLeave={onLeave} className="relative" style={{ background: band.grad }}>
        <button type="button" onClick={() => openQuick(p.slug)} className="block w-full cursor-pointer" aria-label={`${t("Quick view", "Pandangan pantas")}: ${productTitle(p, lang)}`}>
          <BookMockup product={p} lang={lang} />
        </button>
        <span className="chip absolute left-3 top-3 shadow" style={{ background: ed.c1, color: ed.text }}>{pick(ed.name, lang)}</span>
        <span className="chip absolute right-3 top-3 bg-bubble text-white shadow">-{p.discountPct}%</span>
        <WishButton slug={p.slug} className="absolute bottom-3 right-3 h-10 w-10 bg-white/90 shadow" />
        {p.availability === "preorder" && <span className="chip absolute bottom-3 left-3 bg-white/90 text-grape shadow">{pick(AVAIL_LABEL.preorder, lang)}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: p.stream === "math" ? "#b45309" : "#047857" }}>
            {subjectName(p.stream, lang)} · {levelName(p, lang)}
          </p>
          <h3 className="mt-0.5 text-lg font-bold leading-snug">
            <button type="button" onClick={() => openQuick(p.slug)} className="text-left hover:text-violet">{productTitle(p, lang)}</button>
          </h3>
          <p className="text-sm font-semibold text-ink/65">{editionName(p, lang)}</p>
        </div>
        <PriceBlock original={p.originalMinor} final={p.finalMinor} pct={p.discountPct} size="md" />
        <div className="mt-auto grid grid-cols-2 gap-2">
          <button type="button" onClick={() => openQuick(p.slug)} className="btn btn-sm btn-ghost"><Eye size={16} aria-hidden /> {t("Quick View", "Pantas")}</button>
          <button type="button" onClick={() => openReader(p.slug)} className="btn btn-sm btn-ghost"><BookOpen size={16} aria-hidden /> {t("Preview", "Pratonton")}</button>
          <button type="button" onClick={() => addToCart("product", p.id, 1)} className="btn btn-sm btn-primary col-span-2"><ShoppingCart size={16} aria-hidden /> {t("Add to Cart", "Tambah ke Troli")}</button>
        </div>
      </div>
    </article>
  );
}
