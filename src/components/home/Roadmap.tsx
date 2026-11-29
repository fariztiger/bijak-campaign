"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mascot } from "@/components/art/Mascots";
import { useB, useT } from "@/lib/i18n";
import type { Bi, MascotKey } from "@/data/meta";
import { useReducedMotion } from "@/components/common/hooks";

interface Phase {
  n: string; name: Bi; stage: Bi; focus: Bi; intro: Bi; ex: Bi[]; parent: Bi; educator?: Bi;
  cta: Bi; btn: Bi; href: string; grad: string; dark: boolean; mascot: MascotKey; examples: Bi;
}

export const PHASES: Phase[] = [
  {
    n: "01", name: ["Discover", "Teroka"], stage: ["Early Childhood · Ages 4–7", "Awal Kanak-kanak · Umur 4–7"],
    focus: ["Number Sense, Spatial Intuition & Scientific Curiosity", "Pemahaman Nombor, Intuisi Ruang & Rasa Ingin Tahu Saintifik"],
    intro: ["Before children manipulate abstract numbers, they should experience numbers and relationships in the physical world through touch, sight and play.", "Sebelum kanak-kanak mengolah nombor abstrak, mereka patut mengalami nombor dan hubungan dalam dunia fizikal melalui sentuhan, penglihatan dan permainan."],
    ex: [["Counting familiar objects", "Mengira objek yang dikenali"], ["Building with blocks", "Membina dengan blok"], ["Recognising patterns and symmetry", "Mengenal corak dan simetri"], ["Sharing objects equally", "Berkongsi objek sama rata"], ["Sorting colours and sizes", "Menyusun warna dan saiz"], ["Observing plants and animals", "Memerhati tumbuhan dan haiwan"]],
    examples: ["What does ten look like? What does half feel like? How does a seed grow?", "Bagaimana rupa sepuluh? Bagaimana rasa setengah? Bagaimana biji tumbuh?"],
    parent: ["Your child's first experience with mathematics can begin with toys, storytelling, cooking, conversations and play. Make curiosity part of childhood.", "Pengalaman pertama anak anda dengan matematik boleh bermula dengan mainan, bercerita, memasak, perbualan dan permainan. Jadikan rasa ingin tahu sebahagian daripada zaman kanak-kanak."],
    cta: ["Give Your Child a Joyful Beginning", "Berikan Anak Anda Permulaan Yang Ceria"], btn: ["Explore Early Learning Collections", "Terokai Koleksi Pembelajaran Awal"], href: "/shop?band=kg",
    grad: "linear-gradient(140deg,#ffd0ea,#d6c4ff 55%,#a6f5ea)", dark: false, mascot: "kiki",
  },
  {
    n: "02", name: ["Connect", "Hubungkan"], stage: ["Primary Years · Ages 8–12", "Tahun Sekolah Rendah · Umur 8–12"],
    focus: ["Visual Logic, Conceptual Understanding & Real-World Connections", "Logik Visual, Kefahaman Konsep & Hubungan Dunia Sebenar"],
    intro: ["Shift from repetitive calculation alone toward meaningful visual modelling and everyday applications, so learners understand why rules work.", "Beralih daripada pengiraan berulang semata-mata kepada pemodelan visual bermakna dan aplikasi harian, supaya pelajar memahami mengapa peraturan berfungsi."],
    ex: [["A fraction becomes a shared pizza", "Pecahan menjadi piza yang dikongsi"], ["A percentage becomes a shopping discount", "Peratus menjadi diskaun membeli-belah"], ["A ratio becomes a recipe", "Nisbah menjadi resipi"], ["Geometry becomes architecture", "Geometri menjadi seni bina"], ["Probability becomes a game", "Kebarangkalian menjadi permainan"], ["Science explores everyday life", "Sains menerokai kehidupan harian"]],
    examples: ["Bar models, visual arithmetic, estimation, budgeting, simple experiments and structured problem-solving.", "Model bar, aritmetik visual, anggaran, belanjawan, eksperimen mudah dan penyelesaian masalah berstruktur."],
    parent: ["Help children recognise mathematics and science in everyday experiences. Encourage them to explain their thinking, explore alternative solutions and ask why.", "Bantu kanak-kanak mengenali matematik dan sains dalam pengalaman harian. Galakkan mereka menerangkan pemikiran, meneroka penyelesaian alternatif dan bertanya mengapa."],
    cta: ["Turn Everyday Moments into Learning Opportunities", "Jadikan Detik Harian Peluang Pembelajaran"], btn: ["Explore Primary School Collections", "Terokai Koleksi Sekolah Rendah"], href: "/shop?band=lp,up",
    grad: "linear-gradient(140deg,#070b2e,#3a1fa3 55%,#0a7be0)", dark: true, mascot: "nova",
  },
  {
    n: "03", name: ["Analyze", "Analisis"], stage: ["Secondary Years · Ages 13–17", "Tahun Menengah · Umur 13–17"],
    focus: ["Data Literacy, Modelling & Computational Thinking", "Literasi Data, Pemodelan & Pemikiran Komputasional"],
    intro: ["Increasingly sophisticated applications of mathematics, science and technology. Technology handles suitable computation while learners frame problems, understand assumptions and interpret results.", "Aplikasi matematik, sains dan teknologi yang semakin canggih. Teknologi mengendalikan pengiraan yang sesuai manakala pelajar merangka masalah, memahami andaian dan mentafsir keputusan."],
    ex: [["Statistics and data interpretation", "Statistik dan tafsiran data"], ["Financial literacy and compound interest", "Literasi kewangan dan faedah kompaun"], ["Risk and uncertainty", "Risiko dan ketidakpastian"], ["Spreadsheet analysis and coding logic", "Analisis hamparan dan logik pengekodan"], ["Climate, energy and transport data", "Data iklim, tenaga dan pengangkutan"], ["Responsible artificial intelligence", "Kecerdasan buatan yang bertanggungjawab"]],
    examples: ["Personal finance, sports analytics, business optimisation, scientific research and engineering challenges.", "Kewangan peribadi, analitik sukan, pengoptimuman perniagaan, penyelidikan saintifik dan cabaran kejuruteraan."],
    parent: ["Your teenager will enter a world shaped by artificial intelligence, data, automation and complex decisions. Help them develop the analytical skills to navigate it.", "Remaja anda akan memasuki dunia yang dibentuk oleh kecerdasan buatan, data, automasi dan keputusan kompleks. Bantu mereka membina kemahiran analitikal untuk melaluinya."],
    educator: ["Complement predetermined-answer exercises with open-ended investigations, mathematical modelling and evidence-based reasoning.", "Lengkapkan latihan berjawapan tetap dengan penyiasatan terbuka, pemodelan matematik dan penaakulan berasaskan bukti."],
    cta: ["Prepare Your Teenager for a Technology-Driven Future", "Sediakan Remaja Anda untuk Masa Depan Berteraskan Teknologi"], btn: ["Explore Secondary School Collections", "Terokai Koleksi Sekolah Menengah"], href: "/shop?band=ls,us",
    grad: "linear-gradient(140deg,#09102e,#153e75 55%,#12b5b0)", dark: true, mascot: "aiko",
  },
  {
    n: "04", name: ["Innovate", "Inovasi"], stage: ["Higher Application & Lifelong Learning · Ages 18+", "Aplikasi Tinggi & Pembelajaran Sepanjang Hayat · Umur 18+"],
    focus: ["Interdisciplinary Problem-Solving, Innovation & Adaptive Intelligence", "Penyelesaian Masalah Antara Disiplin, Inovasi & Kecerdasan Adaptif"],
    intro: ["Applying mathematics, scientific reasoning and computational thinking across healthcare, design, engineering, economics, sustainability and public policy, with responsible AI-assisted workflows that preserve human judgement and verification.", "Mengaplikasikan matematik, penaakulan saintifik dan pemikiran komputasional merentas penjagaan kesihatan, reka bentuk, kejuruteraan, ekonomi, kelestarian dan dasar awam, dengan aliran kerja berbantukan AI yang bertanggungjawab dan mengekalkan pertimbangan serta pengesahan manusia."],
    ex: [["Healthcare and design", "Penjagaan kesihatan dan reka bentuk"], ["Engineering and economics", "Kejuruteraan dan ekonomi"], ["Entrepreneurship and strategy", "Keusahawanan dan strategi"], ["Environmental sustainability", "Kelestarian alam sekitar"], ["Public policy", "Dasar awam"], ["Artificial intelligence and technology", "Kecerdasan buatan dan teknologi"]],
    examples: ["Translating complex, unfamiliar and imperfect situations into structured, solvable frameworks.", "Menterjemah situasi kompleks, asing dan tidak sempurna kepada rangka kerja berstruktur yang boleh diselesaikan."],
    parent: ["The goal is not only to produce people who know mathematics, but adaptable individuals who apply knowledge across disciplines and contribute to society.", "Matlamatnya bukan sekadar melahirkan insan yang tahu matematik, tetapi individu adaptif yang mengaplikasikan ilmu merentas disiplin dan menyumbang kepada masyarakat."],
    cta: ["Become a Lifelong Problem Solver", "Jadilah Penyelesai Masalah Sepanjang Hayat"], btn: ["Discover Our Future Learning Vision", "Ketahui Visi Pembelajaran Masa Depan Kami"], href: "/method#vision",
    grad: "linear-gradient(140deg,#050a1f,#0b1a3d 55%,#8a6a10)", dark: true, mascot: "axel",
  },
];

