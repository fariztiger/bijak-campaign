import { Suspense } from "react";
import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";

export const metadata: Metadata = {
  title: "Shop BIJAK Math & BIJAK Sains",
  description: "Browse BIJAK Math and BIJAK Sains books for kindergarten, primary and secondary school. Search, filter and preview every book.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-x py-20 text-center font-display text-xl">…</div>}>
      <Catalogue />
    </Suspense>
  );
}
