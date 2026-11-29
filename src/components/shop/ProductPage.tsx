"use client";
import { Breadcrumbs } from "@/components/common/ui";
import { getProduct, productTitle } from "@/data/catalogue";
import { STREAMS } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { ProductDetail } from "./ProductDetail";

export function ProductPage({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  const t = useT();
  const lang = useLang();
  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Shop", "Kedai"), href: "/shop" }, { label: STREAMS[p.stream].name, href: `/shop?stream=${p.stream}` }, { label: productTitle(p, lang) }]} />
      <div className="mt-6"><ProductDetail p={p} mode="page" /></div>
    </div>
  );
}
