"use client";
import Link from "next/link";
import { BookCover } from "@/components/art/Cover";
import { MASCOT_NAMES, Mascot } from "@/components/art/Mascots";
import { Reveal, SectionHead } from "@/components/common/ui";
import { AwarenessSection } from "@/components/home/Awareness";
import { LearningCycle, Roadmap } from "@/components/home/Roadmap";
import { BundleCard } from "@/components/shop/BundleCard";
import { BUNDLES, PRODUCTS, productTitle } from "@/data/catalogue";
import { BANDS, EDITIONS, EDITION_KEYS, type MascotKey, pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { openQuick } from "@/store/ui";
import { ActivityHub } from "@/components/activities/ActivityHub";
import { PageHero } from "./PageHero";
import { POLICY_SLUGS } from "@/lib/policies";

export function MethodPage() {
  const t = useT();
  const principles: [string, string, string, string, string][] = [
    ["🧩", "Concept Before Procedure", "Konsep Sebelum Prosedur", "Understand what a mathematical or scientific idea represents.", "Fahami apa yang diwakili oleh sesuatu idea matematik atau sains."],
    ["🖼️", "Visual Before Abstract", "Visual Sebelum Abstrak", "Use meaningful visual representations as bridges toward abstract reasoning.", "Gunakan perwakilan visual bermakna sebagai jambatan ke penaakulan abstrak."],
    ["🎯", "Practice With Purpose", "Latihan Dengan Tujuan", "Develop calculation fluency and understanding through structured practice.", "Bina kefasihan pengiraan dan kefahaman melalui latihan berstruktur."],
    ["🌏", "Learning Through Real Life", "Belajar Melalui Kehidupan Sebenar", "Connect knowledge to familiar and meaningful situations.", "Hubungkan ilmu dengan situasi yang dikenali dan bermakna."],
    ["🤖", "Technology as a Thinking Partner", "Teknologi Sebagai Rakan Berfikir", "Use appropriate technology to support exploration, analysis and creativity.", "Gunakan teknologi yang sesuai untuk menyokong penerokaan, analisis dan kreativiti."],
    ["🌱", "Progressive Intellectual Growth", "Pertumbuhan Intelek Progresif", "Design learning experiences that evolve alongside the learner's developmental stage.", "Reka pengalaman pembelajaran yang berkembang seiring peringkat perkembangan pelajar."],
  ];
  const skills: [string, string][] = [["Ask meaningful questions", "Bertanya soalan bermakna"], ["Visualize abstract concepts", "Memvisualkan konsep abstrak"], ["Explain their reasoning", "Menerangkan penaakulan mereka"], ["Develop calculation fluency", "Membina kefasihan pengiraan"], ["Apply knowledge to everyday life", "Mengaplikasi ilmu dalam kehidupan harian"], ["Use technology responsibly", "Menggunakan teknologi secara bertanggungjawab"]];
  return (
    <>
      <PageHero crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Our Learning Method", "Kaedah Pembelajaran Kami") }]} eyebrow={t("Our learning method", "Kaedah pembelajaran kami")} title={t("Raising Thinkers, Not Just Test Takers", "Membesarkan Pemikir, Bukan Sekadar Pengambil Ujian")} sub={t("We are not simply preparing children for examinations. We are preparing them for a world that is constantly changing.", "Kami bukan sekadar menyediakan kanak-kanak untuk peperiksaan. Kami menyediakan mereka untuk dunia yang sentiasa berubah.")} mascot="atom" />
      <section id="vision" className="section-pad container-x scroll-mt-28">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal><div className="h-full rounded-[32px] bg-gradient-to-br from-violet to-[#9b5cf6] p-8 text-white shadow-xl"><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-sun">{t("Our vision", "Visi kami")}</p><h2 className="mt-1 text-3xl font-bold">{t("Raising Thinkers, Not Just Test Takers", "Membesarkan Pemikir, Bukan Sekadar Pengambil Ujian")}</h2><p className="mt-3 leading-relaxed text-white/90">{t("To cultivate a mathematically fluent and scientifically curious society where numbers, logic, data and scientific principles are not intimidating school subjects, but natural and intuitive tools for everyday decision-making, creative innovation and solving complex global challenges.", "Memupuk masyarakat yang fasih matematik dan ingin tahu tentang sains, di mana nombor, logik, data dan prinsip saintifik bukan mata pelajaran yang menakutkan, tetapi alat semula jadi dan intuitif untuk membuat keputusan harian, inovasi kreatif dan menyelesaikan cabaran global yang kompleks.")}</p><p className="mt-3 leading-relaxed text-white/90">{t("Every learner should have opportunities to develop numerical intuition, logical reasoning, scientific curiosity and the confidence to approach unfamiliar problems.", "Setiap pelajar patut berpeluang membina intuisi nombor, penaakulan logik, rasa ingin tahu saintifik dan keyakinan untuk menghadapi masalah yang asing.")}</p><Link href="/shop" className="btn btn-sun mt-5">{t("Invest in the Way Your Child Thinks", "Labur dalam Cara Anak Anda Berfikir")}</Link></div></Reveal>
          <Reveal delay={0.1}><div id="mission" className="h-full scroll-mt-28 rounded-[32px] bg-gradient-to-br from-aqua to-[#2f9bff] p-8 text-ink shadow-xl"><p className="text-sm font-extrabold uppercase tracking-[0.18em]">{t("Our mission", "Misi kami")}</p><h2 className="mt-1 text-3xl font-bold">{t("From Memorizing Answers to Understanding the World", "Dari Menghafal Jawapan kepada Memahami Dunia")}</h2><p className="mt-3 leading-relaxed">{t("To transform mathematics and science education from passive formula memorisation into active, hands-on inquiry through real-world modelling, technology, visual reasoning and meaningful educational experiences.", "Mengubah pendidikan matematik dan sains daripada hafalan formula pasif kepada inkuiri aktif dan praktikal melalui pemodelan dunia sebenar, teknologi, penaakulan visual dan pengalaman pendidikan bermakna.")}</p><ul className="mt-3 grid grid-cols-2 gap-2">{skills.map((s, i) => <li key={i} className="rounded-2xl bg-white/70 px-3 py-2 text-sm font-bold">✦ {t(...s)}</li>)}</ul><p className="mt-4 font-display text-lg font-bold">{t("Learn the concept. Understand the connection. Apply it to life.", "Pelajari konsep. Fahami hubungan. Aplikasikan dalam hidup.")}</p><Link href="#cycle" className="btn btn-primary mt-3">{t("Experience the BIJAK Learning Method", "Alami Kaedah Pembelajaran BIJAK")}</Link></div></Reveal>
        </div>
      </section>
      <section id="cycle" className="on-dark section-pad scroll-mt-20 bg-gradient-to-br from-[#150b52] to-[#3b1aa8] text-white"><div className="container-x"><SectionHead dark eyebrow={t("Six-Step Learning Cycle", "Kitaran Pembelajaran Enam Langkah")} title={t("Explore. Visualize. Understand. Practice. Apply. Create.", "Teroka. Visualkan. Fahami. Latih. Aplikasi. Cipta.")} /><LearningCycle dark /></div></section>
      <section className="section-pad container-x">
        <SectionHead eyebrow={t("Six educational design principles", "Enam prinsip reka bentuk pendidikan")} title={t("How every BIJAK book is designed", "Bagaimana setiap buku BIJAK direka")} />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{principles.map(([e, en, ms, d1, d2], i) => (
          <li key={en}><Reveal delay={(i % 3) * 0.07} className="h-full"><div className="h-full rounded-[28px] border-2 border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sun to-bubble text-3xl" aria-hidden>{e}</span><h3 className="mt-3 text-xl font-bold"><span className="text-violet">{i + 1}.</span> {t(en, ms)}</h3><p className="mt-1 text-ink/75">{t(d1, d2)}</p></div></Reveal></li>))}</ul>
      </section>
      <AwarenessSection />
      <section className="section-pad container-x"><SectionHead eyebrow={t("Generational blueprint", "Pelan induk generasi")} title={t("Four phases of intellectual development", "Empat fasa perkembangan intelek")} /><Roadmap /></section>
      <section className="section-pad bg-white"><div className="container-x max-w-3xl text-center"><Reveal><h2 className="text-3xl font-bold sm:text-5xl">{t("Our manifesto", "Manifesto kami")}</h2><p className="mt-5 text-xl leading-relaxed text-ink/80">{t("The future belongs not only to those who possess knowledge, but also to those who can understand it, question it, adapt it and apply it. Let us raise a generation that is not afraid of numbers, not intimidated by complexity and not limited by unfamiliar challenges.", "Masa depan bukan sahaja milik mereka yang memiliki ilmu, tetapi juga mereka yang boleh memahaminya, mempersoalkannya, menyesuaikannya dan mengaplikasikannya. Marilah kita membesarkan generasi yang tidak takut nombor, tidak gentar dengan kerumitan dan tidak terbatas oleh cabaran asing.")}</p><p className="mt-4 font-display text-2xl font-bold text-grape">{t("We are not simply publishing books. We are building learning experiences for the thinkers, creators, innovators and problem solvers of tomorrow.", "Kami bukan sekadar menerbitkan buku. Kami membina pengalaman pembelajaran untuk pemikir, pencipta, inovator dan penyelesai masalah masa depan.")}</p><Link href="/shop" className="btn btn-primary mt-6">{t("Discover a Better Way to Learn", "Ketahui Cara Belajar Yang Lebih Baik")}</Link></Reveal></div></section>
    </>
  );
}

export function AboutPage() {
  const t = useT();
  const lang = useLang();
  const mascots = Object.keys(MASCOT_NAMES) as MascotKey[];
  return (
    <>
      <PageHero crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("About Us", "Tentang Kami") }]} eyebrow={t("About BIJAK Production", "Tentang BIJAK Production")} title={t("An educational movement, expressed through books", "Gerakan pendidikan, dinyatakan melalui buku")} sub={t("BIJAK Production is the educational publishing and digital learning division of STRATA Agentic: Mathematics and Science publications, activity books, learning modules and interactive experiences for children from kindergarten to secondary school.", "BIJAK Production ialah bahagian penerbitan pendidikan dan pembelajaran digital STRATA Agentic: penerbitan Matematik dan Sains, buku aktiviti, modul pembelajaran dan pengalaman interaktif untuk kanak-kanak dari tadika hingga sekolah menengah.")} mascot="numi" />
      <section className="section-pad container-x grid gap-8 md:grid-cols-3">
        {[[t("What we believe", "Apa yang kami percaya"), t("Memorisation, calculation fluency and purposeful practice remain important foundations. But procedures should support understanding rather than replace it. Children should know why an answer is correct and when that knowledge is useful.", "Hafalan, kefasihan pengiraan dan latihan bertujuan kekal asas penting. Tetapi prosedur patut menyokong kefahaman dan bukan menggantikannya. Kanak-kanak patut tahu mengapa sesuatu jawapan betul dan bila ilmu itu berguna.")], [t("How we work with schools", "Bagaimana kami bekerja dengan sekolah"), t("BIJAK is a constructive, complementary approach. We respect teachers, schools and existing education systems, and design materials that can sit alongside them.", "BIJAK ialah pendekatan membina yang melengkapi. Kami menghormati guru, sekolah dan sistem pendidikan sedia ada, dan mereka bentuk bahan yang boleh digunakan bersama.")], [t("What we do not claim", "Apa yang tidak kami dakwa"), t("We do not claim Ministry of Education approval, guaranteed academic results or scientific validation of our learning cycle. We do not show invented reviews, sales figures or endorsements.", "Kami tidak mendakwa kelulusan Kementerian Pendidikan, keputusan akademik terjamin atau pengesahan saintifik kitaran pembelajaran kami. Kami tidak menunjukkan ulasan, angka jualan atau sokongan rekaan.")]].map(([h, p]) => (
          <Reveal key={h}><div className="h-full rounded-[28px] bg-white p-6 shadow-sm"><h2 className="text-2xl font-bold">{h}</h2><p className="mt-2 leading-relaxed text-ink/80">{p}</p></div></Reveal>))}
      </section>
      <section className="section-pad bg-white"><div className="container-x"><SectionHead eyebrow={t("Meet the characters", "Kenali watak-watak")} title={t("Original mascots for every stage", "Maskot asli untuk setiap peringkat")} sub={t("All BIJAK characters are original creations. Dr. Axel Orion is a fictional technology entrepreneur and does not represent or imply endorsement by any real person.", "Semua watak BIJAK ialah ciptaan asli. Dr. Axel Orion ialah usahawan teknologi fiksyen dan tidak mewakili atau membayangkan sokongan mana-mana individu sebenar.")} />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">{mascots.map((m) => <li key={m} className="rounded-3xl bg-cream p-3 text-center"><Mascot k={m} size={110} className="mx-auto" /><p className="mt-1 text-sm font-bold">{MASCOT_NAMES[m]}</p></li>)}</ul>
        <p className="sr-only">{lang}</p>
      </div></section>
      <section className="on-dark section-pad bg-night text-center text-white"><div className="container-x"><p className="font-display text-3xl font-bold sm:text-5xl">{t("Learn Smarter. Think Deeper. Build the Future.", "Belajar Lebih Bijak. Fikir Lebih Mendalam. Bina Masa Depan.")}</p><p className="mt-3 text-lg text-white/80">{t("A STRATA Agentic Initiative. Intelligence. Research. Innovation.", "Inisiatif STRATA Agentic. Kecerdasan. Penyelidikan. Inovasi.")}</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/shop" className="btn btn-sun">{t("Explore Collections", "Terokai Koleksi")}</Link><Link href="/contact" className="btn btn-line text-white">{t("Contact us", "Hubungi kami")}</Link></div></div></section>
    </>
  );
}

