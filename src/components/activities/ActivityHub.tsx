"use client";
import { Suspense, useEffect, useState, type ComponentType } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import type { Bi } from "@/data/meta";
import { useB, useT } from "@/lib/i18n";
import { ArrayActivity, BudgetActivity, CompoundActivity, CountActivity, FractionActivity, GraphActivity, PatternActivity, ProbabilityActivity, RatioActivity, ShapeActivity } from "./MathActivities";
import { AtomActivity, CircuitActivity, ColourActivity, ForceActivity, MatterActivity, PlantActivity, SolarActivity } from "./ScienceActivities";

type Level = "kg" | "primary" | "secondary";
export interface ActivityDef {
  id: string; level: Level; stream: "math" | "sains"; icon: string; title: Bi; obj: Bi; parent: Bi; educator: Bi; Comp: ComponentType;
}

export const ACTIVITIES: ActivityDef[] = [
  { id: "count", level: "kg", stream: "math", icon: "🧺", title: ["Drag & Count", "Seret & Kira"], obj: ["Count objects to 10 by touching each one once, then match the total to a numeral.", "Mengira objek hingga 10 dengan menyentuh setiap satu sekali, kemudian padankan jumlah dengan angka."], parent: ["Count real objects together: stairs, spoons, grapes. Ask “how do you know?”.", "Kira objek sebenar bersama: anak tangga, sudu, anggur. Tanya “bagaimana awak tahu?”."], educator: ["Use as a circle-time warm-up. Watch whether children point to each item once (one-to-one correspondence).", "Gunakan sebagai pemanasan. Perhatikan sama ada kanak-kanak menunjuk setiap item sekali (padanan satu dengan satu)."], Comp: CountActivity },
  { id: "pattern", level: "kg", stream: "math", icon: "🔴", title: ["Pattern Detective", "Detektif Corak"], obj: ["Recognise a repeating pattern and name its rule.", "Mengenal corak berulang dan menamakan peraturannya."], parent: ["Make patterns with food, socks or blocks. Let your child continue yours, then swap.", "Cipta corak dengan makanan, stoking atau blok. Biar anak menyambung corak anda, kemudian bertukar."], educator: ["Ask children to say the rule aloud before choosing. Extend with ABC and AAB patterns.", "Minta kanak-kanak menyebut peraturan sebelum memilih. Lanjutkan dengan corak ABC dan AAB."], Comp: PatternActivity },
  { id: "shapes", level: "kg", stream: "math", icon: "🔺", title: ["Shape Match", "Padan Bentuk"], obj: ["Name circles, squares, triangles and rectangles.", "Menamakan bulatan, segi empat sama, segi tiga dan segi empat tepat."], parent: ["Go on a shape hunt at home: find a circle, a rectangle, a triangle.", "Cari bentuk di rumah: cari bulatan, segi empat tepat, segi tiga."], educator: ["Discuss sides and corners to justify each match, not only the shape's name.", "Bincang sisi dan sudut untuk menjustifikasi setiap padanan, bukan sekadar nama bentuk."], Comp: ShapeActivity },
  { id: "fractions", level: "primary", stream: "math", icon: "🍕", title: ["Fraction Pizza", "Piza Pecahan"], obj: ["See a fraction as equal parts of a whole; discover equivalent fractions, decimals and percentages.", "Melihat pecahan sebagai bahagian sama keseluruhan; menemui pecahan setara, perpuluhan dan peratus."], parent: ["Cut a real pizza, roti canai or cake in different equal parts and name each piece.", "Potong piza, roti canai atau kek sebenar dalam bahagian sama berbeza dan namakan setiap kepingan."], educator: ["Ask: “Is 2/4 the same amount as 1/2? How do you know?” Link to fraction strips.", "Tanya: “Adakah 2/4 jumlah sama dengan 1/2? Bagaimana tahu?” Kaitkan dengan jalur pecahan."], Comp: FractionActivity },
  { id: "arrays", level: "primary", stream: "math", icon: "🔢", title: ["Multiplication Arrays", "Tatasusunan Darab"], obj: ["Understand multiplication as equal groups and see why a × b = b × a.", "Memahami darab sebagai kumpulan sama dan melihat mengapa a × b = b × a."], parent: ["Look for arrays at home: egg trays, window panes, tiles. Count in rows.", "Cari tatasusunan di rumah: dulang telur, kaca tingkap, jubin. Kira dalam baris."], educator: ["Have pupils build the same product with two different arrays.", "Minta murid membina hasil darab sama dengan dua tatasusunan berbeza."], Comp: ArrayActivity },
  { id: "ratio", level: "primary", stream: "math", icon: "🍚", title: ["Cooking Ratios", "Nisbah Memasak"], obj: ["Scale a recipe up and down while keeping the ratio the same.", "Menskala resipi naik dan turun sambil mengekalkan nisbah."], parent: ["Cook together and double or halve a recipe. Ask what changes and what stays the same.", "Memasak bersama dan gandakan atau separuhkan resipi. Tanya apa berubah dan apa kekal."], educator: ["Connect to unit ratios and tables of equivalent ratios.", "Kaitkan dengan nisbah unit dan jadual nisbah setara."], Comp: RatioActivity },
  { id: "budget", level: "primary", stream: "math", icon: "🛍️", title: ["Discount Shopper", "Pembeli Bijak"], obj: ["Compare discounted prices and plan within a budget.", "Membanding harga diskaun dan merancang dalam bajet."], parent: ["Estimate your grocery total together before reaching the counter.", "Anggar jumlah barangan runcit bersama sebelum sampai di kaunter."], educator: ["Ask which discount saves the most money, not only which has the biggest percentage.", "Tanya diskaun mana menjimatkan paling banyak wang, bukan sekadar peratusan terbesar."], Comp: BudgetActivity },
  { id: "compound", level: "secondary", stream: "math", icon: "📈", title: ["Compound Interest Lab", "Makmal Faedah Kompaun"], obj: ["Explore how rate and time change simple versus compound growth.", "Meneroka bagaimana kadar dan masa mengubah pertumbuhan mudah berbanding kompaun."], parent: ["Discuss savings and borrowing at home. What does time do to money?", "Bincang simpanan dan pinjaman di rumah. Apa kesan masa pada wang?"], educator: ["Ask learners to state assumptions (fixed rate, yearly compounding) and compare with a spreadsheet.", "Minta pelajar menyatakan andaian (kadar tetap, kompaun tahunan) dan banding dengan hamparan."], Comp: CompoundActivity },
  { id: "probability", level: "secondary", stream: "math", icon: "🪙", title: ["Probability Simulator", "Simulator Kebarangkalian"], obj: ["See how experimental results approach theoretical probability.", "Melihat bagaimana keputusan eksperimen menghampiri kebarangkalian teori."], parent: ["Flip a real coin 20 times and compare it with the simulator.", "Lambung syiling sebenar 20 kali dan banding dengan simulator."], educator: ["Discuss why small samples vary. Link to sampling and risk.", "Bincang mengapa sampel kecil berubah-ubah. Kaitkan dengan pensampelan dan risiko."], Comp: ProbabilityActivity },
  { id: "graph", level: "secondary", stream: "math", icon: "📐", title: ["Linear Graph Studio", "Studio Graf Linear"], obj: ["Connect the equation y = mx + c to its graph and solve for a given point.", "Mengaitkan persamaan y = mx + c dengan grafnya dan menyelesaikan untuk titik yang diberi."], parent: ["Ask your teenager to explain gradient with a real example, like speed or cost per item.", "Minta remaja menerangkan kecerunan dengan contoh sebenar, seperti laju atau kos setiap item."], educator: ["Ask for two different (m, c) pairs that satisfy a condition, then discuss why there can be many.", "Minta dua pasangan (m, c) berbeza yang memenuhi syarat, kemudian bincang mengapa boleh banyak."], Comp: GraphActivity },
  { id: "solar", level: "kg", stream: "sains", icon: "🪐", title: ["Solar System Explorer", "Penjelajah Sistem Suria"], obj: ["Learn the order of the planets and one key fact about each.", "Mempelajari susunan planet dan satu fakta utama setiap satu."], parent: ["Look at the Moon together and ask what you notice. Keep wonder alive.", "Lihat Bulan bersama dan tanya apa yang diperhatikan. Kekalkan rasa kagum."], educator: ["Use a string or corridor to model the huge distances between planets.", "Gunakan tali atau koridor untuk memodelkan jarak besar antara planet."], Comp: SolarActivity },
  { id: "plant", level: "kg", stream: "sains", icon: "🌱", title: ["Plant Growth Lab", "Makmal Pertumbuhan Tumbuhan"], obj: ["Discover what plants need and why a fair test changes only one thing.", "Menemui apa yang diperlukan tumbuhan dan mengapa ujian adil hanya mengubah satu perkara."], parent: ["Grow a bean in a clear cup. Draw it each day.", "Tanam kacang dalam cawan lutsinar. Lukis setiap hari."], educator: ["Ask learners to predict before changing the settings, then compare with the result.", "Minta pelajar meramal sebelum mengubah tetapan, kemudian banding dengan keputusan."], Comp: PlantActivity },
  { id: "matter", level: "primary", stream: "sains", icon: "🧊", title: ["States of Matter", "Keadaan Jirim"], obj: ["Relate temperature to particle movement in solids, liquids and gases.", "Mengaitkan suhu dengan pergerakan zarah dalam pepejal, cecair dan gas."], parent: ["Watch ice melt and a kettle boil (safely, from a distance). Ask what is changing.", "Perhati ais cair dan cerek mendidih (dengan selamat, dari jauh). Tanya apa yang berubah."], educator: ["Link to the particle model and to condensation and evaporation.", "Kaitkan dengan model zarah serta kondensasi dan penyejatan."], Comp: MatterActivity },
  { id: "colours", level: "kg", stream: "sains", icon: "🎨", title: ["Colour Mixing", "Campuran Warna"], obj: ["Predict and test what happens when primary paints are mixed.", "Meramal dan menguji apa berlaku apabila cat primer dicampur."], parent: ["Mix paints or food colouring in water. Predict first!", "Campur cat atau pewarna makanan dalam air. Ramal dahulu!"], educator: ["Discuss paint mixing versus mixing coloured light.", "Bincang campuran cat berbanding campuran cahaya berwarna."], Comp: ColourActivity },
  { id: "force", level: "secondary", stream: "sains", icon: "🚀", title: ["Force & Motion Lab", "Makmal Daya & Gerakan"], obj: ["Use F = m × a to predict motion and relate speed, distance and kinetic energy.", "Menggunakan F = m × a untuk meramal gerakan dan mengaitkan laju, jarak dan tenaga kinetik."], parent: ["Notice friction in daily life: sliding a box on tiles versus carpet.", "Perhati geseran dalam hidup harian: menolak kotak di atas jubin berbanding permaidani."], educator: ["Ask learners to predict, run, then explain any difference between prediction and result.", "Minta pelajar meramal, menjalankan, kemudian menerangkan sebarang perbezaan antara ramalan dan keputusan."], Comp: ForceActivity },
  { id: "circuit", level: "secondary", stream: "sains", icon: "💡", title: ["Circuit Builder", "Pembina Litar"], obj: ["Compare series and parallel circuits using V = I × R and power.", "Membanding litar siri dan selari menggunakan V = I × R dan kuasa."], parent: ["Ask why one light in a room can go off while the others stay on.", "Tanya mengapa satu lampu dalam bilik boleh padam sementara yang lain kekal menyala."], educator: ["Discuss the model's assumptions: identical ideal bulbs and a perfect battery.", "Bincang andaian model: mentol serupa yang ideal dan bateri sempurna."], Comp: CircuitActivity },
  { id: "atom", level: "secondary", stream: "sains", icon: "⚛️", title: ["Atom Builder", "Pembina Atom"], obj: ["Relate protons, neutrons and electrons to element, isotope and ion.", "Mengaitkan proton, neutron dan elektron dengan unsur, isotop dan ion."], parent: ["Ask your teenager what makes carbon different from oxygen.", "Tanya remaja apa yang membezakan karbon daripada oksigen."], educator: ["Note that this is a simplified shell model, useful for discussing its limits.", "Ambil perhatian ini model petala yang dipermudah, berguna untuk membincangkan batasannya."], Comp: AtomActivity },
];

