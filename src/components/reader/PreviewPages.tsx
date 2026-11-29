"use client";
import { useRef, useState, type ReactNode } from "react";
import { BookCover } from "@/components/art/Cover";
import { Visual } from "@/components/art/Visuals";
import { BANDS, EDITIONS, LEVELS, pick, type Lang } from "@/data/meta";
import { describe, getContent, productTitle, type Product } from "@/data/catalogue";
import { useWidth } from "@/components/common/hooks";

export const PAGE_W = 450;
export const PAGE_H = 600;
export const PAGE_COUNT = 9;

const T = (l: Lang, en: string, ms: string) => (l === "en" ? en : ms);

function Shell({ p, lang, n, tag, title, children }: { p: Product; lang: Lang; n: number; tag: string; title: string; children: ReactNode }) {
  const band = BANDS[p.band];
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#fffdf8] text-ink" style={{ fontFamily: "var(--font-sans)" }}>
      <div className="flex-none px-6 pb-3 pt-5" style={{ background: band.grad }}>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]" style={{ color: band.dark ? "#fff" : "#2b1b57", opacity: 0.85 }}>{tag}</p>
        <h3 className="mt-0.5 text-[22px] font-bold leading-tight" style={{ color: band.dark ? "#fff" : "#1b1340" }}>{title}</h3>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-6 py-4 text-[14px] leading-relaxed">{children}</div>
      <div className="flex flex-none items-center justify-between border-t border-ink/10 px-6 py-2 text-[11px] font-bold text-ink/55">
        <span>BIJAK Production · {productTitle(p, lang)}</span>
        <span>{n}</span>
      </div>
    </div>
  );
}

const Cycle = ({ lang, active }: { lang: Lang; active?: number }) => {
  const steps = lang === "en" ? ["Explore", "Visualize", "Understand", "Practice", "Apply", "Create"] : ["Teroka", "Visualkan", "Fahami", "Latih", "Aplikasi", "Cipta"];
  const cols = ["#ff4fa3", "#ffb703", "#12c9b8", "#6c3df0", "#3b82f6", "#22c55e"];
  return (
    <div className="flex flex-wrap gap-1.5">
      {steps.map((s, i) => (
        <span key={s} className="rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white" style={{ background: cols[i], opacity: active === undefined || active === i ? 1 : 0.35 }}>{i + 1}. {s}</span>
      ))}
    </div>
  );
};

function Reveal({ label, children, live }: { label: string; children: ReactNode; live: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <div>
      <button type="button" tabIndex={live ? 0 : -1} onClick={() => setOn((v) => !v)} className="rounded-full border-2 border-violet px-3 py-1 text-[12px] font-extrabold text-violet hover:bg-violet hover:text-white" aria-expanded={on}>
        {on ? "✓ " : ""}{label}
      </button>
      {on && <div className="mt-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-[13px] font-bold text-emerald-900">{children}</div>}
    </div>
  );
}

