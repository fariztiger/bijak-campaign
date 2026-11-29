"use client";
import { useState } from "react";
import { Mail } from "lucide-react";
import { z } from "zod";
import { useLang, useT } from "@/lib/i18n";

export function Newsletter({ dark = true }: { dark?: boolean }) {
  const t = useT();
  const lang = useLang();
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!z.string().email().safeParse(email).success) return setErr(t("Please enter a valid email address.", "Sila masukkan alamat e-mel yang sah."));
    if (!consent) return setErr(t("Please tick the box to agree to receive updates.", "Sila tandakan kotak untuk bersetuju menerima kemas kini."));
    setBusy(true);
    try {
      const r = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, lang }) });
      if (!r.ok) throw new Error();
      setOk(true);
    } catch {
      setErr(t("We could not subscribe you just now. Please try again in a moment.", "Kami tidak dapat melanggan anda sekarang. Sila cuba sebentar lagi."));
    } finally { setBusy(false); }
  };
  return (
    <div className={dark ? "on-dark text-white" : ""}>
      {ok ? (
        <p role="status" className="rounded-2xl bg-white/15 p-5 text-lg font-bold">✅ {t("Thank you! You are subscribed. We'll share learning ideas and new publication news.", "Terima kasih! Anda telah melanggan. Kami akan berkongsi idea pembelajaran dan berita penerbitan baharu.")}</p>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-3">
          <label htmlFor="nl-email" className="sr-only">{t("Email address", "Alamat e-mel")}</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1"><Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" aria-hidden /><input id="nl-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("you@example.com", "anda@contoh.com")} className="field !rounded-full !py-3.5 !pl-11" aria-invalid={!!err} /></div>
            <button type="submit" disabled={busy} className="btn btn-sun">{busy ? "…" : t("Subscribe", "Langgan")}</button>
          </div>
          <label className="flex items-start gap-2 text-sm font-semibold"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" style={{ width: 18, height: 18 }} /> {t("I agree to receive occasional emails from BIJAK Production. I can unsubscribe at any time.", "Saya bersetuju menerima e-mel sekali-sekala daripada BIJAK Production. Saya boleh berhenti melanggan pada bila-bila masa.")}</label>
          {err && <p role="alert" className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-bold text-rose-800">{err}</p>}
        </form>
      )}
    </div>
  );
}
