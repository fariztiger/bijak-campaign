import { BUNDLES, PRODUCTS, bundlePricing, getBundle, getProduct, type Bundle, type Product } from "@/data/catalogue";
import { PROMO_CODES, SHIPPING, applyDiscount } from "./pricing";

export interface Line {
  key: string;
  kind: "product" | "bundle";
  id: string;
  qty: number;
}

export interface PricedLine {
  line: Line;
  product?: Product;
  bundle?: Bundle;
  items: Product[];
  originalMinor: number; // unit
  finalMinor: number; // unit
  discountPct: number;
  physical: boolean;
  digital: boolean;
}

export function priceLine(line: Line): PricedLine | null {
  if (line.kind === "product") {
    const product = getProduct(line.id);
    if (!product) return null;
    return {
      line, product, items: [product], originalMinor: product.originalMinor, finalMinor: product.finalMinor,
      discountPct: product.discountPct, physical: product.formats.includes("printable"), digital: product.formats.includes("digital"),
    };
  }
  const bundle = getBundle(line.id);
  if (!bundle) return null;
  const bp = bundlePricing(bundle);
  return {
    line, bundle, items: bp.items, originalMinor: bp.originalMinor, finalMinor: bp.finalMinor, discountPct: bundle.discountPct,
    physical: bp.items.some((p) => p.formats.includes("printable")), digital: bp.items.some((p) => p.formats.includes("digital")),
  };
}

export interface Totals {
  lines: PricedLine[];
  originalMinor: number;
  subtotalMinor: number;
  savingsMinor: number;
  promoPct: number;
  promoMinor: number;
  shippingMinor: number;
  totalMinor: number;
  hasPhysical: boolean;
  hasDigital: boolean;
  count: number;
}

export function computeTotals(lines: Line[], opts: { promo?: string | null; state?: string } = {}): Totals {
  const priced = lines.map(priceLine).filter((x): x is PricedLine => !!x);
  const originalMinor = priced.reduce((a, l) => a + l.originalMinor * l.line.qty, 0);
  const subtotalMinor = priced.reduce((a, l) => a + l.finalMinor * l.line.qty, 0);
  const promo = opts.promo ? PROMO_CODES[opts.promo.trim().toUpperCase()] : undefined;
  const promoPct = promo?.pct ?? 0;
  const afterPromo = promoPct ? applyDiscount(subtotalMinor, promoPct) : subtotalMinor;
  const promoMinor = subtotalMinor - afterPromo;
  const hasPhysical = priced.some((l) => l.physical);
  const hasDigital = priced.some((l) => l.digital);
  let shippingMinor = 0;
  if (hasPhysical && afterPromo < SHIPPING.freeOverMinor && afterPromo > 0) {
    shippingMinor = opts.state && SHIPPING.eastStates.includes(opts.state) ? SHIPPING.eastMinor : SHIPPING.westMinor;
  }
  return {
    lines: priced, originalMinor, subtotalMinor, savingsMinor: originalMinor - subtotalMinor, promoPct, promoMinor,
    shippingMinor, totalMinor: afterPromo + shippingMinor, hasPhysical, hasDigital,
    count: priced.reduce((a, l) => a + l.line.qty, 0),
  };
}

export const lineKey = (kind: "product" | "bundle", id: string) => `${kind}:${id}`;
export { BUNDLES, PRODUCTS };
