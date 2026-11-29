"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Heart } from "lucide-react";
import type { ReactNode } from "react";
import { formatMYR } from "@/lib/pricing";
import { useShop } from "@/store/shop";
import { guardRapid, useUI } from "@/store/ui";
import { useT } from "@/lib/i18n";

export function Reveal({ children, delay = 0, className = "", y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

export function Breadcrumbs({ items, dark = false }: { items: { label: string; href?: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm font-semibold ${dark ? "text-white/80" : "text-ink/70"}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {it.href ? <Link href={it.href} className="underline-offset-4 hover:underline">{it.label}</Link> : <span aria-current="page" className="font-extrabold">{it.label}</span>}
            {i < items.length - 1 && <ChevronRight size={14} aria-hidden />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHead({ eyebrow, title, sub, dark = false, center = true }: { eyebrow?: string; title: string; sub?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`mx-auto mb-10 max-w-3xl ${center ? "text-center" : "mx-0 text-left"}`}>
      {eyebrow && <p className={`mb-2 text-sm font-extrabold uppercase tracking-[0.18em] ${dark ? "text-sun" : "text-violet"}`}>{eyebrow}</p>}
      <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{title}</h2>
      {sub && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/80" : "text-ink/75"}`}>{sub}</p>}
    </div>
  );
}

export function PriceBlock({ original, final, pct, size = "md", dark = false }: { original: number; final: number; pct: number; size?: "sm" | "md" | "lg"; dark?: boolean }) {
  const t = useT();
  const big = size === "lg" ? "text-4xl" : size === "md" ? "text-2xl" : "text-xl";
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className={`font-display font-bold ${big} ${dark ? "text-sun" : "text-grape"}`}>{formatMYR(final)}</span>
        <span className={`text-sm line-through ${dark ? "text-white/60" : "text-ink/50"}`} aria-label={t("Original price", "Harga asal") + " " + formatMYR(original)}>{formatMYR(original)}</span>
        <span className="chip bg-bubble text-white">{pct}% {t("OFF", "DISKAUN")}</span>
      </div>
      <p className={`mt-1 text-xs font-bold ${dark ? "text-aqua" : "text-emerald-700"}`}>{t("You save", "Anda jimat")} {formatMYR(original - final)}</p>
    </div>
  );
}

export function toast(msg: string) {
  if (useUI.getState().present) return;
  useUI.setState({ toast: msg });
  setTimeout(() => {
    if (useUI.getState().toast === msg) useUI.setState({ toast: null });
  }, 2600);
}

export function addToCart(kind: "product" | "bundle", id: string, qty = 1): boolean {
  if (!guardRapid()) return false;
  useShop.getState().addLine(kind, id, qty);
  useUI.setState({ confirm: { kind, id, qty }, cartOpen: false });
  return true;
}

export function WishButton({ slug, className = "", label = false }: { slug: string; className?: string; label?: boolean }) {
  const t = useT();
  const on = useShop((s) => s.wishlist.includes(slug));
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? t("Remove from wishlist", "Buang dari senarai hajat") : t("Add to wishlist", "Tambah ke senarai hajat")}
      onClick={(e) => {
        e.stopPropagation();
        useShop.getState().toggleWish(slug);
        toast(on ? t("Removed from wishlist", "Dibuang dari senarai hajat") : t("Saved to wishlist", "Disimpan ke senarai hajat"));
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition hover:scale-105 ${className}`}
    >
      <Heart size={18} className={on ? "fill-bubble text-bubble" : ""} aria-hidden />
      {label && <span>{on ? t("Saved", "Disimpan") : t("Add to Wishlist", "Tambah ke Senarai Hajat")}</span>}
    </button>
  );
}
