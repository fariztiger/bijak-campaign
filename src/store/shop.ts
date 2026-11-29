"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Lang } from "@/data/meta";
import { lineKey, type Line } from "@/lib/cart";

export interface SavedEnquiry {
  id: string;
  savedAt: string;
  payload: Record<string, unknown>;
}

interface ShopState {
  lang: Lang;
  lines: Line[];
  wishlist: string[];
  promo: string | null;
  ref: { code: string; campaign?: string } | null;
  localEnquiries: SavedEnquiry[];
  setLang: (l: Lang) => void;
  addLine: (kind: "product" | "bundle", id: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  toggleWish: (slug: string) => void;
  removeWish: (slug: string) => void;
  setPromo: (c: string | null) => void;
  setRef: (r: { code: string; campaign?: string } | null) => void;
  saveEnquiryLocally: (e: SavedEnquiry) => void;
  removeLocalEnquiry: (id: string) => void;
}

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      lang: "en",
      lines: [],
      wishlist: [],
      promo: null,
      ref: null,
      localEnquiries: [],
      setLang: (lang) => set({ lang }),
      addLine: (kind, id, qty = 1) =>
        set((s) => {
          const key = lineKey(kind, id);
          const ex = s.lines.find((l) => l.key === key);
          if (ex) return { lines: s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) };
          return { lines: [...s.lines, { key, kind, id, qty: Math.min(99, qty) }] };
        }),
      setQty: (key, qty) =>
        set((s) => ({ lines: s.lines.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l)) })),
      removeLine: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      clearCart: () => set({ lines: [], promo: null }),
      toggleWish: (slug) =>
        set((s) => ({ wishlist: s.wishlist.includes(slug) ? s.wishlist.filter((x) => x !== slug) : [...s.wishlist, slug] })),
      removeWish: (slug) => set((s) => ({ wishlist: s.wishlist.filter((x) => x !== slug) })),
      setPromo: (promo) => set({ promo }),
      setRef: (ref) => set({ ref }),
      saveEnquiryLocally: (e) => set((s) => ({ localEnquiries: [...s.localEnquiries, e] })),
      removeLocalEnquiry: (id) => set((s) => ({ localEnquiries: s.localEnquiries.filter((x) => x.id !== id) })),
    }),
    {
      name: "bijak-shop-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      version: 1,
    },
  ),
);
