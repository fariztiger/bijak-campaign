import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.BIJAK_INDEXABLE === "true";
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return indexable
    ? { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/checkout", "/order/"] }], sitemap: `${base}/sitemap.xml` }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
