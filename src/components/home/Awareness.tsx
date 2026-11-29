"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/common/ui";
import { useT } from "@/lib/i18n";
import { Fb } from "@/components/activities/MathActivities";
import { formatMYR } from "@/lib/pricing";

function DealCompare() {
  const t = useT();
  const [pick, setPick] = useState<"a" | "b" | null>(null);
  const a = 8000 * 70 / 100, b = 9000 - 2500; // sen
  const aFinal = a, bFinal = b;
  return (
    <div className="rounded-[28px] bg-white p-5 shadow-xl sm:p-6">
      <p className="text-sm font-extrabold uppercase tracking-wider text-violet">{t("Try it: Formula vs Understanding", "Cuba: Formula vs Kefahaman")}</p>
      <h3 className="mt-1 text-2xl font-bold">{t("Which offer is the better deal?", "Tawaran mana lebih baik?")}</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {([["a", t("Offer A", "Tawaran A"), t("30% off a RM80 backpack", "Diskaun 30% beg galas RM80"), "🎒"], ["b", t("Offer B", "Tawaran B"), t("RM25 off a RM90 backpack", "Potongan RM25 beg galas RM90"), "👜"]] as const).map(([k, l, d, e]) => (
          <button key={k} type="button" onClick={() => setPick(k)} aria-pressed={pick === k} className={`rounded-3xl border-2 p-4 text-left transition hover:-translate-y-1 ${pick === k ? "border-violet bg-violet/10" : "border-ink/10 bg-cream"}`}>
            <span className="text-4xl" aria-hidden>{e}</span>
            <strong className="mt-1 block font-display text-xl">{l}</strong><span className="font-semibold">{d}</span>
          </button>))}
      </div>
      {pick && (
        <div className="mt-4 space-y-2">
          <Fb ok={pick === "a"}>{pick === "a" ? t("Yes — Offer A is cheaper.", "Betul — Tawaran A lebih murah.") : t("Look again — the bigger-looking number is not always the bigger saving.", "Lihat semula — nombor yang nampak lebih besar tidak semestinya penjimatan lebih besar.")}</Fb>
          <div className="grid gap-2 rounded-2xl bg-cream p-3 text-sm font-semibold sm:grid-cols-2">
            <div><p className="font-extrabold">A: 30% of RM80 = RM24</p><motion.div initial={{ width: 0 }} animate={{ width: `${(aFinal / 9000) * 100}%` }} className="mt-1 h-5 rounded-full bg-emerald-500" /><p>RM80 − RM24 = <strong>{formatMYR(aFinal)}</strong></p></div>
            <div><p className="font-extrabold">B: RM90 − RM25</p><motion.div initial={{ width: 0 }} animate={{ width: `${(bFinal / 9000) * 100}%` }} className="mt-1 h-5 rounded-full bg-amber-500" /><p>= <strong>{formatMYR(bFinal)}</strong></p></div>
          </div>
          <p className="text-sm font-semibold text-ink/70">{t("Knowing the percentage formula is a start. Understanding lets you compare real offers and decide.", "Mengetahui formula peratus ialah permulaan. Kefahaman membolehkan anda membanding tawaran sebenar dan membuat keputusan.")}</p>
        </div>
      )}
    </div>
  );
}

export function AwarenessSection() {
  const t = useT();
  const pairs: { k: [string, string]; u: [string, string]; icon: string }[] = [
    { icon: "％", k: ["A student may memorise percentages.", "Seorang murid mungkin menghafal peratus."], u: ["Can they compare discounts, manage a budget or recognise a misleading offer?", "Bolehkah mereka membanding diskaun, mengurus belanjawan atau mengenali tawaran mengelirukan?"] },
    { icon: "✖️", k: ["A student may memorise multiplication tables.", "Seorang murid mungkin menghafal sifir."], u: ["Can they estimate quantities, recognise patterns and calculate everyday purchases confidently?", "Bolehkah mereka menganggar kuantiti, mengenal corak dan mengira pembelian harian dengan yakin?"] },
    { icon: "🔬", k: ["A student may remember scientific facts.", "Seorang murid mungkin mengingati fakta saintifik."], u: ["Can they evaluate evidence, ask meaningful questions and explain why something happens?", "Bolehkah mereka menilai bukti, bertanya soalan bermakna dan menerangkan mengapa sesuatu berlaku?"] },
  ];
  const bridges: [string, string][] = [["Knowing and understanding.", "Mengetahui dan memahami."], ["Calculation and application.", "Pengiraan dan aplikasi."], ["Memorisation and reasoning.", "Hafalan dan penaakulan."], ["Academic achievement and practical intelligence.", "Pencapaian akademik dan kecerdasan praktikal."], ["Classroom knowledge and real-world decision-making.", "Ilmu bilik darjah dan keputusan dunia sebenar."]];
  return (
    <section className="section-pad relative overflow-hidden bg-gradient-to-b from-cream to-[#efe7ff]">
      <div className="container-x">
        <Reveal>
          <p className="text-center text-sm font-extrabold uppercase tracking-[0.18em] text-violet">{t("Educational awareness", "Kesedaran pendidikan")}</p>
          <h2 className="mx-auto mt-2 max-w-4xl text-balance text-center text-3xl font-bold leading-tight sm:text-5xl">{t("Knowing the Formula Is Not the Same as Understanding the Problem", "Mengetahui Formula Tidak Sama dengan Memahami Masalah")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="space-y-4">
            {pairs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="grid overflow-hidden rounded-[28px] bg-white shadow-lg sm:grid-cols-2">
                  <div className="bg-ink/5 p-5"><p className="text-xs font-extrabold uppercase tracking-wider text-ink/50">{t("Knowing", "Mengetahui")}</p><p className="mt-1 font-display text-lg font-bold">{p.icon} {t(...p.k)}</p></div>
                  <div className="relative bg-gradient-to-br from-violet to-bubble p-5 text-white"><p className="text-xs font-extrabold uppercase tracking-wider text-white/75">{t("Understanding", "Memahami")}</p><p className="mt-1 font-display text-lg font-bold">{t(...p.u)}</p></div>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <p className="text-lg leading-relaxed text-ink/80">{t("The objective of education is not simply to accumulate information. It is to develop the ability to connect knowledge with experience. BIJAK complements the work of teachers and schools by helping children bridge:", "Objektif pendidikan bukan sekadar mengumpul maklumat. Ia ialah membina keupayaan menghubungkan ilmu dengan pengalaman. BIJAK melengkapi usaha guru dan sekolah dengan membantu kanak-kanak merapatkan jurang antara:")}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">{bridges.map((b, i) => <li key={i} className="rounded-2xl bg-white px-4 py-2.5 font-bold shadow-sm">↔ {t(...b)}</li>)}</ul>
              <p className="mt-4 font-display text-xl font-bold text-grape">{t("Education should not end when the examination ends.", "Pendidikan tidak seharusnya berakhir apabila peperiksaan tamat.")}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}><DealCompare /></Reveal>
        </div>
      </div>
    </section>
  );
}
