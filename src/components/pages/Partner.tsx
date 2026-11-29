"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CloudOff, CheckCircle2 } from "lucide-react";
import { BookCover } from "@/components/art/Cover";
import { Reveal, SectionHead } from "@/components/common/ui";
import { PRODUCTS, productTitle } from "@/data/catalogue";
import { ENQUIRY_LABELS, ENQUIRY_TYPES, type EnquiryType } from "@/lib/enquiry";
import { pick } from "@/data/meta";
import { useB, useLang, useT } from "@/lib/i18n";
import { useShop } from "@/store/shop";
import { openReader } from "@/store/ui";
import { PageHero } from "./PageHero";

interface EV { type: EnquiryType; name: string; email: string; phone: string; organisation: string; role: string; quantity: string; message: string }
type Result = { kind: "recorded"; ref: string } | { kind: "local"; id: string } | null;

function Field({ id, label, err, children, className = "" }: { id: string; label: string; err?: string; children: React.ReactNode; className?: string }) {
  return <div className={className}><label htmlFor={id} className="label">{label}</label>{children}{err && <p id={`${id}-err`} role="alert" className="err">{err}</p>}</div>;
}

export function EnquiryForm({ defaultType = "teacher", general = false }: { defaultType?: EnquiryType; general?: boolean }) {
  const t = useT();
  const lang = useLang();
  const local = useShop((s) => s.localEnquiries);
  const [res, setRes] = useState<Result>(null);
  const [busy, setBusy] = useState(false);
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const schema = z.object({
    type: z.enum(ENQUIRY_TYPES),
    name: z.string().trim().min(2, t("Please enter your name.", "Sila masukkan nama anda.")),
    email: z.string().trim().email(t("Enter a valid email address.", "Masukkan alamat e-mel yang sah.")),
    phone: z.string().trim().refine((v) => !v || /^\+?[0-9\s-]{8,16}$/.test(v), t("Enter a valid phone number.", "Masukkan nombor telefon yang sah.")),
    organisation: z.string().trim().max(160),
    role: z.string().trim().max(120),
    quantity: z.string().refine((v) => !v || /^\d{1,6}$/.test(v), t("Enter a whole number.", "Masukkan nombor bulat.")),
    message: z.string().trim().min(10, t("Please tell us a little more (at least 10 characters).", "Sila ceritakan sedikit lagi (sekurang-kurangnya 10 aksara).")).max(3000),
  });
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<EV>({ resolver: zodResolver(schema) as never, defaultValues: { type: defaultType, name: "", email: "", phone: "", organisation: "", role: "", quantity: "", message: "" } });
  const type = watch("type");
  const inv = (k: keyof EV) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  const post = async (payload: Record<string, unknown>) => {
    const r = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const j = await r.json().catch(() => ({}));
    if (r.status === 400) throw Object.assign(new Error("validation"), { fatal: true });
    if (!r.ok || !j.ok) throw new Error("server");
    return j as { ref: string };
  };
  const toPayload = (v: EV) => ({ ...v, quantity: v.quantity ? Number(v.quantity) : undefined });

  const submit = async (v: EV) => {
    setBusy(true); setNote(null);
    const payload = toPayload(v);
    try {
      const j = await post(payload);
      setRes({ kind: "recorded", ref: j.ref });
      reset();
    } catch (e) {
      if ((e as { fatal?: boolean }).fatal) { setNote(t("Some details were not accepted. Please review the form.", "Sesetengah butiran tidak diterima. Sila semak borang.")); }
      else {
        const id = `LOCAL-${Date.now().toString(36).toUpperCase()}`;
        useShop.getState().saveEnquiryLocally({ id, savedAt: new Date().toISOString(), payload });
        setRes({ kind: "local", id });
      }
    } finally { setBusy(false); }
  };

  const resend = async () => {
    setSending(true); setNote(null);
    let sent = 0;
    for (const e of useShop.getState().localEnquiries) {
      try { await post(e.payload); useShop.getState().removeLocalEnquiry(e.id); sent++; } catch { /* keep locally */ }
    }
    setSending(false);
    setNote(sent > 0 ? t(`${sent} saved enquiry/enquiries sent to BIJAK and recorded.`, `${sent} pertanyaan tersimpan dihantar kepada BIJAK dan direkodkan.`) : t("Still could not reach our server. Your enquiries remain saved on this device only.", "Masih tidak dapat menghubungi pelayan kami. Pertanyaan anda kekal disimpan pada peranti ini sahaja."));
    if (sent > 0) setRes(null);
  };

  return (
    <div>
      {res?.kind === "recorded" && (
        <div role="status" className="mb-5 rounded-3xl border-2 border-emerald-400 bg-emerald-50 p-5 text-emerald-950">
          <p className="flex items-center gap-2 font-display text-xl font-bold"><CheckCircle2 aria-hidden /> {t("Enquiry received and recorded on our server", "Pertanyaan diterima dan direkodkan pada pelayan kami")}</p>
          <p className="mt-1 font-semibold">{t("Reference", "Rujukan")}: <strong>{res.ref}</strong>. {t("Please keep this reference. An automatic confirmation email has not been sent because email notifications are not switched on yet.", "Sila simpan rujukan ini. E-mel pengesahan automatik tidak dihantar kerana pemberitahuan e-mel belum diaktifkan.")}</p>
        </div>
      )}
      {res?.kind === "local" && (
        <div role="alert" className="mb-5 rounded-3xl border-2 border-amber-400 bg-amber-50 p-5 text-amber-950">
          <p className="flex items-center gap-2 font-display text-xl font-bold"><CloudOff aria-hidden /> {t("Saved on this device only. Not yet sent.", "Disimpan pada peranti ini sahaja. Belum dihantar.")}</p>
          <p className="mt-1 font-semibold">{t("We could not reach our server, so BIJAK has NOT received this enquiry. It is stored in this browser and can be sent when your connection is back.", "Kami tidak dapat menghubungi pelayan kami, jadi BIJAK BELUM menerima pertanyaan ini. Ia disimpan dalam pelayar ini dan boleh dihantar apabila sambungan pulih.")}</p>
        </div>
      )}
      {local.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-amber-100 p-4 font-bold text-amber-950">
          <span>{local.length} {t("enquiry/enquiries saved on this device and not yet sent", "pertanyaan disimpan pada peranti ini dan belum dihantar")}</span>
          <button type="button" className="btn btn-sm btn-sun" onClick={resend} disabled={sending}>{sending ? "…" : t("Send now", "Hantar sekarang")}</button>
        </div>
      )}
      {note && <p role="status" className="mb-4 rounded-2xl bg-violet/10 px-4 py-3 font-bold text-grape">{note}</p>}
      <form onSubmit={handleSubmit(submit)} noValidate className="grid gap-4 sm:grid-cols-2">
        {!general ? (
          <Field id="type" label={t("I would like to…", "Saya ingin…")} className="sm:col-span-2"><select id="type" className="field" {...register("type")}>{ENQUIRY_TYPES.filter((x) => x !== "general").map((x) => <option key={x} value={x}>{pick(ENQUIRY_LABELS[x], lang)}</option>)}</select></Field>
        ) : <input type="hidden" {...register("type")} value="general" />}
        <Field id="e-name" label={t("Full name", "Nama penuh")} err={errors.name?.message}><input id="e-name" autoComplete="name" className="field" {...inv("name")} {...register("name")} /></Field>
        <Field id="e-email" label={t("Email address", "Alamat e-mel")} err={errors.email?.message}><input id="e-email" type="email" autoComplete="email" className="field" {...inv("email")} {...register("email")} /></Field>
        <Field id="e-phone" label={t("Phone (optional)", "Telefon (pilihan)")} err={errors.phone?.message}><input id="e-phone" type="tel" autoComplete="tel" className="field" {...inv("phone")} {...register("phone")} /></Field>
        {!general && <Field id="e-org" label={t("School / centre / organisation", "Sekolah / pusat / organisasi")}><input id="e-org" autoComplete="organization" className="field" {...register("organisation")} /></Field>}
        {!general && <Field id="e-role" label={t("Your role", "Peranan anda")}><input id="e-role" className="field" {...register("role")} /></Field>}
        {!general && (type === "bulk" || type === "adoption" || type === "tuition" || type === "kindergarten") && <Field id="e-qty" label={t("Approximate quantity / learners", "Anggaran kuantiti / pelajar")} err={errors.quantity?.message}><input id="e-qty" inputMode="numeric" className="field" {...inv("quantity")} {...register("quantity")} /></Field>}
        <Field id="e-msg" label={t("Your message", "Mesej anda")} err={errors.message?.message} className="sm:col-span-2"><textarea id="e-msg" rows={5} className="field" {...inv("message")} {...register("message")} /></Field>
        <div className="sm:col-span-2">
          <button type="submit" disabled={busy} className="btn btn-primary">{busy ? t("Sending…", "Menghantar…") : t("Send enquiry", "Hantar pertanyaan")}</button>
          <p className="mt-2 text-xs font-semibold text-ink/60">{t("We use your details only to respond to this enquiry. See our Privacy Policy.", "Kami menggunakan butiran anda hanya untuk membalas pertanyaan ini. Lihat Dasar Privasi kami.")} <Link href="/policies/privacy" className="underline">{t("Privacy Policy", "Dasar Privasi")}</Link></p>
        </div>
      </form>
    </div>
  );
}

