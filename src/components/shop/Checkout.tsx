"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Lock, ShieldCheck } from "lucide-react";
import { BookCover } from "@/components/art/Cover";
import { Mascot } from "@/components/art/Mascots";
import { Breadcrumbs } from "@/components/common/ui";
import { computeTotals } from "@/lib/cart";
import { MY_STATES, PROMO_CODES, SHIPPING, formatMYR } from "@/lib/pricing";
import { levelName, productTitle, editionName } from "@/data/catalogue";
import { pick } from "@/data/meta";
import { useLang, useT } from "@/lib/i18n";
import { useShop } from "@/store/shop";

type Method = "fpx" | "duitnow" | "card" | "tng";
interface FormValues {
  name: string; email: string; phone: string;
  d_line1: string; d_line2: string; d_city: string; d_postcode: string; d_state: string;
  sameBilling: boolean;
  b_line1: string; b_city: string; b_postcode: string; b_state: string;
  paymentMethod: Method; accept: boolean;
}

function F({ id, label, err, children, className = "" }: { id: string; label: string; err?: string; children: React.ReactNode; className?: string }) {
  return <div className={className}><label htmlFor={id} className="label">{label}</label>{children}{err && <p id={`${id}-err`} role="alert" className="err">{err}</p>}</div>;
}