const POLICIES: Record<string, { title: [string, string]; body: [string, string][] }> = {
  delivery: { title: ["Delivery Information", "Maklumat Penghantaran"], body: [
    ["Printed books are delivered to addresses in Malaysia. Delivery charges are calculated and shown at checkout before you confirm: RM8.00 to Peninsular Malaysia and RM12.00 to Sabah, Sarawak and Labuan, free for printed-book orders above RM150.00.", "Buku bercetak dihantar ke alamat di Malaysia. Caj penghantaran dikira dan dipaparkan semasa pembayaran sebelum anda mengesahkan: RM8.00 ke Semenanjung Malaysia dan RM12.00 ke Sabah, Sarawak dan Labuan, percuma untuk pesanan buku bercetak melebihi RM150.00."],
    ["Digital and interactive editions are delivered electronically (see Digital Access). Orders made in the current simulated checkout are not shipped.", "Edisi digital dan interaktif dihantar secara elektronik (lihat Akses Digital). Pesanan yang dibuat dalam pembayaran simulasi semasa tidak dihantar."]] },
  "digital-access": { title: ["Digital Access", "Akses Digital"], body: [
    ["Digital and interactive editions are linked to the email address used at checkout. Access details are sent by email when an order is fulfilled.", "Edisi digital dan interaktif dipautkan kepada alamat e-mel yang digunakan semasa pembayaran. Butiran akses dihantar melalui e-mel apabila pesanan dipenuhi."],
    ["Entitlements are verified on our server, not in your browser. Interactive activities on this website do not collect personal information.", "Hak akses disahkan pada pelayan kami, bukan dalam pelayar anda. Aktiviti interaktif di laman web ini tidak mengumpul maklumat peribadi."]] },
  refunds: { title: ["Refund Policy", "Dasar Bayaran Balik"], body: [
    ["Refunds and returns are handled in accordance with applicable Malaysian consumer protection law. Please contact us through the Contact page with your order reference.", "Bayaran balik dan pemulangan dikendalikan mengikut undang-undang perlindungan pengguna Malaysia yang terpakai. Sila hubungi kami melalui halaman Hubungi Kami dengan rujukan pesanan anda."],
    ["Final refund terms for live orders will be confirmed before real payments are enabled.", "Terma bayaran balik akhir untuk pesanan sebenar akan disahkan sebelum pembayaran sebenar diaktifkan."]] },
  terms: { title: ["Terms & Conditions", "Terma & Syarat"], body: [
    ["Prices are in Malaysian Ringgit (MYR) and are checked again by our server when an order is placed. Promotional discounts are shown on each product and applied to the original retail price.", "Harga dalam Ringgit Malaysia (MYR) dan disemak semula oleh pelayan kami apabila pesanan dibuat. Diskaun promosi dipaparkan pada setiap produk dan dikenakan pada harga runcit asal."],
    ["Book previews show selected sample pages only. Educational content is provided for learning support and does not guarantee examination results. Content and artwork belong to BIJAK Production.", "Pratonton buku hanya menunjukkan halaman contoh terpilih. Kandungan pendidikan disediakan untuk sokongan pembelajaran dan tidak menjamin keputusan peperiksaan. Kandungan dan karya seni adalah milik BIJAK Production."]] },
  privacy: { title: ["Privacy Policy", "Dasar Privasi"], body: [
    ["We collect only what is needed to process an order or reply to an enquiry: name, email, phone and delivery details. We never ask children for personal information, and we never store payment card numbers or bank credentials.", "Kami hanya mengumpul apa yang diperlukan untuk memproses pesanan atau membalas pertanyaan: nama, e-mel, telefon dan butiran penghantaran. Kami tidak pernah meminta maklumat peribadi daripada kanak-kanak, dan tidak pernah menyimpan nombor kad pembayaran atau kelayakan bank."],
    ["Your cart, wishlist and language choice are stored on your device so they persist between visits. You can clear them at any time through your browser settings.", "Troli, senarai hajat dan pilihan bahasa anda disimpan pada peranti anda supaya kekal antara lawatan. Anda boleh memadamnya pada bila-bila masa melalui tetapan pelayar."]] },
  quality: { title: ["Product Quality", "Kualiti Produk"], body: [
    ["Each BIJAK title is written around the Explore, Visualize, Understand, Practice, Apply and Create cycle, with accuracy checks on mathematical and scientific content before publication.", "Setiap tajuk BIJAK ditulis berdasarkan kitaran Teroka, Visualkan, Fahami, Latih, Aplikasi dan Cipta, dengan semakan ketepatan kandungan matematik dan sains sebelum penerbitan."],
    ["If you find an error, please tell us through the Contact page so we can correct it.", "Jika anda menjumpai kesilapan, sila maklumkan kami melalui halaman Hubungi Kami supaya kami dapat membetulkannya."]] },
  support: { title: ["Customer Support", "Sokongan Pelanggan"], body: [
    ["Questions about an order, a book or access? Send us a message through the Contact page and include your order reference if you have one.", "Soalan tentang pesanan, buku atau akses? Hantar mesej melalui halaman Hubungi Kami dan sertakan rujukan pesanan jika ada."],
    ["Educators and institutions can use the Partnerships page for bulk purchase and adoption enquiries.", "Pendidik dan institusi boleh menggunakan halaman Perkongsian untuk pertanyaan pembelian pukal dan penggunaan."]] },
  methodology: { title: ["Educational Methodology", "Metodologi Pendidikan"], body: [
    ["The BIJAK Learning Cycle is our educational design philosophy. It guides how books and activities are written. We do not claim that this framework has been scientifically validated.", "Kitaran Pembelajaran BIJAK ialah falsafah reka bentuk pendidikan kami. Ia membimbing cara buku dan aktiviti ditulis. Kami tidak mendakwa kerangka ini telah disahkan secara saintifik."],
    ["Read more on the Our Learning Method page.", "Baca lanjut di halaman Kaedah Pembelajaran Kami."]] },
};