function PartnerInner() {
  const t = useT();
  const b = useB();
  const lang = useLang();
  const sp = useSearchParams();
  const q = sp.get("type") as EnquiryType | null;
  const type: EnquiryType = q && ENQUIRY_TYPES.includes(q) ? q : "teacher";
  const who: [string, [string, string], [string, string]][] = [["🏫", ["Schools", "Sekolah"], ["Resource adoption and classroom trials.", "Penggunaan sumber dan percubaan di bilik darjah."]], ["🧸", ["Kindergarten operators", "Pengendali tadika"], ["Play-based maths and science for ages 4–6.", "Matematik dan sains berasaskan permainan untuk umur 4–6."]], ["📚", ["Tuition centres", "Pusat tuisyen"], ["Bulk purchase and consistent level-by-level materials.", "Pembelian pukal dan bahan konsisten peringkat demi peringkat."]], ["👩‍🏫", ["Teachers & tutors", "Guru & tutor"], ["Previews, guides and classroom ideas.", "Pratonton, panduan dan idea bilik darjah."]], ["🎓", ["Educational institutions", "Institusi pendidikan"], ["Institutional collaboration and pilot programmes.", "Kerjasama institusi dan program perintis."]], ["✍️", ["Content collaborators", "Kolaborator kandungan"], ["Authors, illustrators and researchers.", "Penulis, ilustrator dan penyelidik."]], ["🤝", ["Strategic business partners", "Rakan perniagaan strategik"], ["Distribution and affiliate collaboration, by agreement.", "Pengedaran dan kerjasama afiliasi, melalui perjanjian."]], ["💬", ["Educator feedback", "Maklum balas pendidik"], ["Tell us how to make BIJAK better for learners.", "Beritahu kami cara menambah baik BIJAK untuk pelajar."]]];
  const picks = ["math-standard-3", "sains-standard-5", "math-form-2", "sains-ages-5-6"].map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <>
      <PageHero grad="linear-gradient(120deg,#c7d2fe,#fbcfe8 55%,#fde68a)" crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Partnerships", "Perkongsian") }]} eyebrow={t("Educational Partnership Portal", "Portal Perkongsian Pendidikan")} title={t("Become a BIJAK Education Partner", "Jadi Rakan Pendidikan BIJAK")} sub={t("One Child. One Classroom. One Generation at a Time. Meaningful transformation needs parents, educators, researchers, developers and institutions working together. We do not list any institution as a partner unless it is verified.", "Seorang Kanak-kanak. Sebuah Bilik Darjah. Satu Generasi pada Satu Masa. Transformasi bermakna memerlukan ibu bapa, pendidik, penyelidik, pembangun dan institusi bekerjasama. Kami tidak menyenaraikan mana-mana institusi sebagai rakan melainkan disahkan.")} mascot="guardians" />
      <section className="section-pad container-x"><SectionHead eyebrow={t("Who we work with", "Dengan siapa kami bekerja")} title={t("Open to every part of the learning community", "Terbuka kepada setiap bahagian komuniti pembelajaran")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{who.map(([e, h, d], i) => <li key={i}><Reveal delay={(i % 4) * 0.05} className="h-full"><div className="h-full rounded-3xl bg-white p-5 shadow-sm"><span className="text-4xl" aria-hidden>{e}</span><h3 className="mt-1 font-display text-xl font-bold">{b(h)}</h3><p className="text-ink/75">{b(d)}</p></div></Reveal></li>)}</ul></section>
      <section className="section-pad bg-white"><div className="container-x grid gap-8 lg:grid-cols-2"><div><SectionHead center={false} eyebrow={t("Educational philosophy & benefits", "Falsafah & manfaat pendidikan")} title={t("Understanding first, fluency always", "Kefahaman dahulu, kefasihan sentiasa")} /><ul className="space-y-2 text-lg"><li>✦ {t("Concept-first, visual-first publications for kindergarten to Form 5.", "Penerbitan konsep dahulu, visual dahulu untuk tadika hingga Tingkatan 5.")}</li><li>✦ {t("Objectives and topics listed for every title, with sample-page previews.", "Objektif dan topik disenaraikan untuk setiap tajuk, dengan pratonton halaman contoh.")}</li><li>✦ {t("Interactive activities for maths and science, free to try.", "Aktiviti interaktif untuk matematik dan sains, percuma untuk dicuba.")}</li><li>✦ {t("A complementary approach that respects your curriculum and your expertise.", "Pendekatan yang melengkapi, menghormati kurikulum dan kepakaran anda.")}</li></ul><div className="mt-5 flex flex-wrap gap-3"><Link href="/collections" className="btn btn-ghost btn-sm">{t("Product collection overview", "Gambaran koleksi produk")}</Link><Link href="/learn" className="btn btn-ghost btn-sm">{t("Try activities", "Cuba aktiviti")}</Link></div></div>
        <div><p className="mb-3 font-display text-xl font-bold">{t("Preview publications", "Pratonton penerbitan")}</p><ul className="grid grid-cols-4 gap-3">{picks.map((p) => <li key={p.id}><button type="button" onClick={() => openReader(p.slug)} className="block w-full text-left" aria-label={`${t("Preview", "Pratonton")} ${productTitle(p, lang)}`}><div className="aspect-[3/4] overflow-hidden rounded-md shadow-lg ring-1 ring-ink/10 transition hover:-translate-y-1"><BookCover product={p} lang={lang} /></div><p className="mt-1 text-xs font-bold">{productTitle(p, lang)}</p></button></li>)}</ul></div></div></section>
      <section id="enquiry" className="section-pad container-x scroll-mt-28"><div className="mx-auto max-w-3xl rounded-[32px] bg-white p-6 shadow-xl sm:p-10"><h2 className="text-3xl font-bold">{t("Partnership & bulk enquiry", "Pertanyaan perkongsian & pukal")}</h2><p className="mb-6 mt-1 text-ink/70">{t("Teacher enquiries, tuition centre and kindergarten collaboration, institutional partnerships, bulk purchase, resource adoption, pilot programmes and feedback.", "Pertanyaan guru, kerjasama pusat tuisyen dan tadika, perkongsian institusi, pembelian pukal, penggunaan sumber, program perintis dan maklum balas.")}</p><EnquiryForm key={type} defaultType={type} /></div></section>
    </>
  );
}
export function PartnershipsPage() { return <Suspense fallback={null}><PartnerInner /></Suspense>; }

