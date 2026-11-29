"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { BookMockup } from "@/components/art/BookMockup";
import { Mascot } from "@/components/art/Mascots";
import { getProduct } from "@/data/catalogue";
import { useLang, useT } from "@/lib/i18n";
import { useReducedMotion } from "@/components/common/hooks";

const SYMS = [
  ["+", "8%", "12%", 54, 0], ["π", "86%", "10%", 60, 1.2], ["×", "92%", "52%", 46, 0.6], ["√", "4%", "60%", 56, 1.8], ["%", "70%", "88%", 48, 0.9], ["∑", "22%", "90%", 52, 2.2], ["÷", "48%", "6%", 44, 1.5], ["=", "60%", "40%", 40, 0.3],
] as const;

export function Hero() {
  const t = useT();
  const lang = useLang();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const a = getProduct("math-standard-1")!, b = getProduct("sains-standard-4")!, c = getProduct("math-ages-4-5")!, d = getProduct("sains-form-4")!;

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !stage.current || e.pointerType !== "mouse") return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
    stage.current.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
  };
  const layer = (x: number, y: number) => ({ transform: `translate(calc(var(--px,0) * ${x}px), calc(var(--py,0) * ${y}px))`, transition: "transform .25s ease-out" });

  return (
    <section className="on-dark relative isolate overflow-hidden text-white" style={{ background: "linear-gradient(155deg,#150b52 0%,#3b1aa8 45%,#c23a9a 115%)" }} onPointerMove={onMove}>
      <div aria-hidden className="absolute inset-0 -z-10 opacity-70" style={{ backgroundImage: "radial-gradient(2px 2px at 20px 30px,#fff,transparent),radial-gradient(2px 2px at 120px 80px,#ffe45c,transparent),radial-gradient(1.5px 1.5px at 200px 140px,#fff,transparent),radial-gradient(2px 2px at 60px 180px,#a4efff,transparent)", backgroundSize: "240px 220px" }} />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-bubble/30 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-aqua/25 blur-3xl" />
      {SYMS.map(([s, x, y, size, d]) => (
        <span key={s} aria-hidden className="float-b pointer-events-none absolute -z-[5] hidden select-none font-display font-bold text-white/25 md:block" style={{ left: x, top: y, fontSize: size, animationDelay: `${d}s` }}>{s}</span>
      ))}
      <div className="container-x grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="chip mb-4 bg-white/15 py-1.5 text-sm backdrop-blur"><Sparkles size={14} aria-hidden /> {t("BIJAK Production · A STRATA Agentic Initiative", "BIJAK Production · Inisiatif STRATA Agentic")}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.7 }} className="text-balance text-5xl font-bold leading-[1.02] sm:text-6xl xl:text-7xl">
            {t("Big Dreams Begin with ", "Impian Besar Bermula dengan ")}<span className="bg-gradient-to-r from-sun via-[#ffa7d6] to-aqua bg-clip-text text-transparent">{t("Smart Learning.", "Pembelajaran Bijak.")}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="mt-5 max-w-xl font-display text-xl font-semibold leading-snug text-sun sm:text-2xl">
            {t("Don't Just Prepare Your Children for Their Next Examination. Prepare Them for Their Future.", "Jangan Sekadar Menyediakan Anak Anda untuk Peperiksaan Seterusnya. Sediakan Mereka untuk Masa Depan.")}
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }} className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
            {t("Discover exciting Mathematics and Science learning experiences designed to develop understanding, curiosity and real-world problem-solving, from kindergarten to secondary school.", "Terokai pengalaman pembelajaran Matematik dan Sains yang menarik, direka untuk membina kefahaman, rasa ingin tahu dan penyelesaian masalah dunia sebenar, dari tadika hingga sekolah menengah.")}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-sun px-7 text-lg">{t("Explore Collections", "Terokai Koleksi")} <ArrowRight size={20} aria-hidden /></Link>
            <Link href="/method" className="btn btn-line px-7 text-lg text-white hover:bg-white/10">{t("Discover Our Learning Method", "Ketahui Kaedah Pembelajaran Kami")}</Link>
          </motion.div>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm font-bold">
            {[t("Mathematics & Science", "Matematik & Sains"), t("Kindergarten to Form 5", "Tadika hingga Tingkatan 5"), t("English & Bahasa Melayu", "English & Bahasa Melayu"), t("Preview every book", "Pratonton setiap buku")].map((x) => <li key={x} className="chip glass-dark py-1.5 text-white">✦ {x}</li>)}
          </ul>
        </div>

        <div ref={stage} className="relative mx-auto aspect-[1/1.02] w-full max-w-[540px]">
          <div style={layer(-18, -10)} className="absolute left-[2%] top-[14%] w-[52%]">
            <motion.div initial={{ opacity: 0, y: 60, rotate: -8 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.3, duration: 0.9, type: "spring" }}><div className="float-a"><BookMockup product={a} lang={lang} angle={-18} /></div></motion.div>
          </div>
          <div style={layer(14, -14)} className="absolute right-[0%] top-[0%] w-[50%]">
            <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.9, type: "spring" }}><div className="float-b"><BookMockup product={d} lang={lang} angle={-30} /></div></motion.div>
          </div>
          <div style={layer(-8, 12)} className="absolute bottom-[0%] left-[26%] w-[48%]">
            <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9, type: "spring" }}><div className="float-a" style={{ animationDelay: "1s" }}><BookMockup product={b} lang={lang} angle={-14} /></div></motion.div>
          </div>
          <div style={layer(20, 10)} className="absolute -left-2 bottom-[4%] w-[34%]">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}><div className="float-a w-[75%]"><BookMockup product={c} lang={lang} angle={-10} /></div></motion.div>
          </div>
          <div style={layer(26, 16)} className="absolute -right-3 bottom-[6%]"><motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.95, type: "spring" }} className="bobble"><Mascot k="nova" size={128} /></motion.div></div>
          <div style={layer(-24, -8)} className="absolute left-[40%] top-[-2%]"><motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.05, type: "spring" }} className="bobble" ><Mascot k="numi" size={96} /></motion.div></div>
          <div style={layer(10, 20)} className="absolute right-[4%] top-[44%]"><motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.15, type: "spring" }} className="bobble" ><Mascot k="kiki" size={86} /></motion.div></div>
        </div>
      </div>
    </section>
  );
}