export function PageView({ p, index, lang, live = true }: { p: Product; index: number; lang: Lang; live?: boolean }) {
  const c = getContent(p);
  const d = describe(p, lang);
  const b = (x: readonly [string, string]) => pick(x, lang);
  const [checks, setChecks] = useState<boolean[]>([false, false, false]);
  if (index === 0) return <BookCover product={p} lang={lang} />;
  switch (index) {
    case 1:
      return (
        <Shell p={p} lang={lang} n={1} tag={T(lang, "Welcome", "Selamat datang")} title={T(lang, "Hello, curious learner!", "Hai, pelajar yang ingin tahu!")}>
          <p className="mb-2">{d.intro}</p>
          <p className="mb-3 text-[13px] text-ink/80">{d.detail}</p>
          <p className="mb-1 text-[12px] font-extrabold uppercase tracking-wider text-violet">{T(lang, "By the end you will be able to", "Selepas ini anda boleh")}</p>
          <ul className="mb-3 space-y-1">{d.learn.map((x) => <li key={x} className="flex gap-2"><span className="text-aqua">✦</span>{x}</li>)}</ul>
          <p className="mb-1.5 text-[12px] font-extrabold uppercase tracking-wider text-violet">{T(lang, "The BIJAK Learning Cycle", "Kitaran Pembelajaran BIJAK")}</p>
          <Cycle lang={lang} />
          <p className="mt-3 rounded-xl bg-violet/10 px-3 py-2 text-[12px] font-semibold text-ink/75">{T(lang, "This preview shows selected sample pages from the publication.", "Pratonton ini memaparkan halaman contoh terpilih daripada penerbitan.")}</p>
        </Shell>
      );
    case 2:
      return (
        <Shell p={p} lang={lang} n={2} tag={T(lang, "Learning roadmap", "Peta pembelajaran")} title={T(lang, "What we will explore", "Apa yang akan diterokai")}>
          <ol className="space-y-2.5">
            {c.t.map((t, i) => (
              <li key={i} className="flex items-center gap-3 rounded-2xl border-2 border-ink/10 bg-white px-3 py-2.5">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full font-display text-lg font-bold text-white" style={{ background: BANDS[p.band].accent }}>{i + 1}</span>
                <span className="font-bold">{b(t)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[12px] font-semibold text-ink/65">{T(lang, "Every topic moves through the cycle: explore, visualize, understand, practise, apply, create.", "Setiap topik melalui kitaran: teroka, visualkan, fahami, latih, aplikasi, cipta.")}</p>
        </Shell>
      );
    case 3:
      return (
        <Shell p={p} lang={lang} n={3} tag={T(lang, "Concept · Understand", "Konsep · Fahami")} title={b(c.c.h)}>
          <p className="mb-2">{b(c.c.b)}</p>
          <div className="rounded-2xl border-2 border-ink/10 bg-white p-2"><Visual k={c.c.v} /></div>
          <p className="mt-2 text-center text-[12px] font-bold text-ink/70">{b(c.c.cap)}</p>
        </Shell>
      );
    case 4:
      return (
        <Shell p={p} lang={lang} n={4} tag={T(lang, "Visual activity · Visualize", "Aktiviti visual · Visualkan")} title={b(c.a.h)}>
          <p className="mb-2 font-semibold">{b(c.a.p)}</p>
          <div className="mb-3 rounded-2xl border-2 border-dashed border-ink/20 bg-white p-2"><Visual k={c.a.v} /></div>
          <Reveal live={live} label={T(lang, "Check my thinking", "Semak pemikiran saya")}>{b(c.a.ans)}</Reveal>
        </Shell>
      );
    case 5:
      return (
        <Shell p={p} lang={lang} n={5} tag={T(lang, "Structured exercise · Practice", "Latihan berstruktur · Latih")} title={T(lang, "Practise with purpose", "Berlatih dengan tujuan")}>
          <ol className="space-y-3">
            {c.x.map((q, i) => (
              <li key={i} className="rounded-2xl border-2 border-ink/10 bg-white p-3">
                <p className="mb-2 font-bold"><span className="mr-2 text-violet">{i + 1}.</span>{b(q.q)}</p>
                <Reveal live={live} label={T(lang, "Show answer", "Tunjuk jawapan")}>{b(q.a)}</Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-[12px] font-semibold text-ink/65">{T(lang, "Tip: say how you know before checking the answer.", "Tip: sebut bagaimana anda tahu sebelum menyemak jawapan.")}</p>
        </Shell>
      );
    case 6:
      return (
        <Shell p={p} lang={lang} n={6} tag={T(lang, "Real-world application · Apply", "Aplikasi dunia sebenar · Aplikasi")} title={b(c.r.h)}>
          <p className="mb-3 text-[15px]">{b(c.r.b)}</p>
          <div className="rounded-2xl bg-sun/25 p-3">
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-ink/70">{T(lang, "Talk about it", "Bincangkan")}</p>
            <ul className="mt-1 space-y-1 font-semibold">
              <li>• {T(lang, "How did you work it out?", "Bagaimana anda menyelesaikannya?")}</li>
              <li>• {T(lang, "Is there another way?", "Adakah cara lain?")}</li>
              <li>• {T(lang, "Where else could you use this idea?", "Di mana lagi idea ini boleh digunakan?")}</li>
            </ul>
          </div>
          <div className="mt-3 rounded-2xl bg-violet/10 p-3 text-[13px]"><strong>{T(lang, "Grown-up tip: ", "Tip dewasa: ")}</strong>{d.parent}</div>
        </Shell>
      );
    case 7:
      return (
        <Shell p={p} lang={lang} n={7} tag={T(lang, "Challenge · Create", "Cabaran · Cipta")} title={T(lang, "Create and explore", "Cipta dan teroka")}>
          <p className="mb-3 text-[15px] font-semibold">{b(c.ch)}</p>
          <div className="rounded-2xl border-2 border-ink/10 bg-white p-3">
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-violet">{T(lang, "My ideas", "Idea saya")}</p>
            {[0, 1, 2, 3, 4].map((i) => <div key={i} className="h-8 border-b-2 border-dotted border-ink/25" />)}
          </div>
          <div className="mt-3 rounded-2xl bg-violet/10 p-3 text-[13px]"><strong>{T(lang, "Educator note: ", "Nota pendidik: ")}</strong>{d.teacher}</div>
        </Shell>
      );
    default:
      return (
        <Shell p={p} lang={lang} n={8} tag={T(lang, "Learning summary", "Rumusan pembelajaran")} title={T(lang, "What I can do now", "Apa yang saya boleh buat sekarang")}>
          <ul className="space-y-2">
            {d.learn.map((x, i) => (
              <li key={i}>
                <button type="button" tabIndex={live ? 0 : -1} onClick={() => setChecks((s) => s.map((v, j) => (j === i ? !v : v)))} aria-pressed={checks[i]} className="flex w-full items-center gap-3 rounded-2xl border-2 border-ink/10 bg-white px-3 py-2.5 text-left font-bold">
                  <span className={`grid h-6 w-6 flex-none place-items-center rounded-md border-2 ${checks[i] ? "border-emerald-600 bg-emerald-500 text-white" : "border-ink/30"}`}>{checks[i] ? "✓" : ""}</span>
                  {x}
                </button>
              </li>
            ))}
          </ul>
          <p className="mb-1.5 mt-4 text-[12px] font-extrabold uppercase tracking-wider text-violet">{T(lang, "Learn the concept. Understand the connection. Apply it to life.", "Pelajari konsep. Fahami hubungan. Aplikasikan dalam hidup.")}</p>
          <Cycle lang={lang} />
          <p className="mt-3 rounded-xl bg-sun/30 px-3 py-2 text-[12px] font-semibold">{T(lang, "You have reached the end of the sample pages. ", "Anda telah sampai ke penghujung halaman contoh. ")}{pick(EDITIONS[p.edition].desc, lang)}</p>
        </Shell>
      );
  }
}

/** Responsive scaled render of a page at its design size. */
export function ScaledPage({ p, index, lang, live = false, className = "" }: { p: Product; index: number; lang: Lang; live?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const w = useWidth(ref);
  const s = w / PAGE_W || 0.01;
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${PAGE_W} / ${PAGE_H}` }}>
      <div style={{ width: PAGE_W, height: PAGE_H, transform: `scale(${s})`, transformOrigin: "0 0", position: "absolute", top: 0, left: 0, pointerEvents: live ? "auto" : "none" }}>
        <PageView p={p} index={index} lang={lang} live={live} />
      </div>
    </div>
  );
}

export const pageLabel = (p: Product, lang: Lang, i: number) => (i === 0 ? T(lang, "Cover", "Kulit") : `${T(lang, "Page", "Halaman")} ${i}`) + ` · ${pick(LEVELS[p.level].label, lang)}`;