export function ContactPage() {
  const t = useT();
  return (
    <>
      <PageHero crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Contact", "Hubungi Kami") }]} eyebrow={t("Contact", "Hubungi kami")} title={t("We'd love to hear from you", "Kami ingin mendengar daripada anda")} sub={t("Questions about a book, an order, digital access or a correction? Send us a message below.", "Soalan tentang buku, pesanan, akses digital atau pembetulan? Hantar mesej kepada kami di bawah.")} mascot="kiki" />
      <div className="container-x py-10"><div className="mx-auto max-w-3xl rounded-[32px] bg-white p-6 shadow-xl sm:p-10"><EnquiryForm general defaultType="general" />
        <p className="mt-6 text-sm font-semibold text-ink/60">{t("Looking for bulk purchases or partnerships? Visit the", "Mencari pembelian pukal atau perkongsian? Lawati")} <Link href="/partnerships#enquiry" className="font-bold text-violet underline">{t("Partnership Portal", "Portal Perkongsian")}</Link>.</p></div></div>
    </>
  );
}

const JOURNEYS: { k: string; icon: string; label: [string, string]; desc: [string, string]; links: { href: string; l: [string, string] }[]; cta: { href: string; l: [string, string] } }[] = [
  { k: "parent", icon: "👨‍👩‍👧", label: ["I Am a Parent", "Saya Ibu Bapa"], desc: ["Practical ways to nurture a curious, confident learner, plus books chosen by age.", "Cara praktikal memupuk pelajar yang ingin tahu dan yakin, serta buku dipilih mengikut umur."], links: [{ href: "/parents#activities", l: ["Home-learning activities", "Aktiviti pembelajaran di rumah"] }, { href: "/parents/guide", l: ["The BIJAK Parenting Guide", "Panduan Ibu Bapa BIJAK"] }, { href: "/learn", l: ["Try interactive activities", "Cuba aktiviti interaktif"] }], cta: { href: "/parents#recommended", l: ["Discover Learning Resources for Your Child", "Temui Sumber Pembelajaran untuk Anak Anda"] } },
  { k: "teacher", icon: "👩‍🏫", label: ["I Am a Teacher", "Saya Guru"], desc: ["Visual models, discussion prompts and inquiry activities to complement your lessons.", "Model visual, gesaan perbincangan dan aktiviti inkuiri untuk melengkapi pelajaran anda."], links: [{ href: "/educators#prompts", l: ["Classroom discussion prompts", "Gesaan perbincangan kelas"] }, { href: "/educators#resources", l: ["Educator resources", "Sumber pendidik"] }, { href: "/learn", l: ["Interactive activities", "Aktiviti interaktif"] }], cta: { href: "/partnerships?type=teacher#enquiry", l: ["Bring BIJAK into Your Classroom", "Bawa BIJAK ke Bilik Darjah Anda"] } },
  { k: "tutor", icon: "🧑‍💻", label: ["I Am a Private Tutor", "Saya Tutor Persendirian"], desc: ["Concept-first explanations and progressive practice for one-to-one learners.", "Penerangan konsep dahulu dan latihan progresif untuk pelajar satu lawan satu."], links: [{ href: "/shop?edition=mas", l: ["Mastery Edition books", "Buku Edisi Penguasaan"] }, { href: "/shop?edition=exam", l: ["Exam Ready Edition books", "Buku Edisi Sedia Peperiksaan"] }, { href: "/educators#tutors", l: ["Resources for tutors", "Sumber untuk tutor"] }], cta: { href: "/partnerships?type=teacher#enquiry", l: ["Ask about tutor resources", "Tanya tentang sumber tutor"] } },
  { k: "centre", icon: "🏢", label: ["I Manage a Tuition Centre", "Saya Mengurus Pusat Tuisyen"], desc: ["Consistent materials across levels and bundle options for your learners.", "Bahan konsisten merentas peringkat dan pilihan bundel untuk pelajar anda."], links: [{ href: "/bundles", l: ["Bundles and collections", "Bundel dan koleksi"] }, { href: "/collections", l: ["All editions", "Semua edisi"] }, { href: "/partnerships#enquiry", l: ["Partnership portal", "Portal perkongsian"] }], cta: { href: "/partnerships?type=tuition#enquiry", l: ["Enquire about tuition centre collaboration", "Tanya tentang kerjasama pusat tuisyen"] } },
  { k: "institution", icon: "🎓", label: ["I Represent an Educational Institution", "Saya Mewakili Institusi Pendidikan"], desc: ["Resource adoption, pilot programmes and institutional collaboration.", "Penggunaan sumber, program perintis dan kerjasama institusi."], links: [{ href: "/method", l: ["Our learning method", "Kaedah pembelajaran kami"] }, { href: "/collections", l: ["Product collection overview", "Gambaran koleksi produk"] }, { href: "/shop", l: ["Preview any publication", "Pratonton mana-mana penerbitan"] }], cta: { href: "/partnerships?type=institution#enquiry", l: ["Start an institutional enquiry", "Mulakan pertanyaan institusi"] } },
  { k: "partner", icon: "🤝", label: ["I Want to Become a BIJAK Partner", "Saya Mahu Jadi Rakan BIJAK"], desc: ["Content, strategic and community collaboration. Every partnership starts with a conversation.", "Kolaborasi kandungan, strategik dan komuniti. Setiap perkongsian bermula dengan perbualan."], links: [{ href: "/about", l: ["About BIJAK Production", "Tentang BIJAK Production"] }, { href: "/method#vision", l: ["Our vision and mission", "Visi dan misi kami"] }, { href: "/partnerships", l: ["Partnership portal", "Portal perkongsian"] }], cta: { href: "/partnerships?type=strategic#enquiry", l: ["Become a BIJAK Partner", "Jadi Rakan BIJAK"] } },
];

