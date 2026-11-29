"use client";
import type { CSSProperties } from "react";
import { BANDS, EDITIONS, LEVELS, pick, type Lang } from "@/data/meta";
import { productTitle, type Product } from "@/data/catalogue";
import { BookCover } from "./Cover";

const SPINE: Record<string, string> = { kg: "#8f6bd8", lp: "#5f48d8", up: "#1a2a8c", ls: "#0f4a73", us: "#07102c" };

/** CSS-3D book with front cover, spine, page block and soft contact shadow. Size follows the container width. */
export function BookMockup({ product, lang = "en", angle = -24, tilt = 5, style, priority }: { product: Product; lang?: Lang; angle?: number; tilt?: number; style?: CSSProperties; priority?: boolean }) {
  void priority;
  const spine = SPINE[product.band];
  const ed = EDITIONS[product.edition];
  const label = `${productTitle(product, lang)}`;
  return (
    <div className="book-scene" style={{ width: "100%", ...style }}>
      <div
        className="book-3d"
        style={{
          width: "58cqw", aspectRatio: "3 / 4", margin: "4cqw auto 8cqw", position: "relative",
          transform: `rotateY(var(--ry, ${angle}deg)) rotateX(var(--rx, ${tilt}deg))`,
          ["--d" as string]: "9cqw",
        }}
      >
        {/* back */}
        <div style={{ position: "absolute", inset: 0, transform: "rotateY(180deg) translateZ(calc(var(--d) / 2))", background: spine, borderRadius: "10px 4px 4px 10px" }} />
        {/* page block (right edge) */}
        <div style={{ position: "absolute", top: "1.2%", bottom: "1.2%", width: "var(--d)", left: "calc(50% - var(--d) / 2)", transform: "rotateY(90deg) translateZ(calc(29cqw - 1px))", background: "repeating-linear-gradient(90deg,#fffdf6 0 2px,#e7dfcb 2px 3px)", boxShadow: "inset 0 0 8px rgba(0,0,0,.2)" }} />
        {/* top edge */}
        <div style={{ position: "absolute", left: "1%", right: "1%", height: "var(--d)", top: "calc(50% - var(--d) / 2)", transform: "rotateX(90deg) translateZ(calc(38.66cqw - 1px))", background: "repeating-linear-gradient(0deg,#fffdf6 0 2px,#e2d9c3 2px 3px)" }} />
        {/* spine */}
        <div style={{ position: "absolute", top: 0, bottom: 0, width: "var(--d)", left: "calc(50% - var(--d) / 2)", transform: "rotateY(-90deg) translateZ(29cqw)", background: `linear-gradient(90deg, ${spine}, ${ed.c1} 140%)`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", borderRadius: "3px 0 0 3px" }}>
          <span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", color: "#fff", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "3.4cqw", letterSpacing: ".15em", whiteSpace: "nowrap", textShadow: "0 1px 2px rgba(0,0,0,.4)" }}>
            BIJAK · {product.stream === "math" ? "MATH" : "SAINS"} · {pick(LEVELS[product.level].label, lang).toUpperCase()}
          </span>
        </div>
        {/* front */}
        <div style={{ position: "absolute", inset: 0, transform: "translateZ(calc(var(--d) / 2))", borderRadius: "4px 10px 10px 4px", overflow: "hidden", boxShadow: "inset 3px 0 6px rgba(0,0,0,.25), inset -2px 0 4px rgba(255,255,255,.2)" }}>
          <BookCover product={product} lang={lang} title={label} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,.35) 0%, rgba(255,255,255,0) 32%, rgba(0,0,0,.12) 100%)", pointerEvents: "none" }} />
        </div>
      </div>
      <div aria-hidden style={{ position: "relative", height: 0 }}>
        <div style={{ position: "absolute", left: "16cqw", right: "10cqw", top: "-9cqw", height: "6cqw", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,10,60,.45), rgba(20,10,60,0) 70%)", filter: "blur(4px)" }} />
      </div>
      <span className="sr-only">{BANDS[product.band].label[0]}</span>
    </div>
  );
}