const LEVELS: { k: "all" | Level; en: string; ms: string }[] = [
  { k: "all", en: "All", ms: "Semua" }, { k: "kg", en: "Kindergarten", ms: "Tadika" }, { k: "primary", en: "Primary", ms: "Rendah" }, { k: "secondary", en: "Secondary", ms: "Menengah" },
];

export function ActivityShell({ a }: { a: ActivityDef }) {
  const t = useT();
  const b = useB();
  const [rk, setRk] = useState(0);
  const { Comp } = a;
  return (
    <article className="overflow-hidden rounded-[32px] border border-ink/10 bg-white shadow-xl" aria-labelledby={`act-${a.id}`}>
      <div className="flex flex-wrap items-start justify-between gap-3 bg-gradient-to-r from-violet/10 to-bubble/10 p-5 sm:p-6">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wider text-violet">{a.stream === "math" ? "BIJAK Math" : "BIJAK Sains"} · {a.level === "kg" ? t("Kindergarten", "Tadika") : a.level === "primary" ? t("Primary", "Sekolah Rendah") : t("Secondary", "Sekolah Menengah")}</p>
          <h2 id={`act-${a.id}`} className="text-3xl font-bold">{a.icon} {b(a.title)}</h2>
          <p className="mt-1 max-w-2xl font-semibold text-ink/75"><span className="font-extrabold text-ink">{t("Learning objective: ", "Objektif pembelajaran: ")}</span>{b(a.obj)}</p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRk((x) => x + 1)}><RotateCcw size={16} aria-hidden /> {t("Reset & replay", "Set semula & main lagi")}</button>
      </div>
      <div className="p-5 sm:p-6"><Comp key={rk} /></div>
      <div className="grid gap-3 border-t border-ink/10 bg-cream p-5 text-sm sm:grid-cols-2 sm:p-6">
        <p><span className="font-extrabold text-violet">{t("Parent guidance: ", "Panduan ibu bapa: ")}</span>{b(a.parent)}</p>
        <p><span className="font-extrabold text-violet">{t("Educator guidance: ", "Panduan pendidik: ")}</span>{b(a.educator)}</p>
        <p className="text-xs font-semibold text-ink/55 sm:col-span-2">{t("No personal information is collected in these activities, and nothing you do here is saved or shared.", "Tiada maklumat peribadi dikumpul dalam aktiviti ini, dan tiada apa yang anda lakukan di sini disimpan atau dikongsi.")}</p>
      </div>
    </article>
  );
}

