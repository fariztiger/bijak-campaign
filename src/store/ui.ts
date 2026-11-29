"use client";
import { create } from "zustand";

export interface ConfirmState {
  kind: "product" | "bundle";
  id: string;
  qty: number;
}

interface UIState {
  quick: string | null;
  reader: string | null;
  cartOpen: boolean;
  confirm: ConfirmState | null;
  navOpen: boolean;
  searchOpen: boolean;
  toast: string | null;
  present: boolean;
  paused: boolean;
  set: (p: Partial<UIState>) => void;
}

export const useUI = create<UIState>((set) => ({
  quick: null,
  reader: null,
  cartOpen: false,
  confirm: null,
  navOpen: false,
  searchOpen: false,
  toast: null,
  present: false,
  paused: false,
  set: (p) => set(p),
}));

/* ---- URL-synced overlays (deep links + back navigation) ---- */
const pushed = new Set<string>();

function setParam(key: string, val: string | null, push: boolean) {
  const u = new URL(window.location.href);
  if (val) u.searchParams.set(key, val);
  else u.searchParams.delete(key);
  if (push) window.history.pushState(null, "", u);
  else window.history.replaceState(null, "", u);
}

export function openQuick(slug: string) {
  useUI.setState({ quick: slug, cartOpen: false, navOpen: false });
  setParam("p", slug, true);
  pushed.add("p");
}
export function closeQuick() {
  useUI.setState({ quick: null, reader: null });
  if (pushed.has("p")) {
    pushed.delete("p");
    pushed.delete("read");
    window.history.back();
  } else {
    setParam("p", null, false);
    setParam("read", null, false);
  }
}
export function openReader(slug: string) {
  useUI.setState({ reader: slug, cartOpen: false, navOpen: false });
  setParam("read", slug, true);
  pushed.add("read");
}
export function closeReader() {
  useUI.setState({ reader: null });
  if (pushed.has("read")) {
    pushed.delete("read");
    window.history.back();
  } else setParam("read", null, false);
}

/** Close all overlays without touching history (used before in-app navigation). */
export function dismissOverlays() {
  pushed.clear();
  useUI.setState({ quick: null, reader: null, cartOpen: false, navOpen: false, confirm: null });
}

/** Swap the reader for the product modal in the same history entry. */
export function readerToProduct(slug: string) {
  if (useUI.getState().quick === slug) {
    closeReader();
    return;
  }
  const u = new URL(window.location.href);
  u.searchParams.delete("read");
  u.searchParams.set("p", slug);
  window.history.replaceState(null, "", u);
  pushed.delete("read");
  pushed.add("p");
  useUI.setState({ reader: null, quick: slug });
}

export function syncFromUrl() {
  const q = new URLSearchParams(window.location.search);
  useUI.setState({ quick: q.get("p"), reader: q.get("read") });
}

let lastAdd = 0;
export function guardRapid(): boolean {
  const now = Date.now();
  if (now - lastAdd < 700) return false;
  lastAdd = now;
  return true;
}
