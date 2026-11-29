"use client";
import Link from "next/link";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Mascot } from "@/components/art/Mascots";
import { Breadcrumbs, addToCart, toast } from "@/components/common/ui";
import { getProduct } from "@/data/catalogue";
import { useT } from "@/lib/i18n";
import { useShop } from "@/store/shop";
import { ProductCard } from "./ProductCard";

export function WishlistPage() {
  const t = useT();
  const wl = useShop((s) => s.wishlist);
  const items = wl.map((s) => getProduct(s)).filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Wishlist", "Senarai Hajat") }]} />
      <h1 className="mt-4 flex items-center gap-3 text-4xl font-bold"><Heart className="fill-bubble text-bubble" aria-hidden /> {t("Your Wishlist", "Senarai Hajat Anda")}</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border-2 border-dashed border-ink/20 bg-white p-12 text-center">
          <Mascot k="kiki" size={150} className="float-a mx-auto" />
          <h2 className="mt-3 text-2xl font-bold">{t("No saved books yet", "Belum ada buku disimpan")}</h2>
          <p className="mx-auto mt-2 max-w-md text-ink/70">{t("Tap the heart on any book to save it here for later.", "Ketik ikon hati pada mana-mana buku untuk menyimpannya di sini.")}</p>
          <Link href="/shop" className="btn btn-primary mt-5">{t("Explore Collections", "Terokai Koleksi")}</Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 min-[560px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (
            <li key={p.id} className="flex flex-col gap-2">
              <ProductCard p={p} />
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="btn btn-sm btn-sun" onClick={() => { if (addToCart("product", p.id, 1)) { useShop.getState().removeWish(p.slug); } }}><ShoppingCart size={15} aria-hidden /> {t("Move to Cart", "Alih ke Troli")}</button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => { useShop.getState().removeWish(p.slug); toast(t("Removed from wishlist", "Dibuang dari senarai hajat")); }}><Trash2 size={15} aria-hidden /> {t("Remove", "Buang")}</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