export function JoinPage() {
  const t = useT();
  const b = useB();
  const [k, setK] = useState<string | null>(null);
  const j = JOURNEYS.find((x) => x.k === k);
  return (
    <>
      <PageHero crumbs={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Join the Movement", "Sertai Gerakan") }]} eyebrow={t("Join the educational movement", "Sertai gerakan pendidikan")} title={t("One Child. One Classroom. One Generation at a Time.", "Seorang Kanak-kanak. Sebuah Bilik Darjah. Satu Generasi pada Satu Masa.")} sub={t("Choose the journey that fits you. Each one leads to useful resources, suitable collections or a working enquiry.", "Pilih perjalanan yang sesuai dengan anda. Setiap satu membawa ke sumber berguna, koleksi sesuai atau pertanyaan yang berfungsi.")} mascot="aurora" />
      <div className="container-x py-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{JOURNEYS.map((x) => <li key={x.k}><button type="button" aria-pressed={k === x.k} onClick={() => { setK(x.k); setTimeout(() => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60); }} className={`flex h-full w-full items-center gap-4 rounded-3xl border-2 p-5 text-left transition hover:-translate-y-1 ${k === x.k ? "border-violet bg-violet text-white shadow-xl" : "border-ink/10 bg-white hover:border-violet/50"}`}><span className="text-5xl" aria-hidden>{x.icon}</span><span className="font-display text-xl font-bold leading-tight">{b(x.label)}</span></button></li>)}</ul>
        <div id="journey" aria-live="polite" className="mt-8">{j ? (
          <div className="rounded-[32px] bg-white p-6 shadow-xl sm:p-8"><h2 className="text-3xl font-bold">{j.icon} {b(j.label)}</h2><p className="mt-2 text-lg text-ink/75">{b(j.desc)}</p><ul className="mt-4 grid gap-3 sm:grid-cols-3">{j.links.map((l) => <li key={l.href}><Link href={l.href} className="flex min-h-[56px] items-center justify-between rounded-2xl bg-cream p-4 font-bold hover:bg-sun/40">{b(l.l)} <span className="text-violet">→</span></Link></li>)}</ul><Link href={j.cta.href} className="btn btn-primary mt-5">{b(j.cta.l)}</Link></div>
        ) : <p className="rounded-3xl border-2 border-dashed border-ink/20 p-8 text-center font-display text-xl font-bold text-ink/60">{t("Select a journey above to see tailored resources.", "Pilih satu perjalanan di atas untuk melihat sumber yang disesuaikan.")}</p>}</div>
      </div>
    </>
  );
}