export function PolicyPage({ slug }: { slug: string }) {
  const t = useT();
  const P = POLICIES[slug];
  return (
    <>
      <PageHero crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t(...P.title) }]} title={t(...P.title)} />
      <div className="container-x py-10"><div className="prose-bj mx-auto max-w-3xl rounded-3xl bg-white p-6 text-lg shadow-sm sm:p-10">{P.body.map((b, i) => <p key={i}>{t(...b)}</p>)}
        <nav aria-label="Policies" className="mt-6 flex flex-wrap gap-2 border-t border-ink/10 pt-4">{POLICY_SLUGS.filter((s) => s !== slug).map((s) => <Link key={s} href={`/policies/${s}`} className="chip bg-violet/10 py-2 text-grape">{t(...POLICIES[s].title)}</Link>)}</nav></div></div>
    </>
  );
}

export function CollectionsPage() {
  const t = useT();
  const lang = useLang();
  return (
    <>
      <PageHero crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Collections", "Koleksi") }]} eyebrow={t("Collectible editions", "Edisi koleksi")} title={t("One BIJAK family. Eight editions.", "Satu keluarga BIJAK. Lapan edisi.")} sub={t("Each edition has a unique personality and purpose, with consistent BIJAK branding. Back to School is our flagship annual collection.", "Setiap edisi mempunyai personaliti dan tujuan unik, dengan jenama BIJAK yang konsisten. Kembali ke Sekolah ialah koleksi tahunan utama kami.")} mascot="guardians" />
      <div className="container-x space-y-8 py-10">
        {EDITION_KEYS.map((k) => {
          const e = EDITIONS[k]; const list = PRODUCTS.filter((p) => p.edition === k);
          return (
            <Reveal key={k}><section className="overflow-hidden rounded-[32px] shadow-lg" aria-labelledby={`ed-${k}`}>
              <div className="flex flex-wrap items-center justify-between gap-3 p-6" style={{ background: `linear-gradient(135deg,${e.c1},${e.c2})`, color: e.text }}>
                <div><h2 id={`ed-${k}`} className="text-3xl font-bold">{pick(e.name, lang)}</h2><p className="font-semibold opacity-90">{pick(e.desc, lang)}</p></div>
                <Link href={`/shop?edition=${k}`} className="btn bg-white text-ink">{t("Shop this edition", "Beli edisi ini")} ({list.length})</Link>
              </div>
              <ul className="no-scrollbar flex gap-4 overflow-x-auto bg-white p-5">{list.map((p) => (<li key={p.id} className="w-32 flex-none"><button type="button" onClick={() => openQuick(p.slug)} className="block w-full text-left" aria-label={productTitle(p, lang)}><div className="aspect-[3/4] overflow-hidden rounded-md shadow-lg ring-1 ring-ink/10 transition hover:-translate-y-1"><BookCover product={p} lang={lang} /></div><p className="mt-1 text-xs font-bold">{productTitle(p, lang)}</p></button></li>))}</ul>
            </section></Reveal>);
        })}
        <div className="text-center"><Link href="/bundles" className="btn btn-primary">{t("View bundles", "Lihat bundel")}</Link></div>
      </div>
    </>
  );
}

