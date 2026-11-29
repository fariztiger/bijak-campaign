import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pages = ["", "/shop", "/collections", "/bundles", "/learn", "/method", "/parents", "/parents/guide", "/educators", "/partnerships", "/join", "/about", "/contact", "/policies/delivery", "/policies/refunds", "/policies/terms", "/policies/privacy"];
  return [...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const })), ...PRODUCTS.map((p) => ({ url: `${base}/product/${p.slug}`, changeFrequency: "weekly" as const }))];
}