export function Roadmap() {
  const t = useT();
  const b = useB();
  const [i, setI] = useState(0);
  const p = PHASES[i];
  const ink = p.dark ? "text-white" : "text-ink";
  return (
    <div>
      <div role="tablist" aria-label={t("Learning roadmap phases", "Fasa peta pembelajaran")} className="mx-auto mb-6 flex max-w-3xl items-stretch gap-2 overflow-x-auto no-scrollbar">
        {PHASES.map((ph, k) => (
          <button key={ph.n} role="tab" id={`ph-t-${k}`} aria-selected={k === i} aria-controls="ph-panel" onClick={() => setI(k)} className={`relative flex-1 whitespace-nowrap rounded-2xl px-3 py-3 text-center font-display transition ${k === i ? "bg-ink text-white shadow-lg" : "bg-white text-ink hover:bg-violet/10"}`}>
            <span className="block text-xs font-bold opacity-70">{t("Phase", "Fasa")} {ph.n}</span>
            <span className="block text-lg font-bold">{b(ph.name)}</span>
            {k === i && <motion.span layoutId="ph-ind" className="absolute inset-x-4 -bottom-1 h-1 rounded-full bg-sun" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={p.n} id="ph-panel" role="tabpanel" aria-labelledby={`ph-t-${i}`} initial={{ opacity: 0, y: 20, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className={`${p.dark ? "on-dark" : ""} relative overflow-hidden rounded-[36px] p-6 shadow-2xl sm:p-10 ${ink}`} style={{ background: p.grad }}>
          <div aria-hidden className="absolute -right-10 -top-16 font-display text-[18rem] font-bold leading-none opacity-[0.08]">{p.n}</div>
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] opacity-80">{t("Phase", "Fasa")} {p.n} · {b(p.stage)}</p>
              <h3 className="mt-1 text-5xl font-bold sm:text-6xl">{b(p.name)}</h3>
              <p className="mt-2 font-display text-xl font-bold opacity-95">{t("Core focus:", "Fokus utama:")} {b(p.focus)}</p>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed opacity-90">{b(p.intro)}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {p.ex.map((e, k) => (<li key={k} className={`rounded-2xl px-4 py-2.5 text-sm font-bold ${p.dark ? "bg-white/12" : "bg-white/70"}`}>✦ {b(e)}</li>))}
              </ul>
              <p className="mt-4 text-sm font-semibold italic opacity-90">{b(p.examples)}</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="mx-auto"><Mascot k={p.mascot} size={170} className="float-a" /></div>
              <div className={`rounded-3xl p-4 text-sm leading-relaxed ${p.dark ? "bg-white/12" : "bg-white/75"}`}>
                <p className="font-extrabold uppercase tracking-wider opacity-80">{t("For parents", "Untuk ibu bapa")}</p>
                <p className="mt-1 font-semibold">{b(p.parent)}</p>
                {p.educator && (<><p className="mt-3 font-extrabold uppercase tracking-wider opacity-80">{t("For educators", "Untuk pendidik")}</p><p className="mt-1 font-semibold">{b(p.educator)}</p></>)}
              </div>
              <div>
                <p className="font-display text-xl font-bold">{b(p.cta)}</p>
                <Link href={p.href} className={`btn mt-3 ${p.dark ? "btn-sun" : "btn-primary"}`}>{b(p.btn)}</Link>
                {p.n === "04" && <p className="mt-2 text-xs font-semibold opacity-80">{t("This stage is part of BIJAK's long-term educational vision. No higher-education publications are currently offered.", "Peringkat ini sebahagian daripada visi pendidikan jangka panjang BIJAK. Tiada penerbitan pendidikan tinggi ditawarkan buat masa ini.")}</p>}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export const STEPS: { k: string; en: [string, string]; ms: [string, string]; c: string; icon: string }[] = [
  { k: "explore", en: ["Explore", "Begin with curiosity, observation, questions and meaningful experiences."], ms: ["Teroka", "Mulakan dengan rasa ingin tahu, pemerhatian, soalan dan pengalaman bermakna."], c: "#ff4fa3", icon: "🔭" },
  { k: "visualize", en: ["Visualize", "Represent abstract ideas through objects, illustrations, diagrams, models and interactive activities."], ms: ["Visualkan", "Wakilkan idea abstrak melalui objek, ilustrasi, gambar rajah, model dan aktiviti interaktif."], c: "#ffb703", icon: "🎨" },
  { k: "understand", en: ["Understand", "Discover relationships, concepts, principles and underlying reasoning."], ms: ["Fahami", "Temui perhubungan, konsep, prinsip dan penaakulan di sebaliknya."], c: "#12c9b8", icon: "💡" },
  { k: "practice", en: ["Practice", "Develop fluency through structured, progressively challenging exercises."], ms: ["Latih", "Bina kefasihan melalui latihan berstruktur yang semakin mencabar."], c: "#6c3df0", icon: "✏️" },
  { k: "apply", en: ["Apply", "Transfer knowledge into practical situations and unfamiliar real-world problems."], ms: ["Aplikasi", "Pindahkan pengetahuan ke situasi praktikal dan masalah dunia sebenar yang asing."], c: "#3b82f6", icon: "🧭" },
  { k: "create", en: ["Create", "Encourage learners to investigate new questions, develop solutions and explore alternative approaches."], ms: ["Cipta", "Galakkan pelajar menyiasat soalan baharu, membina penyelesaian dan meneroka pendekatan alternatif."], c: "#22c55e", icon: "🚀" },
];

export function LearningCycle({ dark = false }: { dark?: boolean }) {
  const t = useT();
  const reduce = useReducedMotion();
  const [a, setA] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || reduce) return;
    const id = setInterval(() => setA((x) => (x + 1) % 6), 4200);
    return () => clearInterval(id);
  }, [hold, reduce]);
  const s = STEPS[a];
  const lang = t("en", "ms") as "en" | "ms";
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr]" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}>
      <div className="relative mx-auto aspect-square w-full max-w-[460px]">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="200" cy="200" r="150" fill="none" stroke={dark ? "#ffffff33" : "#1b134022"} strokeWidth="2" strokeDasharray="4 8" className="spin-slow" style={{ transformOrigin: "200px 200px" }} />
          {STEPS.map((st, k) => {
            const a0 = (k / 6) * Math.PI * 2 - Math.PI / 2 + 0.12, a1 = ((k + 1) / 6) * Math.PI * 2 - Math.PI / 2 - 0.12;
            const R = 150;
            return <path key={st.k} d={`M${200 + R * Math.cos(a0)} ${200 + R * Math.sin(a0)} A${R} ${R} 0 0 1 ${200 + R * Math.cos(a1)} ${200 + R * Math.sin(a1)}`} stroke={st.c} strokeWidth={k === a ? 16 : 8} strokeLinecap="round" fill="none" style={{ transition: "stroke-width .4s", opacity: k === a ? 1 : 0.55 }} />;
          })}
        </svg>
        {STEPS.map((st, k) => {
          const ang = (k / 6) * Math.PI * 2 - Math.PI / 2 + Math.PI / 6;
          const x = 50 + 37.5 * Math.cos(ang), y = 50 + 37.5 * Math.sin(ang);
          return (
            <button key={st.k} type="button" onClick={() => setA(k)} aria-pressed={k === a} aria-label={`${k + 1}. ${st[lang][0]}`} className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display font-bold text-white shadow-xl transition-all" style={{ left: `${x}%`, top: `${y}%`, width: k === a ? 84 : 62, height: k === a ? 84 : 62, background: st.c, outline: k === a ? "4px solid #fff" : "none" }}>
              <span className="text-2xl leading-none">{st.icon}</span>
              <span className="text-[10px] leading-tight">{st[lang][0]}</span>
            </button>
          );
        })}
        <div className="absolute inset-[26%] grid place-items-center rounded-full text-center" style={{ background: dark ? "rgba(255,255,255,.1)" : "#fff", boxShadow: "0 10px 40px -10px rgba(60,30,160,.35)" }}>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-widest opacity-70">{t("The BIJAK", "Kitaran")}</p>
            <p className="font-display text-2xl font-bold leading-tight">{t("Learning", "Pembelajaran")}<br />{t("Cycle", "BIJAK")}</p>
          </div>
        </div>
      </div>
      <div aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={s.k} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em]" style={{ color: s.c }}>{t("Step", "Langkah")} {a + 1} / 6</p>
            <h3 className="mt-1 text-5xl font-bold" style={{ color: dark ? "#fff" : undefined }}>{s.icon} {s[lang][0]}</h3>
            <p className={`mt-3 text-xl leading-relaxed ${dark ? "text-white/85" : "text-ink/80"}`}>{s[lang][1]}</p>
          </motion.div>
        </AnimatePresence>
        <p className={`mt-6 font-display text-xl font-bold ${dark ? "text-sun" : "text-violet"}`}>{STEPS.map((x) => x[lang][0]).join(". ")}.</p>
        <p className={`mt-3 text-sm ${dark ? "text-white/65" : "text-ink/60"}`}>{t("BIJAK Production's educational design philosophy. It guides how every book, activity and guide is written.", "Falsafah reka bentuk pendidikan BIJAK Production. Ia membimbing cara setiap buku, aktiviti dan panduan ditulis.")}</p>
      </div>
    </div>
  );
}