export function BundlesPage() {
  const t = useT();
  return (
    <>
      <PageHero crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Bundles", "Bundel") }]} eyebrow={t("Educational bundles", "Bundel pendidikan")} title={t("More books, more savings", "Lebih banyak buku, lebih jimat")} sub={t("Bundle prices are calculated from the books included and each bundle's discount. Open any bundle to see every book inside.", "Harga bundel dikira daripada buku yang disertakan dan diskaun setiap bundel. Buka mana-mana bundel untuk melihat setiap buku di dalamnya.")} mascot="robo" grad="linear-gradient(120deg,#fde68a,#fbcfe8 55%,#c4b5fd)" />
      <div className="container-x py-10"><ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{BUNDLES.map((b) => <li key={b.id}><BundleCard b={b} open /></li>)}</ul></div>
    </>
  );
}

export function LearnPage() {
  const t = useT();
  return (
    <>
      <PageHero dark crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Interactive Learning", "Pembelajaran Interaktif") }]} eyebrow={t("Interactive learning", "Pembelajaran interaktif")} title={t("Experience the BIJAK way of learning", "Alami cara belajar BIJAK")} sub={t("Seventeen working activities across mathematics and science, from counting to circuits. Predict, try, get feedback and replay. No personal information is collected.", "Tujuh belas aktiviti berfungsi merentas matematik dan sains, dari mengira hingga litar. Ramal, cuba, dapatkan maklum balas dan main semula. Tiada maklumat peribadi dikumpul.")} grad="linear-gradient(135deg,#150b52,#3b1aa8 55%,#0a7be0)" mascot="nova" />
      <div className="pt-8"><ActivityHub /></div>
    </>
  );
}
void BANDS;