export function Checkout() {
  const t = useT();
  const lang = useLang();
  const router = useRouter();
  const lines = useShop((s) => s.lines);
  const promo = useShop((s) => s.promo);
  const ref = useShop((s) => s.ref);
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [serverErr, setServerErr] = useState<string | null>(null);

  const probe = computeTotals(lines, { promo });
  const needsDelivery = probe.hasPhysical;

  const schema = useMemo(() => {
    const m = { required: t("This field is required.", "Medan ini diperlukan.") };
    return z.object({
      name: z.string().trim().min(2, t("Please enter your full name.", "Sila masukkan nama penuh anda.")),
      email: z.string().trim().email(t("Enter a valid email address.", "Masukkan alamat e-mel yang sah.")),
      phone: z.string().trim().regex(/^\+?[0-9\s-]{8,16}$/, t("Enter a valid phone number, e.g. 012-345 6789.", "Masukkan nombor telefon sah, cth. 012-345 6789.")),
      d_line1: needsDelivery ? z.string().trim().min(3, m.required) : z.string().optional(),
      d_line2: z.string().optional(),
      d_city: needsDelivery ? z.string().trim().min(2, m.required) : z.string().optional(),
      d_postcode: needsDelivery ? z.string().regex(/^\d{5}$/, t("Postcode must be 5 digits.", "Poskod mesti 5 digit.")) : z.string().optional(),
      d_state: needsDelivery ? z.string().min(1, m.required) : z.string().optional(),
      sameBilling: z.boolean(),
      b_line1: z.string().optional(), b_city: z.string().optional(), b_postcode: z.string().optional(), b_state: z.string().optional(),
      paymentMethod: z.enum(["fpx", "duitnow", "card", "tng"]),
      accept: z.boolean().refine((v) => v, t("Please accept the terms and privacy policy to continue.", "Sila terima terma dan dasar privasi untuk meneruskan.")),
    }).superRefine((v, ctx) => {
      if (!v.sameBilling && needsDelivery) {
        (["b_line1", "b_city", "b_state"] as const).forEach((k) => { if (!v[k]?.trim()) ctx.addIssue({ code: "custom", path: [k], message: m.required }); });
        if (!/^\d{5}$/.test(v.b_postcode ?? "")) ctx.addIssue({ code: "custom", path: ["b_postcode"], message: t("Postcode must be 5 digits.", "Poskod mesti 5 digit.") });
      }
    });
  }, [needsDelivery, t]);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema) as never,
    defaultValues: { sameBilling: true, paymentMethod: "fpx", accept: false, d_state: "", b_state: "" },
  });
  const state = watch("d_state");
  const same = watch("sameBilling");
  const method = watch("paymentMethod");
  const totals = computeTotals(lines, { promo, state });

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) { useShop.getState().setPromo(code); setPromoMsg({ ok: true, text: t(`Code ${code} applied: ${PROMO_CODES[code].pct}% off your subtotal.`, `Kod ${code} dikenakan: diskaun ${PROMO_CODES[code].pct}% daripada jumlah kecil.`) }); }
    else setPromoMsg({ ok: false, text: t("That code isn't valid.", "Kod itu tidak sah.") });
  };

  const submit = async (v: FormValues) => {
    setBusy(true); setServerErr(null);
    const delivery = needsDelivery ? { line1: v.d_line1, line2: v.d_line2 ?? "", city: v.d_city, postcode: v.d_postcode, state: v.d_state } : undefined;
    const billing = needsDelivery && !v.sameBilling ? { line1: v.b_line1, line2: "", city: v.b_city, postcode: v.b_postcode, state: v.b_state } : undefined;
    try {
      const r = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: v.name, email: v.email, phone: v.phone, delivery, billing, lines: lines.map((l) => ({ kind: l.kind, id: l.id, qty: l.qty })), promo, paymentMethod: v.paymentMethod, accept: v.accept, lang, referralCode: ref?.code ?? null, campaign: ref?.campaign ?? null }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) { setServerErr(j.error === "validation" ? t("Some details need attention. Please review the form.", "Sesetengah butiran perlu disemak. Sila semak borang.") : t("We couldn't place the order just now. Nothing was charged. Please try again.", "Kami tidak dapat membuat pesanan sekarang. Tiada caj dikenakan. Sila cuba lagi.")); return; }
      useShop.getState().clearCart();
      router.push(`/order/${j.ref}`);
    } catch {
      setServerErr(t("Connection problem. Nothing was charged. Please try again.", "Masalah sambungan. Tiada caj dikenakan. Sila cuba lagi."));
    } finally { setBusy(false); }
  };

  const crumbs = <Breadcrumbs items={[{ label: t("Home", "Utama"), href: "/" }, { label: t("Shop", "Kedai"), href: "/shop" }, { label: t("Checkout", "Pembayaran") }]} />;
  if (totals.lines.length === 0)
    return (
      <div className="container-x py-10">{crumbs}
        <div className="mx-auto mt-8 max-w-lg rounded-3xl bg-white p-10 text-center shadow-lg">
          <Mascot k="numi" size={150} className="float-a mx-auto" />
          <h1 className="mt-3 text-3xl font-bold">{t("Your cart is empty", "Troli anda kosong")}</h1>
          <p className="mt-2 text-ink/70">{t("Add a book to begin checkout.", "Tambah buku untuk memulakan pembayaran.")}</p>
          <Link href="/shop" className="btn btn-primary mt-5">{t("Explore Collections", "Terokai Koleksi")}</Link>
        </div>
      </div>
    );

  const inv = (k: keyof FormValues) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${String(k)}-err` : undefined });
  const methods: [Method, string, string, string][] = [
    ["fpx", "FPX Online Banking", "FPX Perbankan Dalam Talian", "🏦"], ["duitnow", "DuitNow QR", "DuitNow QR", "🔳"], ["card", "Credit / Debit Card", "Kad Kredit / Debit", "💳"], ["tng", "Touch 'n Go eWallet", "Touch 'n Go eWallet", "📱"],
  ];

  return (
    <div className="container-x py-8">
      {crumbs}
      <h1 className="mt-4 text-4xl font-bold">{t("Checkout", "Pembayaran")}</h1>
      <p className="mt-2 rounded-2xl bg-sun/30 px-4 py-3 font-semibold" role="note"><ShieldCheck className="mr-2 inline" size={18} aria-hidden />{t("Simulated checkout: this order walks through the full journey but no real payment is taken and nothing will be shipped.", "Pembayaran simulasi: pesanan ini melalui keseluruhan perjalanan tetapi tiada bayaran sebenar diambil dan tiada apa akan dihantar.")}</p>
      <form onSubmit={handleSubmit(submit)} noValidate className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <fieldset className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
            <legend className="px-2 font-display text-xl font-bold">1. {t("Customer information", "Maklumat pelanggan")}</legend>
            <div className="mt-2 grid gap-4 sm:grid-cols-2" data-pii>
              <F id="name" label={t("Full name", "Nama penuh")} err={errors.name?.message} className="sm:col-span-2"><input id="name" autoComplete="name" className="field" {...inv("name")} {...register("name")} /></F>
              <F id="email" label={t("Email address", "Alamat e-mel")} err={errors.email?.message}><input id="email" type="email" autoComplete="email" className="field" {...inv("email")} {...register("email")} /></F>
              <F id="phone" label={t("Phone number", "Nombor telefon")} err={errors.phone?.message}><input id="phone" type="tel" autoComplete="tel" className="field" {...inv("phone")} {...register("phone")} /></F>
            </div>
          </fieldset>

          {needsDelivery && (
            <fieldset className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
              <legend className="px-2 font-display text-xl font-bold">2. {t("Delivery details (printed books)", "Butiran penghantaran (buku bercetak)")}</legend>
              <div className="mt-2 grid gap-4 sm:grid-cols-2" data-pii>
                <F id="d_line1" label={t("Address line 1", "Alamat baris 1")} err={errors.d_line1?.message} className="sm:col-span-2"><input id="d_line1" autoComplete="address-line1" className="field" {...inv("d_line1")} {...register("d_line1")} /></F>
                <F id="d_line2" label={t("Address line 2 (optional)", "Alamat baris 2 (pilihan)")} className="sm:col-span-2"><input id="d_line2" autoComplete="address-line2" className="field" {...register("d_line2")} /></F>
                <F id="d_city" label={t("City", "Bandar")} err={errors.d_city?.message}><input id="d_city" autoComplete="address-level2" className="field" {...inv("d_city")} {...register("d_city")} /></F>
                <F id="d_postcode" label={t("Postcode", "Poskod")} err={errors.d_postcode?.message}><input id="d_postcode" inputMode="numeric" maxLength={5} autoComplete="postal-code" className="field" {...inv("d_postcode")} {...register("d_postcode")} /></F>
                <F id="d_state" label={t("State", "Negeri")} err={errors.d_state?.message}><select id="d_state" className="field" {...inv("d_state")} {...register("d_state")}><option value="">{t("Select state", "Pilih negeri")}</option>{MY_STATES.map((s) => <option key={s}>{s}</option>)}</select></F>
                <F id="d_country" label={t("Country", "Negara")}><input id="d_country" className="field" value="Malaysia" readOnly /></F>
              </div>
              <label className="mt-4 flex items-center gap-2 font-bold"><input type="checkbox" style={{ width: 18, height: 18 }} {...register("sameBilling")} /> {t("Billing address is the same as delivery", "Alamat pengebilan sama dengan penghantaran")}</label>
              {!same && (
                <div className="mt-3 grid gap-4 sm:grid-cols-2" data-pii>
                  <F id="b_line1" label={t("Billing address", "Alamat pengebilan")} err={errors.b_line1?.message} className="sm:col-span-2"><input id="b_line1" className="field" {...inv("b_line1")} {...register("b_line1")} /></F>
                  <F id="b_city" label={t("City", "Bandar")} err={errors.b_city?.message}><input id="b_city" className="field" {...inv("b_city")} {...register("b_city")} /></F>
                  <F id="b_postcode" label={t("Postcode", "Poskod")} err={errors.b_postcode?.message}><input id="b_postcode" inputMode="numeric" maxLength={5} className="field" {...inv("b_postcode")} {...register("b_postcode")} /></F>
                  <F id="b_state" label={t("State", "Negeri")} err={errors.b_state?.message}><select id="b_state" className="field" {...inv("b_state")} {...register("b_state")}><option value="">{t("Select state", "Pilih negeri")}</option>{MY_STATES.map((s) => <option key={s}>{s}</option>)}</select></F>
                </div>
              )}
            </fieldset>
          )}

          {totals.hasDigital && (
            <div className="rounded-3xl bg-sky-50 p-5 text-sm font-semibold" role="note">
              <p className="font-display text-lg font-bold">{t("Digital delivery", "Penghantaran digital")}</p>
              <p className="mt-1">{t("Digital and interactive editions are delivered by email to the address above once the order is fulfilled. In this simulated checkout no access link is sent.", "Edisi digital dan interaktif dihantar melalui e-mel ke alamat di atas setelah pesanan dipenuhi. Dalam pembayaran simulasi ini tiada pautan akses dihantar.")}</p>
            </div>
          )}

          <fieldset className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
            <legend className="px-2 font-display text-xl font-bold">{needsDelivery ? 3 : 2}. {t("Payment method", "Kaedah pembayaran")}</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {methods.map(([k, en, ms, icon]) => (
                <label key={k} className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 font-bold transition ${method === k ? "border-violet bg-violet/10" : "border-ink/10 hover:border-violet/40"}`}>
                  <input type="radio" value={k} className="sr-only" {...register("paymentMethod")} /><span className="text-2xl" aria-hidden>{icon}</span>{t(en, ms)}
                  <span aria-hidden className={`ml-auto h-5 w-5 rounded-full border-2 ${method === k ? "border-violet bg-violet ring-2 ring-white ring-inset" : "border-ink/30"}`} />
                </label>))}
            </div>
            <p className="mt-3 flex gap-2 text-sm font-semibold text-ink/70"><Lock size={16} className="mt-0.5 flex-none" aria-hidden />{t("No live payment gateway is connected. Your choice is recorded for this simulated order only; no card number or bank credentials are asked for or stored.", "Tiada gerbang pembayaran langsung disambungkan. Pilihan anda direkodkan untuk pesanan simulasi ini sahaja; tiada nombor kad atau kelayakan bank diminta atau disimpan.")}</p>
          </fieldset>

          <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
            <label className="flex items-start gap-3 font-semibold"><input type="checkbox" className="mt-1" style={{ width: 20, height: 20 }} aria-invalid={!!errors.accept} {...register("accept")} />
              <span>{t("I agree to the", "Saya bersetuju dengan")} <Link href="/policies/terms" className="font-bold text-violet underline" target="_blank">{t("Terms & Conditions", "Terma & Syarat")}</Link> {t("and have read the", "dan telah membaca")} <Link href="/policies/privacy" className="font-bold text-violet underline" target="_blank">{t("Privacy Policy", "Dasar Privasi")}</Link>.</span></label>
            {errors.accept && <p role="alert" className="err">{errors.accept.message}</p>}
          </div>
          {serverErr && <p role="alert" className="rounded-2xl bg-rose-100 px-4 py-3 font-bold text-rose-800">{serverErr}</p>}
          {Object.keys(errors).length > 0 && <p role="alert" className="rounded-2xl bg-amber-100 px-4 py-3 font-bold text-amber-900">{t("Please fix the highlighted fields above.", "Sila betulkan medan yang diserlahkan di atas.")}</p>}
        </div>

        <aside className="h-fit rounded-3xl bg-white p-5 shadow-lg lg:sticky lg:top-32" aria-label={t("Order summary", "Ringkasan pesanan")}>
          <h2 className="font-display text-2xl font-bold">{t("Order summary", "Ringkasan pesanan")}</h2>
          <ul className="mt-3 divide-y divide-ink/10">
            {totals.lines.map((pl) => (
              <li key={pl.line.key} className="flex gap-3 py-3">
                <div className="relative h-20 w-14 flex-none overflow-hidden rounded-md shadow ring-1 ring-ink/10"><BookCover product={pl.items[0]} lang={lang} /></div>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-display font-bold leading-snug">{pl.product ? productTitle(pl.product, lang) : pick(pl.bundle!.name, lang)}</p>
                  <p className="text-ink/60">{pl.product ? `${levelName(pl.product, lang)} · ${editionName(pl.product, lang)}` : `${pl.items.length} ${t("books", "buku")}`} × {pl.line.qty}</p>
                  <p><span className="text-ink/50 line-through">{formatMYR(pl.originalMinor * pl.line.qty)}</span> <strong>{formatMYR(pl.finalMinor * pl.line.qty)}</strong> <span className="chip bg-bubble/15 text-bubble">-{pl.discountPct}%</span></p>
                </div>
              </li>))}
          </ul>
          <div className="mt-3">
            <label htmlFor="promo" className="label">{t("Promotional code", "Kod promosi")}</label>
            <div className="flex gap-2"><input id="promo" className="field !py-2.5 uppercase" value={promoInput} onChange={(e) => { setPromoInput(e.target.value); setPromoMsg(null); }} placeholder={promo ?? ""} /><button type="button" className="btn btn-sm btn-ghost" onClick={applyPromo}>{t("Apply", "Guna")}</button></div>
            {promoMsg && <p role="status" className={`mt-1 text-sm font-bold ${promoMsg.ok ? "text-emerald-700" : "text-rose-700"}`}>{promoMsg.text}</p>}
            {promo && !promoMsg && <p className="mt-1 text-sm font-bold text-emerald-700">{t(`Code ${promo} applied.`, `Kod ${promo} dikenakan.`)} <button type="button" className="underline" onClick={() => useShop.getState().setPromo(null)}>{t("Remove", "Buang")}</button></p>}
          </div>
          <dl className="mt-4 space-y-1.5 text-sm font-semibold">
            <div className="flex justify-between"><dt>{t("Original price", "Harga asal")}</dt><dd className="text-ink/55 line-through">{formatMYR(totals.originalMinor)}</dd></div>
            <div className="flex justify-between text-emerald-700"><dt>{t("Book discounts", "Diskaun buku")}</dt><dd>−{formatMYR(totals.savingsMinor)}</dd></div>
            <div className="flex justify-between"><dt>{t("Subtotal", "Jumlah kecil")}</dt><dd>{formatMYR(totals.subtotalMinor)}</dd></div>
            {totals.promoMinor > 0 && <div className="flex justify-between text-emerald-700"><dt>{t("Promo code", "Kod promosi")} ({totals.promoPct}%)</dt><dd>−{formatMYR(totals.promoMinor)}</dd></div>}
            <div className="flex justify-between"><dt>{t("Delivery", "Penghantaran")}</dt><dd>{!totals.hasPhysical ? t("Digital only", "Digital sahaja") : totals.shippingMinor === 0 ? t("Free", "Percuma") : formatMYR(totals.shippingMinor)}</dd></div>
            <div className="flex justify-between border-t border-ink/10 pt-2 font-display text-2xl font-bold"><dt>{t("Total", "Jumlah")}</dt><dd className="text-grape">{formatMYR(totals.totalMinor)}</dd></div>
          </dl>
          {totals.hasPhysical && <p className="mt-1 text-xs text-ink/55">{t(`Delivery ${formatMYR(SHIPPING.westMinor)} (Peninsular) / ${formatMYR(SHIPPING.eastMinor)} (Sabah, Sarawak, Labuan); free over ${formatMYR(SHIPPING.freeOverMinor)}.`, `Penghantaran ${formatMYR(SHIPPING.westMinor)} (Semenanjung) / ${formatMYR(SHIPPING.eastMinor)} (Sabah, Sarawak, Labuan); percuma melebihi ${formatMYR(SHIPPING.freeOverMinor)}.`)}</p>}
          <button type="submit" disabled={busy} className="btn btn-primary mt-4 w-full text-lg">{busy ? t("Placing order…", "Membuat pesanan…") : t("Place simulated order", "Buat pesanan simulasi")} · {formatMYR(totals.totalMinor)}</button>
          <p className="mt-2 text-center text-xs font-semibold text-ink/55">{t("Prices are re-checked on our server when you place the order.", "Harga disemak semula pada pelayan kami apabila anda membuat pesanan.")}</p>
        </aside>
      </form>
    </div>
  );
}
