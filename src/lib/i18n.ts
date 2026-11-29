"use client";
import { useCallback } from "react";
import { useShop } from "@/store/shop";
import { pick, type Bi, type Lang } from "@/data/meta";

export function useLang(): Lang {
  return useShop((s) => s.lang);
}

/** t("English", "Bahasa Melayu") */
export function useT() {
  const lang = useShop((s) => s.lang);
  return useCallback((en: string, ms: string) => (lang === "en" ? en : ms), [lang]);
}

export function useB() {
  const lang = useShop((s) => s.lang);
  return useCallback((b: Bi) => pick(b, lang), [lang]);
}
