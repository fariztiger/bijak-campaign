import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, describe, getProduct, productTitle } from "@/data/catalogue";
import { ProductPage } from "@/components/shop/ProductPage";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = productTitle(p, "en");
  return { title, description: describe(p, "en").intro, openGraph: { title: `${title} | BIJAK Production`, description: describe(p, "en").intro } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const d = describe(p, "en");
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: productTitle(p, "en"), description: d.intro, brand: { "@type": "Brand", name: "BIJAK Production" },
    category: p.stream === "math" ? "Mathematics" : "Science",
    offers: { "@type": "Offer", priceCurrency: "MYR", price: (p.finalMinor / 100).toFixed(2), availability: p.availability === "available" ? "https://schema.org/InStock" : "https://schema.org/PreOrder" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProductPage slug={p.slug} />
    </>
  );
}
