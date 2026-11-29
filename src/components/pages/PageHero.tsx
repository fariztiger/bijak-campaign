"use client";
import type { ReactNode } from "react";
import { Mascot } from "@/components/art/Mascots";
import { Breadcrumbs } from "@/components/common/ui";
import type { MascotKey } from "@/data/meta";

export function PageHero({ crumbs, eyebrow, title, sub, grad = "linear-gradient(120deg,#ddd6fe,#fbcfe8 55%,#fde68a)", dark = false, mascot, children }: {
  crumbs: { label: string; href?: string }[]; eyebrow?: string; title: string; sub?: string; grad?: string; dark?: boolean; mascot?: MascotKey; children?: ReactNode;
}) {
  return (
    <section className={`${dark ? "on-dark text-white" : ""} relative overflow-hidden`} style={{ background: grad }}>
      <div className="container-x relative py-10 sm:py-14">
        <Breadcrumbs items={crumbs} dark={dark} />
        {eyebrow && <p className={`mt-4 text-sm font-extrabold uppercase tracking-[0.18em] ${dark ? "text-sun" : "text-violet"}`}>{eyebrow}</p>}
        <h1 className="mt-2 max-w-4xl text-balance text-4xl font-bold leading-tight sm:text-6xl">{title}</h1>
        {sub && <p className={`mt-4 max-w-3xl text-lg leading-relaxed sm:text-xl ${dark ? "text-white/85" : "text-ink/75"}`}>{sub}</p>}
        {children && <div className="mt-6">{children}</div>}
        {mascot && <Mascot k={mascot} size={170} className="float-a absolute bottom-0 right-6 hidden lg:block" />}
      </div>
    </section>
  );
}
