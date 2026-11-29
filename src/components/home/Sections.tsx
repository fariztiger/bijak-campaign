"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookCover } from "@/components/art/Cover";
import { Mascot } from "@/components/art/Mascots";
import { Reveal, SectionHead } from "@/components/common/ui";
import { BUNDLES, PRODUCTS, getProduct } from "@/data/catalogue";
import { BANDS, EDITIONS, EDITION_KEYS, STREAMS, pick, type Band, type EditionKey, type MascotKey } from "@/data/meta";
import { useB, useLang, useT } from "@/lib/i18n";
import { ProductCard } from "@/components/shop/ProductCard";
import { BundleCard } from "@/components/shop/BundleCard";
import { FractionActivity } from "@/components/activities/MathActivities";
import { ACTIVITIES } from "@/components/activities/ActivityHub";
import { Newsletter } from "@/components/common/Newsletter";

export function BrandHook() {
  const t = useT();
  return (
    <section className="on-dark relative overflow-hidden bg-night py-14 text-white sm:py-20">
      <div aria-hidden className="absolute inset-0 opacity-50" style={{ background: "radial-gradient(700px 300px at 20% 0%,#6c3df0,transparent 70%),radial-gradient(600px 300px at 90% 100%,#12c9b8,transparent 70%)" }} />
      <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h2 className="text-balance text-3xl font-bold leading-tight sm:text-5xl">{t("The World Is Changing. Shouldn't the Way We Educate Our Children Change Too?", "Dunia Sedang Berubah. Bukankah Cara Kita Mendidik Anak-anak Patut Berubah Juga?")}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{t("Imagine a generation of children who do not fear mathematics. A generation that sees numbers as tools, science as discovery, mistakes as learning opportunities and technology as a medium for creativity and innovation.", "Bayangkan satu generasi kanak-kanak yang tidak takut matematik. Generasi yang melihat nombor sebagai alat, sains sebagai penemuan, kesilapan sebagai peluang belajar dan teknologi sebagai medium kreativiti dan inovasi.")}</p>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/85">{t("Not simply because they memorised thousands of answers, but because they learned how to think.", "Bukan semata-mata kerana mereka menghafal beribu jawapan, tetapi kerana mereka belajar cara berfikir.")}</p>
          <p className="mt-5 font-display text-2xl font-bold text-sun">{t("Don't just teach your child what to think. Help them discover how to think.", "Jangan sekadar ajar anak anda apa yang perlu difikir. Bantu mereka menemui cara berfikir.")}</p>
          <Link href="/method" className="btn btn-sun mt-6">{t("Discover a Better Way to Learn", "Ketahui Cara Belajar Yang Lebih Baik")} <ArrowRight size={18} aria-hidden /></Link>
        </Reveal>
        <div className="relative hidden h-64 lg:block"><div className="float-a absolute left-2 top-2"><Mascot k="atom" size={170} /></div><div className="float-b absolute bottom-0 right-4"><Mascot k="robo" size={140} /></div></div>
      </div>
    </section>
  );
}

