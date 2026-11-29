"use client";
import { useEffect, type ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Overlays } from "@/components/shop/Overlays";
import { useShop } from "@/store/shop";
import { syncFromUrl, useUI } from "@/store/ui";

export function AppShell({ children }: { children: ReactNode }) {
  const lang = useShop((s) => s.lang);
  const present = useUI((s) => s.present);
  const paused = useUI((s) => s.paused);

  useEffect(() => {
    Promise.resolve(useShop.persist.rehydrate()).then(() => {
      const q = new URLSearchParams(window.location.search);
      const ref = q.get("ref");
      if (ref && /^[A-Za-z0-9_-]{2,40}$/.test(ref)) {
        useShop.getState().setRef({ code: ref.toUpperCase(), campaign: (q.get("utm_campaign") ?? q.get("campaign") ?? undefined)?.slice(0, 60) });
      }
    });
    if (new URLSearchParams(window.location.search).get("present") === "1") useUI.setState({ present: true });
    syncFromUrl();
    const pop = () => syncFromUrl();
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);

  useEffect(() => { document.documentElement.lang = lang === "ms" ? "ms" : "en"; }, [lang]);
  useEffect(() => { document.documentElement.dataset.present = String(present); if (present) useUI.setState({ toast: null }); }, [present]);
  useEffect(() => { document.documentElement.dataset.paused = String(paused); }, [paused]);

  // Private presentation controls: Shift+P presentation view, Shift+A pause animation, Shift+F fullscreen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable)) return;
      if (!e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === "KeyP") useUI.setState((s) => ({ present: !s.present }));
      else if (e.code === "KeyA") useUI.setState((s) => ({ paused: !s.paused }));
      else if (e.code === "KeyF") {
        if (document.fullscreenElement) document.exitFullscreen?.();
        else document.documentElement.requestFullscreen?.().catch(() => {});
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <Overlays />
    </>
  );
}