function HubInner() {
  const t = useT();
  const b = useB();
  const sp = useSearchParams();
  const initial = sp.get("a");
  const [lv, setLv] = useState<"all" | Level>("all");
  const [sub, setSub] = useState<"all" | "math" | "sains">("all");
  const [id, setId] = useState(initial && ACTIVITIES.some((x) => x.id === initial) ? initial : "fractions");
  useEffect(() => {
    if (initial && ACTIVITIES.some((x) => x.id === initial)) {
      setId(initial);
      setTimeout(() => document.getElementById("activity-stage")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, [initial]);
  const list = ACTIVITIES.filter((x) => (lv === "all" || x.level === lv) && (sub === "all" || x.stream === sub));
  const current = ACTIVITIES.find((x) => x.id === id) ?? ACTIVITIES[0];
  return (
    <div className="container-x pb-16">
      <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label={t("Filter activities", "Tapis aktiviti")}>
        {LEVELS.map((l) => <button key={l.k} type="button" aria-pressed={lv === l.k} onClick={() => setLv(l.k)} className={`btn btn-sm ${lv === l.k ? "btn-primary" : "btn-ghost"}`}>{t(l.en, l.ms)}</button>)}
        <span className="mx-2 h-6 w-px bg-ink/20" />
        {([["all", "All subjects", "Semua subjek"], ["math", "Mathematics", "Matematik"], ["sains", "Science", "Sains"]] as const).map(([k, en, ms]) => <button key={k} type="button" aria-pressed={sub === k} onClick={() => setSub(k)} className={`btn btn-sm ${sub === k ? "btn-sun" : "btn-ghost"}`}>{t(en, ms)}</button>)}
      </div>
      <ul className="no-scrollbar mb-8 flex gap-3 overflow-x-auto pb-2" aria-label={t("Activities", "Aktiviti")}>
        {list.map((x) => (
          <li key={x.id} className="flex-none">
            <button type="button" onClick={() => setId(x.id)} aria-pressed={x.id === id} className={`flex w-44 flex-col items-start gap-1 rounded-3xl border-2 p-4 text-left transition hover:-translate-y-1 ${x.id === id ? "border-violet bg-violet text-white shadow-lg" : "border-ink/10 bg-white"}`}>
              <span className="text-3xl" aria-hidden>{x.icon}</span>
              <span className="font-display text-base font-bold leading-tight">{b(x.title)}</span>
              <span className={`text-xs font-bold ${x.id === id ? "text-white/80" : "text-ink/55"}`}>{x.stream === "math" ? "Math" : "Sains"}</span>
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="font-bold">{t("No activities in this filter.", "Tiada aktiviti dalam penapis ini.")}</li>}
      </ul>
      <div id="activity-stage" className="scroll-mt-32"><ActivityShell key={current.id} a={current} /></div>
      <div className="mt-8 rounded-3xl bg-sun/30 p-5 text-center">
        <p className="font-display text-xl font-bold">{t("Love what you see? Every BIJAK book follows the same Explore → Create cycle.", "Suka apa yang anda lihat? Setiap buku BIJAK mengikut kitaran Teroka → Cipta yang sama.")}</p>
        <Link href="/shop" className="btn btn-primary mt-3">{t("Explore Collections", "Terokai Koleksi")}</Link>
      </div>
    </div>
  );
}

export function ActivityHub() {
  return <Suspense fallback={null}><HubInner /></Suspense>;
}