export function BackToSchool() {
  const t = useT();
  const list = PRODUCTS.filter((p) => p.edition === "bts");
  return (
    <section className="section-pad relative overflow-hidden" style={{ background: "linear-gradient(135deg,#ff4fa3,#ff8a5c 55%,#ffc933)" }}>
      <div className="container-x">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <p className="chip bg-white text-bubble">{t("Featured promotion", "Promosi pilihan")}</p>
              <h2 className="mt-3 text-4xl font-bold sm:text-6xl">{t("Back to School Edition", "Edisi Kembali ke Sekolah")}</h2>
              <p className="mt-2 max-w-xl text-lg font-semibold text-white/95">{t("The flagship annual collection: progressive learning and academic preparation, with 5%–15% off the RM49.90 retail price.", "Koleksi tahunan utama: pembelajaran progresif dan persediaan akademik, dengan diskaun 5%–15% daripada harga runcit RM49.90.")}</p>
            </div>
            <div className="flex gap-3"><Link href="/shop?edition=bts" className="btn bg-white text-bubble">{t("Shop the Edition", "Beli Edisi Ini")}</Link><Link href="/bundles" className="btn btn-line text-white">{t("Mega Pack", "Pek Mega")}</Link></div>
          </div>
        </Reveal>
        <ul className="no-scrollbar -mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4">
          {list.map((p) => <li key={p.id} className="w-[270px] flex-none snap-start"><ProductCard p={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}

export function ShopByStream() {
  const t = useT();
  const b = useB();
  const cards: { s: "math" | "sains"; m: MascotKey[]; grad: string; to: string }[] = [
    { s: "math", m: ["numi", "robo"], grad: "linear-gradient(135deg,#ffe07a,#ffa7d6 60%,#c4a3ff)", to: "/shop?stream=math" },
    { s: "sains", m: ["luna", "nova"], grad: "linear-gradient(135deg,#8ff0cf,#7fd8ff 55%,#a8a4ff)", to: "/shop?stream=sains" },
  ];
  return (
    <section className="section-pad container-x">
      <SectionHead eyebrow={t("Shop by stream", "Beli mengikut aliran")} title={t("Two worlds of discovery", "Dua dunia penemuan")} sub={t("BIJAK Math and BIJAK Sains share one learning philosophy, with different adventures.", "BIJAK Math dan BIJAK Sains berkongsi satu falsafah pembelajaran, dengan pengembaraan berbeza.")} />
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.s} delay={i * 0.1}>
            <Link href={c.to} className="group relative block overflow-hidden rounded-[36px] p-8 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl" style={{ background: c.grad }}>
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-ink/70">{b(STREAMS[c.s].full)}</p>
              <h3 className="mt-1 text-5xl font-bold">{STREAMS[c.s].name}</h3>
              <p className="mt-3 max-w-xs text-lg font-semibold text-ink/80">{b(STREAMS[c.s].blurb)}</p>
              <span className="btn btn-primary mt-6">{t("Browse", "Layari")} {STREAMS[c.s].name} <ArrowRight size={18} aria-hidden /></span>
              <div className="absolute -bottom-3 right-3 flex items-end"><Mascot k={c.m[0]} size={120} className="float-a" /><Mascot k={c.m[1]} size={150} className="float-b -ml-6" /></div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ShopByLevel() {
  const t = useT();
  const lang = useLang();
  const tiles: { band: Band; cover: string; m: MascotKey }[] = [
    { band: "kg", cover: "math-ages-4-5", m: "bobo" }, { band: "lp", cover: "math-standard-1", m: "aurora" }, { band: "up", cover: "sains-standard-5", m: "nova" }, { band: "ls", cover: "math-form-2", m: "aiko" }, { band: "us", cover: "sains-form-4", m: "axel" },
  ];
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <SectionHead eyebrow={t("Shop by level", "Beli mengikut peringkat")} title={t("A new universe for every stage", "Alam baharu untuk setiap peringkat")} sub={t("Each level has its own original artwork and characters, growing up with your learner.", "Setiap peringkat mempunyai karya seni dan watak asli sendiri, membesar bersama pelajar anda.")} />
        <ul className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          {tiles.map((x, i) => {
            const B = BANDS[x.band];
            const p = getProduct(x.cover)!;
            return (
              <li key={x.band}>
                <Reveal delay={i * 0.06} className="h-full">
                  <Link href={`/shop?band=${x.band}`} className={`${B.dark ? "on-dark text-white" : "text-ink"} group relative flex h-full min-h-[330px] flex-col overflow-hidden rounded-[30px] p-5 shadow-lg transition hover:-translate-y-1.5 hover:shadow-2xl`} style={{ background: B.grad }}>
                    <p className="text-xs font-extrabold uppercase tracking-wider opacity-80">{pick(B.label, lang)}</p>
                    <h3 className="mt-1 font-display text-xl font-bold leading-tight">{pick(B.universe, lang)}</h3>
                    <div className="relative mt-auto flex items-end justify-between pt-4">
                      <div className="w-[46%] -rotate-3 overflow-hidden rounded-md shadow-xl ring-2 ring-white transition group-hover:rotate-0"><div className="aspect-[3/4]"><BookCover product={p} lang={lang} /></div></div>
                      <Mascot k={x.m} size={104} className="float-a" />
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 font-display font-bold">{t("Explore", "Terokai")} <ArrowRight size={16} aria-hidden /></span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function FeaturedRow({ eyebrow, title, slugs, to, bg }: { eyebrow: string; title: string; slugs: string[]; to: string; bg?: string }) {
  const t = useT();
  return (
    <section className={`section-pad ${bg ?? ""}`}>
      <div className="container-x">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-violet">{eyebrow}</p><h2 className="text-3xl font-bold sm:text-5xl">{title}</h2></div>
          <Link href={to} className="btn btn-ghost btn-sm">{t("View all", "Lihat semua")} <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <ul className="grid gap-5 min-[560px]:grid-cols-2 lg:grid-cols-4">
          {slugs.map((s) => { const p = getProduct(s); return p ? <li key={s}><Reveal className="h-full"><ProductCard p={p} /></Reveal></li> : null; })}
        </ul>
      </div>
    </section>
  );
}

export function InteractiveSection() {
  const t = useT();
  const b = useB();
  const featured = ["fractions", "compound", "circuit", "solar", "count", "atom"];
  return (
    <section className="on-dark section-pad relative overflow-hidden bg-gradient-to-br from-[#0e0a3a] via-[#20106b] to-[#0a3d68] text-white">
      <div className="container-x">
        <SectionHead dark eyebrow={t("Interactive educational experiences", "Pengalaman pendidikan interaktif")} title={t("Don't just read about it. Try it.", "Jangan sekadar baca. Cubalah.")} sub={t("Working activities for every stage, with instant feedback, reset and replay, and guidance for parents and educators.", "Aktiviti berfungsi untuk setiap peringkat, dengan maklum balas segera, set semula dan main semula, serta panduan untuk ibu bapa dan pendidik.")} />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal><div className="rounded-[32px] bg-white p-5 text-ink shadow-2xl sm:p-6"><p className="text-sm font-extrabold uppercase tracking-wider text-violet">🍕 {t("Try it now: Fraction Pizza", "Cuba sekarang: Piza Pecahan")}</p><div className="mt-3"><FractionActivity /></div></div></Reveal>
          <div className="grid grid-cols-2 gap-3">
            {featured.map((id) => { const a = ACTIVITIES.find((x) => x.id === id)!; return (
              <Link key={id} href={`/learn?a=${id}`} className="glass-dark flex flex-col rounded-3xl p-4 transition hover:-translate-y-1 hover:bg-white/20"><span className="text-3xl" aria-hidden>{a.icon}</span><span className="mt-1 font-display text-lg font-bold leading-tight">{b(a.title)}</span><span className="mt-auto pt-2 text-xs font-bold text-white/70">{a.stream === "math" ? "Math" : "Sains"}</span></Link>); })}
            <Link href="/learn" className="btn btn-sun col-span-2">{t("All interactive activities", "Semua aktiviti interaktif")} <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const ED_ICON: Record<EditionKey, string> = { bts: "🎒", adv: "🗺️", mas: "🏅", exam: "📝", gen: "🧠", disc: "🔬", dig: "💻", fut: "🚀" };
export function CollectionsSection() {
  const t = useT();
  const lang = useLang();
  return (
    <section className="section-pad container-x">
      <SectionHead eyebrow={t("Featured educational collections", "Koleksi pendidikan pilihan")} title={t("Collectible editions, one BIJAK family", "Edisi koleksi, satu keluarga BIJAK")} sub={t("Each edition has its own personality and purpose, with consistent BIJAK branding.", "Setiap edisi mempunyai personaliti dan tujuan tersendiri, dengan jenama BIJAK yang konsisten.")} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {EDITION_KEYS.map((k, i) => {
          const e = EDITIONS[k]; const n = PRODUCTS.filter((p) => p.edition === k).length;
          return (
            <li key={k}><Reveal delay={(i % 4) * 0.06} className="h-full"><Link href={`/shop?edition=${k}`} className="group relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-[28px] p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl" style={{ background: `linear-gradient(135deg,${e.c1},${e.c2})`, color: e.text }}>
              <span aria-hidden className="absolute -right-3 -top-3 text-7xl opacity-30 transition group-hover:rotate-12 group-hover:scale-110">{ED_ICON[k]}</span>
              <h3 className="font-display text-2xl font-bold leading-tight">{pick(e.name, lang)}</h3>
              <p className="mt-1 text-sm font-semibold opacity-90">{pick(e.desc, lang)}</p>
              <p className="mt-auto pt-3 text-sm font-extrabold">{n} {n === 1 ? t("title", "tajuk") : t("titles", "tajuk")} →</p>
            </Link></Reveal></li>);
        })}
      </ul>
    </section>
  );
}

export function NewPublications() {
  const t = useT();
  const newest = [...PRODUCTS].sort((a, b) => b.release - a.release).slice(0, 4).map((p) => p.slug);
  return <FeaturedRow bg="bg-white" eyebrow={t("New publication highlights", "Sorotan penerbitan baharu")} title={t("Newest in the catalogue", "Terbaharu dalam katalog")} slugs={newest} to="/shop?sort=newest" />;
}

export function ParentSection() {
  const t = useT();
  const tips: [string, string][] = [["Ask “How did you figure that out?”", "Tanya “Bagaimana awak tahu itu?”"], ["Estimate grocery expenses together", "Anggar perbelanjaan runcit bersama"], ["Explore measurements while cooking", "Terokai sukatan semasa memasak"], ["Praise reasoning and persistence", "Puji penaakulan dan ketabahan"]];
  return (
    <section className="section-pad relative overflow-hidden" style={{ background: "linear-gradient(135deg,#ffe9f5,#fff1d6 60%,#e5f8ff)" }}>
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal><div className="relative mx-auto flex h-72 w-72 items-center justify-center rounded-full bg-white/70 shadow-xl sm:h-80 sm:w-80"><Mascot k="numi" size={190} className="float-a" /><span className="absolute -right-2 top-6 rotate-6 rounded-3xl bg-sun px-4 py-2 font-display text-lg font-bold shadow-lg">“{t("How did you figure that out?", "Bagaimana awak tahu itu?")}”</span></div></Reveal>
        <Reveal delay={0.1}>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-bubble">{t("Parent awareness", "Kesedaran ibu bapa")}</p>
          <h2 className="mt-1 text-balance text-3xl font-bold sm:text-5xl">{t("Your Child's Future Is Bigger Than an Examination Result", "Masa Depan Anak Anda Lebih Besar Daripada Keputusan Peperiksaan")}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{t("Success includes academic achievement, but also confidence, curiosity, independence, creativity, adaptability and thoughtful decision-making. You do not need to be a mathematics expert to nurture a mathematically curious child.", "Kejayaan termasuk pencapaian akademik, tetapi juga keyakinan, rasa ingin tahu, kebebasan, kreativiti, daya suai dan pembuatan keputusan yang bijak. Anda tidak perlu pakar matematik untuk memupuk anak yang ingin tahu tentang matematik.")}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">{tips.map((x, i) => <li key={i} className="rounded-2xl bg-white/80 px-4 py-2.5 font-bold shadow-sm">✦ {t(...x)}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/parents" className="btn btn-primary">{t("Discover Learning Resources for Your Child", "Temui Sumber Pembelajaran untuk Anak Anda")}</Link><Link href="/parents/guide" className="btn btn-ghost">{t("Explore the BIJAK Parenting Guide", "Terokai Panduan Ibu Bapa BIJAK")}</Link></div>
        </Reveal>
      </div>
    </section>
  );
}

export function EducatorSection() {
  const t = useT();
  const items: [string, string][] = [["Student workbooks", "Buku kerja murid"], ["Conceptual teaching guides", "Panduan pengajaran konsep"], ["Scientific inquiry activities", "Aktiviti inkuiri saintifik"], ["Differentiated learning resources", "Sumber pembelajaran terbeza"], ["Classroom discussion prompts", "Gesaan perbincangan kelas"], ["Interactive digital activities", "Aktiviti digital interaktif"]];
  return (
    <section className="on-dark section-pad relative overflow-hidden bg-gradient-to-br from-[#06303a] via-[#0b4a6f] to-[#1d2f8f] text-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-sun">{t("Educator adoption", "Penggunaan pendidik")}</p>
          <h2 className="mt-1 text-balance text-3xl font-bold sm:text-5xl">{t("Inspire Understanding. Transform Learning.", "Inspirasikan Kefahaman. Ubah Pembelajaran.")}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{t("BIJAK complements existing teaching methods through structured publications, visual reasoning, scientific inquiry and practical applications. Adapt them to your classroom and your learners.", "BIJAK melengkapi kaedah pengajaran sedia ada melalui penerbitan berstruktur, penaakulan visual, inkuiri saintifik dan aplikasi praktikal. Sesuaikan dengan bilik darjah dan pelajar anda.")}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">{items.map((x, i) => <li key={i} className="glass-dark rounded-2xl px-4 py-2.5 font-bold">✓ {t(...x)}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/educators" className="btn btn-sun">{t("Bring BIJAK into Your Classroom", "Bawa BIJAK ke Bilik Darjah Anda")}</Link><Link href="/educators#resources" className="btn btn-line text-white">{t("Explore Educator Resources", "Terokai Sumber Pendidik")}</Link></div>
          <Link href="/partnerships" className="mt-4 inline-block font-display text-lg font-bold underline underline-offset-4">{t("Become a BIJAK Education Partner →", "Jadi Rakan Pendidikan BIJAK →")}</Link>
        </Reveal>
        <div className="relative hidden h-72 lg:block"><div className="float-a absolute left-6 top-0"><Mascot k="atom" size={190} /></div><div className="float-b absolute bottom-0 right-6"><Mascot k="luna" size={150} /></div></div>
      </div>
    </section>
  );
}

export function BundlesSection() {
  const t = useT();
  return (
    <section className="section-pad container-x">
      <SectionHead eyebrow={t("Educational bundles", "Bundel pendidikan")} title={t("More books, more savings", "Lebih banyak buku, lebih jimat")} sub={t("Bundle prices are calculated from the included books. Open any bundle to see exactly what is inside.", "Harga bundel dikira daripada buku yang disertakan. Buka mana-mana bundel untuk melihat kandungannya.")} />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{BUNDLES.map((b) => <li key={b.id}><Reveal className="h-full"><BundleCard b={b} /></Reveal></li>)}</ul>
    </section>
  );
}

export function PartnershipSection() {
  const t = useT();
  const cards: [string, string, string, string, string][] = [
    ["🏫", "Schools & institutions", "Sekolah & institusi", "institution", "Resource adoption and institutional collaboration."],
    ["🧸", "Kindergarten operators", "Pengendali tadika", "kindergarten", "Early-learning collections for your centre."],
    ["📚", "Tuition centres & tutors", "Pusat tuisyen & tutor", "tuition", "Bulk purchase and classroom-ready materials."],
    ["🤝", "Strategic & content partners", "Rakan strategik & kandungan", "pilot", "Pilot programmes and content collaboration."],
  ];
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <SectionHead eyebrow={t("Partnership opportunities", "Peluang perkongsian")} title={t("One Child. One Classroom. One Generation at a Time.", "Seorang Kanak-kanak. Sebuah Bilik Darjah. Satu Generasi pada Satu Masa.")} sub={t("Meaningful change needs parents, educators, researchers, developers and institutions working together.", "Perubahan bermakna memerlukan ibu bapa, pendidik, penyelidik, pembangun dan institusi bekerjasama.")} />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(([e, en, ms, ty, d], i) => (
            <li key={ty}><Reveal delay={i * 0.06} className="h-full"><Link href={`/partnerships?type=${ty}#enquiry`} className="flex h-full flex-col rounded-[28px] border-2 border-ink/10 bg-cream p-5 transition hover:-translate-y-1 hover:border-violet hover:shadow-xl"><span className="text-4xl" aria-hidden>{e}</span><h3 className="mt-2 font-display text-xl font-bold">{t(en, ms)}</h3><p className="mt-1 flex-1 text-sm text-ink/70">{t(d, ms === "x" ? d : msFor(ty))}</p><span className="mt-3 font-display font-bold text-violet">{t("Start an enquiry →", "Mulakan pertanyaan →")}</span></Link></Reveal></li>
          ))}
        </ul>
        <div className="mt-8 text-center"><Link href="/join" className="btn btn-primary">{t("Join the Educational Movement", "Sertai Gerakan Pendidikan")}</Link></div>
      </div>
    </section>
  );
}
const msFor = (ty: string) => ({ institution: "Penggunaan sumber dan kerjasama institusi.", kindergarten: "Koleksi pembelajaran awal untuk pusat anda.", tuition: "Pembelian pukal dan bahan sedia untuk kelas.", pilot: "Program perintis dan kerjasama kandungan." } as Record<string, string>)[ty];

export function NewsletterSection() {
  const t = useT();
  return (
    <section className="on-dark section-pad relative overflow-hidden text-white" style={{ background: "linear-gradient(135deg,#6c3df0,#ff4fa3)" }}>
      <div className="container-x grid items-center gap-8 lg:grid-cols-2">
        <div><h2 className="text-balance text-3xl font-bold sm:text-5xl">{t("Learn Smarter. Think Deeper. Build the Future.", "Belajar Lebih Bijak. Fikir Lebih Mendalam. Bina Masa Depan.")}</h2><p className="mt-3 text-lg text-white/90">{t("Receive learning ideas for home and classroom, and news about new BIJAK publications.", "Terima idea pembelajaran untuk rumah dan bilik darjah, serta berita penerbitan BIJAK baharu.")}</p></div>
        <Newsletter />
      </div>
    </section>
  );
}
