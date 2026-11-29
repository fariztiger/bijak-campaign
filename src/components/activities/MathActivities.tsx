"use client";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useT } from "@/lib/i18n";
import { applyDiscount, formatMYR } from "@/lib/pricing";

export function Fb({ ok, children }: { ok: boolean | null; children: ReactNode }) {
  if (ok === null) return <p className="rounded-2xl bg-violet/10 px-4 py-3 font-bold text-grape" role="status">{children}</p>;
  return (
    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} role="status" className={`rounded-2xl px-4 py-3 font-bold ${ok ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}>
      {ok ? "✅ " : "💭 "}{children}
    </motion.p>
  );
}
export const Slider = ({ label, value, min, max, step = 1, onChange, unit = "" }: { label: string; value: number; min: number; max: number; step?: number; onChange: (n: number) => void; unit?: string }) => (
  <label className="block text-sm font-extrabold">
    <span className="flex justify-between"><span>{label}</span><span className="text-violet">{value}{unit}</span></span>
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="mt-1 h-8 w-full accent-[#6c3df0]" />
  </label>
);

/* ---------------- Kindergarten: Count & Collect (drag or tap) ---------------- */
const COUNTS = [4, 7, 5, 9, 3, 6, 8, 10];
export function CountActivity() {
  const t = useT();
  const [round, setRound] = useState(0);
  const n = COUNTS[round % COUNTS.length];
  const [got, setGot] = useState<number[]>([]);
  const [ans, setAns] = useState<number | null>(null);
  const basket = useRef<HTMLDivElement>(null);
  const emoji = ["🐠", "⭐", "🍎", "🐙"][round % 4];
  const collect = (i: number) => setGot((g) => (g.includes(i) ? g : [...g, i]));
  const done = got.length === n;
  const next = () => { setRound((r) => r + 1); setGot([]); setAns(null); };
  return (
    <div className="space-y-4">
      <p className="font-display text-xl font-bold">{t("Drag every friend into the basket (or tap them), then say how many.", "Seret setiap kawan ke dalam bakul (atau ketik), kemudian sebut berapa banyak.")}</p>
      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div className="relative min-h-[170px] rounded-3xl bg-gradient-to-b from-sky-200 to-teal-200 p-3" aria-label={t("Pond", "Kolam")}>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: n }, (_, i) => !got.includes(i) && (
              <motion.button key={i} type="button" drag dragSnapToOrigin dragMomentum={false} whileDrag={{ scale: 1.25, zIndex: 20 }} onClick={() => collect(i)}
                onDragEnd={(_, info) => { const r = basket.current?.getBoundingClientRect(); if (!r) return; const x = info.point.x - window.scrollX, y = info.point.y - window.scrollY; if (x >= r.left - 10 && x <= r.right + 10 && y >= r.top - 10 && y <= r.bottom + 10) collect(i); }}
                aria-label={`${emoji} ${i + 1}`} className="touch-none select-none rounded-2xl bg-white/60 p-2 text-5xl shadow">{emoji}</motion.button>
            ))}
          </div>
          {done && <p className="mt-4 text-center font-display text-lg font-bold text-teal-900">{t("The pond is empty!", "Kolam sudah kosong!")}</p>}
        </div>
        <div ref={basket} className="rounded-3xl border-4 border-dashed border-amber-400 bg-amber-100 p-3 text-center">
          <p className="text-4xl" aria-hidden>🧺</p>
          <p className="font-display text-lg font-bold">{t("Basket", "Bakul")}: {got.length}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-1 text-3xl">{got.map((g) => <span key={g}>{emoji}</span>)}</div>
        </div>
      </div>
      {done && (
        <div>
          <p className="mb-2 font-display text-lg font-bold">{t("How many are in the basket?", "Berapa banyak dalam bakul?")}</p>
          <div className="flex flex-wrap gap-2">{Array.from({ length: 10 }, (_, i) => i + 1).map((k) => (
            <button key={k} type="button" onClick={() => setAns(k)} className={`h-14 w-14 rounded-2xl font-display text-2xl font-bold shadow ${ans === k ? (k === n ? "bg-emerald-500 text-white" : "bg-amber-400") : "bg-white hover:bg-sun"}`}>{k}</button>
          ))}</div>
        </div>
      )}
      {ans !== null && (ans === n ? <Fb ok>{t(`Yes! ${n} in all. You counted every one.`, `Betul! ${n} semuanya. Awak kira setiap satu.`)}</Fb> : <Fb ok={false}>{t("Let's count again together: touch each one once and say the numbers in order.", "Mari kira semula bersama: sentuh setiap satu sekali dan sebut nombor mengikut turutan.")}</Fb>)}
      {ans === n && <button type="button" className="btn btn-primary btn-sm" onClick={next}>{t("Play again", "Main lagi")}</button>}
    </div>
  );
}

/* ---------------- Kindergarten: Patterns ---------------- */
const PATTERNS: { seq: string[]; next: string; opts: string[]; rule: [string, string] }[] = [
  { seq: ["🔴", "🔵", "🔴", "🔵", "🔴"], next: "🔵", opts: ["🔵", "🔴", "🟡"], rule: ["red, blue, repeat", "merah, biru, ulang"] },
  { seq: ["🟡", "🟡", "🟢", "🟡", "🟡"], next: "🟢", opts: ["🟡", "🟢", "🔴"], rule: ["yellow, yellow, green, repeat", "kuning, kuning, hijau, ulang"] },
  { seq: ["⭐", "🌙", "☀️", "⭐", "🌙"], next: "☀️", opts: ["🌙", "⭐", "☀️"], rule: ["star, moon, sun, repeat", "bintang, bulan, matahari, ulang"] },
  { seq: ["🔺", "⬜", "⬜", "🔺", "⬜"], next: "⬜", opts: ["🔺", "⬜", "⚫"], rule: ["triangle, square, square, repeat", "segi tiga, segi empat, segi empat, ulang"] },
];
export function PatternActivity() {
  const t = useT();
  const [r, setR] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const p = PATTERNS[r % PATTERNS.length];
  return (
    <div className="space-y-4">
      <p className="font-display text-xl font-bold">{t("What comes next in the pattern?", "Apa seterusnya dalam corak ini?")}</p>
      <div className="flex flex-wrap items-center gap-2 rounded-3xl bg-pink-100 p-4 text-5xl" aria-label={p.seq.join(" ")}>
        {p.seq.map((s, i) => <span key={i}>{s}</span>)}<span className="grid h-14 w-14 place-items-center rounded-2xl border-4 border-dashed border-violet text-3xl text-violet">{pick === p.next ? p.next : "?"}</span>
      </div>
      <div className="flex gap-3">{p.opts.map((o) => (<button key={o} type="button" onClick={() => setPick(o)} className={`h-20 w-20 rounded-3xl text-5xl shadow ${pick === o ? (o === p.next ? "bg-emerald-200" : "bg-amber-200") : "bg-white hover:bg-sun"}`} aria-label={o}>{o}</button>))}</div>
      {pick && (pick === p.next ? <Fb ok>{t(`Great spotting! The rule is: ${p.rule[0]}.`, `Bagus! Peraturannya: ${p.rule[1]}.`)}</Fb> : <Fb ok={false}>{t("Say the pattern out loud from the start. What repeats?", "Sebut corak dari awal dengan kuat. Apa yang berulang?")}</Fb>)}
      {pick === p.next && <button type="button" className="btn btn-primary btn-sm" onClick={() => { setR((x) => x + 1); setPick(null); }}>{t("Next pattern", "Corak seterusnya")}</button>}
    </div>
  );
}

/* ---------------- Kindergarten: Shape match ---------------- */
const SHAPES = [
  { id: "circle", en: "circle", ms: "bulatan", svg: <circle cx="30" cy="30" r="24" /> },
  { id: "square", en: "square", ms: "segi empat sama", svg: <rect x="8" y="8" width="44" height="44" /> },
  { id: "triangle", en: "triangle", ms: "segi tiga", svg: <path d="M30 6 L56 52 H4Z" /> },
  { id: "rectangle", en: "rectangle", ms: "segi empat tepat", svg: <rect x="2" y="14" width="56" height="32" /> },
];
export function ShapeActivity() {
  const t = useT();
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [msg, setMsg] = useState<boolean | null>(null);
  const names = useMemo(() => [...SHAPES].reverse(), []);
  const match = (name: string) => {
    if (!sel) return setMsg(null);
    if (sel === name) { setDone((d) => [...d, name]); setSel(null); setMsg(true); } else setMsg(false);
  };
  return (
    <div className="space-y-4">
      <p className="font-display text-xl font-bold">{t("Tap a shape, then tap its name.", "Ketik satu bentuk, kemudian ketik namanya.")}</p>
      <div className="flex flex-wrap gap-3">{SHAPES.map((s) => (
        <button key={s.id} type="button" disabled={done.includes(s.id)} onClick={() => { setSel(s.id); setMsg(null); }} aria-label={s.en} aria-pressed={sel === s.id} className={`rounded-3xl p-3 shadow transition ${done.includes(s.id) ? "bg-emerald-100 opacity-60" : sel === s.id ? "bg-sun ring-4 ring-violet" : "bg-white hover:bg-sun/40"}`}>
          <svg viewBox="0 0 60 60" width="76" height="76" fill="#ff7ac2" stroke="#6c3df0" strokeWidth="4" strokeLinejoin="round">{s.svg}</svg>
        </button>))}
      </div>
      <div className="flex flex-wrap gap-2">{names.map((s) => (
        <button key={s.id} type="button" disabled={done.includes(s.id)} onClick={() => match(s.id)} className="btn btn-sm btn-ghost">{t(s.en, s.ms)}</button>))}
      </div>
      {msg === true && <Fb ok>{t("A match! Look for that shape around you.", "Padan! Cari bentuk itu di sekeliling anda.")}</Fb>}
      {msg === false && <Fb ok={false}>{t("Not quite. Count the sides and corners and try again.", "Belum tepat. Kira sisi dan sudut dan cuba lagi.")}</Fb>}
      {done.length === SHAPES.length && <Fb ok>{t("All four shapes matched. Well done!", "Keempat-empat bentuk dipadankan. Tahniah!")}</Fb>}
    </div>
  );
}

/* ---------------- Primary: Fraction pizza ---------------- */
const TARGETS: [number, number][] = [[3, 4], [1, 2], [2, 3], [5, 6], [3, 8], [1, 4]];
export function FractionActivity() {
  const t = useT();
  const [d, setD] = useState(8);
  const [n, setN] = useState(3);
  const [ti, setTi] = useState(0);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [tn, td] = TARGETS[ti % TARGETS.length];
  const nn = Math.min(n, d);
  const r = 90;
  const slices = Array.from({ length: d }, (_, i) => {
    const a0 = (i / d) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / d) * Math.PI * 2 - Math.PI / 2;
    const p = (a: number) => `${100 + r * Math.cos(a)} ${100 + r * Math.sin(a)}`;
    return <path key={i} d={d === 1 ? `M100 10 A90 90 0 1 1 99.9 10Z` : `M100 100 L${p(a0)} A${r} ${r} 0 ${1 / d > 0.5 ? 1 : 0} 1 ${p(a1)}Z`} fill={i < nn ? "#ffb703" : "#fff3d6"} stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />;
  });
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const g = nn === 0 ? 1 : gcd(nn, d);
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[220px_1fr]">
      <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[220px]" role="img" aria-label={`${nn}/${d}`}>{slices}{[0].map((k) => <circle key={k} cx="100" cy="100" r="90" fill="none" stroke="#b45309" strokeWidth="4" />)}</svg>
      <div className="space-y-3">
        <Slider label={t("Equal slices (denominator)", "Keping sama besar (penyebut)")} value={d} min={2} max={12} onChange={(v) => { setD(v); setN((x) => Math.min(x, v)); setChecked(null); }} />
        <Slider label={t("Slices you take (numerator)", "Keping diambil (pengangka)")} value={nn} min={0} max={d} onChange={(v) => { setN(v); setChecked(null); }} />
        <p className="font-display text-3xl font-bold text-grape">{nn}/{d} <span className="text-lg text-ink/60">= {(nn / d).toFixed(3).replace(/\.?0+$/, "") || "0"} = {Math.round((nn / d) * 1000) / 10}%</span></p>
        {nn > 0 && g > 1 && <p className="text-sm font-semibold text-ink/70">{t(`Simplest form: ${nn / g}/${d / g}`, `Bentuk teringkas: ${nn / g}/${d / g}`)}</p>}
        <div className="rounded-2xl bg-sun/30 p-3">
          <p className="font-bold">{t(`Challenge: show ${tn}/${td} of the pizza.`, `Cabaran: tunjukkan ${tn}/${td} piza.`)}</p>
          <div className="mt-2 flex gap-2">
            <button type="button" className="btn btn-sm btn-primary" onClick={() => setChecked(nn * td === tn * d)}>{t("Check", "Semak")}</button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => { setTi((x) => x + 1); setChecked(null); }}>{t("New challenge", "Cabaran baharu")}</button>
          </div>
        </div>
        {checked === true && <Fb ok>{t(`Yes! ${nn}/${d} is equal to ${tn}/${td}: the same amount of pizza, cut differently.`, `Betul! ${nn}/${d} sama dengan ${tn}/${td}: jumlah piza yang sama, dipotong berbeza.`)}</Fb>}
        {checked === false && <Fb ok={false}>{t("Not yet. Compare how much of the whole is shaded, not only the number of slices.", "Belum lagi. Banding berapa banyak keseluruhan yang berlorek, bukan sekadar bilangan keping.")}</Fb>}
      </div>
    </div>
  );
}

/* ---------------- Primary: Multiplication arrays ---------------- */
const ARR: [number, number][] = [[3, 5], [4, 6], [7, 3], [6, 8], [9, 4], [5, 5]];
export function ArrayActivity() {
  const t = useT();
  const [q, setQ] = useState(0);
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(5);
  const [val, setVal] = useState("");
  const [res, setRes] = useState<boolean | null>(null);
  const [qr, qc] = ARR[q % ARR.length];
  return (
    <div className="grid gap-6 sm:grid-cols-[1fr_1fr]">
      <div>
        <div className="rounded-3xl bg-white p-4 shadow-inner" aria-label={`${rows} × ${cols}`}>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
            {Array.from({ length: rows * cols }, (_, i) => <span key={i} className="aspect-square rounded-full" style={{ background: Math.floor(i / cols) % 2 ? "#ffb703" : "#ff4f7b" }} />)}
          </div>
        </div>
        <Slider label={t("Rows", "Baris")} value={rows} min={1} max={10} onChange={setRows} />
        <Slider label={t("Columns", "Lajur")} value={cols} min={1} max={10} onChange={setCols} />
        <p className="mt-2 font-display text-3xl font-bold text-grape">{rows} × {cols} = {rows * cols}</p>
        <p className="text-sm font-semibold text-ink/70">{t(`Also ${cols} × ${rows} = ${rows * cols}: turn the array and the total stays the same.`, `Juga ${cols} × ${rows} = ${rows * cols}: putar tatasusunan dan jumlah kekal sama.`)}</p>
      </div>
      <div className="space-y-3 rounded-3xl bg-sun/25 p-4">
        <p className="font-display text-xl font-bold">{t(`Quick check: how many dots in ${qr} rows of ${qc}?`, `Semakan pantas: berapa titik dalam ${qr} baris ${qc}?`)}</p>
        <div className="flex gap-2">
          <input aria-label={t("Your answer", "Jawapan anda")} inputMode="numeric" className="field !w-28 text-center font-display text-2xl" value={val} onChange={(e) => { setVal(e.target.value.replace(/\D/g, "")); setRes(null); }} />
          <button type="button" className="btn btn-primary btn-sm" onClick={() => { setRows(qr); setCols(qc); setRes(val !== "" && +val === qr * qc); }}>{t("Check", "Semak")}</button>
        </div>
        {res === true && <Fb ok>{t(`Correct! ${qr} × ${qc} = ${qr * qc}.`, `Betul! ${qr} × ${qc} = ${qr * qc}.`)}</Fb>}
        {res === false && <Fb ok={false}>{t("Look at the array: count one row, then add that many for every row.", "Lihat tatasusunan: kira satu baris, kemudian tambah sebanyak itu untuk setiap baris.")}</Fb>}
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setQ((x) => x + 1); setVal(""); setRes(null); }}>{t("Next question", "Soalan seterusnya")}</button>
      </div>
    </div>
  );
}

/* ---------------- Primary: Recipe ratio ---------------- */
export function RatioActivity() {
  const t = useT();
  const [people, setPeople] = useState(4);
  const [val, setVal] = useState("");
  const [res, setRes] = useState<boolean | null>(null);
  const k = people / 4;
  const rice = 2 * k, water = 3 * k;
  const Cups = ({ n, c }: { n: number; c: string }) => <span className="flex flex-wrap gap-1">{Array.from({ length: Math.ceil(n) }, (_, i) => <span key={i} className="h-7 rounded-md border-2 border-ink/70" style={{ width: Math.min(1, n - i) * 28, background: c }} />)}</span>;
  return (
    <div className="space-y-4">
      <p className="font-display text-xl font-bold">{t("A recipe for 4 people uses 2 cups of rice and 3 cups of water (ratio 2 : 3).", "Resipi untuk 4 orang menggunakan 2 cawan beras dan 3 cawan air (nisbah 2 : 3).")}</p>
      <Slider label={t("People to serve", "Bilangan orang")} value={people} min={2} max={16} step={2} onChange={(v) => { setPeople(v); setRes(null); }} />
      <div className="grid gap-3 rounded-3xl bg-white p-4 sm:grid-cols-2">
        <div><p className="font-extrabold">{t("Rice", "Beras")}: {rice} {t("cups", "cawan")}</p><Cups n={rice} c="#ffd166" /></div>
        <div><p className="font-extrabold">{t("Water", "Air")}: {water} {t("cups", "cawan")}</p><Cups n={water} c="#74c0fc" /></div>
      </div>
      <p className="font-semibold text-ink/75">{t(`Both amounts are multiplied by ${k}. The ratio stays ${rice} : ${water} = 2 : 3.`, `Kedua-dua kuantiti didarab dengan ${k}. Nisbah kekal ${rice} : ${water} = 2 : 3.`)}</p>
      <div className="rounded-2xl bg-sun/30 p-3">
        <p className="font-bold">{t(`How many cups of water for ${people} people?`, `Berapa cawan air untuk ${people} orang?`)}</p>
        <div className="mt-2 flex gap-2"><input aria-label={t("Cups of water", "Cawan air")} className="field !w-28 text-center font-display text-xl" inputMode="decimal" value={val} onChange={(e) => { setVal(e.target.value); setRes(null); }} /><button type="button" className="btn btn-primary btn-sm" onClick={() => setRes(Math.abs(parseFloat(val) - water) < 0.001)}>{t("Check", "Semak")}</button></div>
        {res === true && <div className="mt-2"><Fb ok>{t(`Yes, ${water} cups. 3 × ${k} = ${water}.`, `Betul, ${water} cawan. 3 × ${k} = ${water}.`)}</Fb></div>}
        {res === false && <div className="mt-2"><Fb ok={false}>{t(`Think: how many times bigger is ${people} than 4? Multiply 3 by that.`, `Fikir: berapa kali ganda ${people} berbanding 4? Darabkan 3 dengan itu.`)}</Fb></div>}
      </div>
    </div>
  );
}

/* ---------------- Primary: Discount shopper / budget ---------------- */
const ITEMS = [
  { id: "bag", en: "School bag", ms: "Beg sekolah", price: 6000, off: 15, e: "🎒" },
  { id: "shoes", en: "Sports shoes", ms: "Kasut sukan", price: 8500, off: 20, e: "👟" },
  { id: "bottle", en: "Water bottle", ms: "Botol air", price: 2500, off: 10, e: "🧴" },
  { id: "pens", en: "Pen set", ms: "Set pen", price: 1800, off: 25, e: "🖊️" },
  { id: "lunch", en: "Lunch box", ms: "Bekas makan", price: 3200, off: 5, e: "🍱" },
];
export function BudgetActivity() {
  const t = useT();
  const BUDGET = 15000;
  const [sel, setSel] = useState<string[]>([]);
  const total = ITEMS.filter((i) => sel.includes(i.id)).reduce((a, i) => a + applyDiscount(i.price, i.off), 0);
  const over = total > BUDGET;
  return (
    <div className="space-y-4">
      <p className="font-display text-xl font-bold">{t(`You have ${formatMYR(BUDGET)} for school things. Choose at least 3 items without going over budget.`, `Anda ada ${formatMYR(BUDGET)} untuk barang sekolah. Pilih sekurang-kurangnya 3 item tanpa melebihi bajet.`)}</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {ITEMS.map((i) => {
          const on = sel.includes(i.id), fin = applyDiscount(i.price, i.off);
          return (<li key={i.id}><button type="button" aria-pressed={on} onClick={() => setSel((s) => (on ? s.filter((x) => x !== i.id) : [...s, i.id]))} className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${on ? "border-violet bg-violet/10" : "border-ink/10 bg-white hover:border-violet/50"}`}>
            <span className="text-4xl" aria-hidden>{i.e}</span>
            <span className="flex-1"><strong className="block">{t(i.en, i.ms)}</strong><span className="text-sm text-ink/60 line-through">{formatMYR(i.price)}</span> <span className="font-extrabold text-grape">{formatMYR(fin)}</span> <span className="chip bg-bubble/15 text-bubble">-{i.off}%</span></span>
            <span aria-hidden className="text-2xl">{on ? "✔️" : "＋"}</span>
          </button></li>);
        })}
      </ul>
      <div className="rounded-3xl bg-white p-4">
        <div className="h-4 overflow-hidden rounded-full bg-ink/10"><div className={`h-full transition-all ${over ? "bg-rose-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(100, (total / BUDGET) * 100)}%` }} /></div>
        <p className="mt-2 font-display text-xl font-bold">{t("Total", "Jumlah")}: {formatMYR(total)} · {over ? t("Over by", "Lebih") + " " + formatMYR(total - BUDGET) : t("Left", "Baki") + " " + formatMYR(BUDGET - total)}</p>
      </div>
      {sel.length >= 3 && !over && <Fb ok>{t("Well planned! You compared the final prices after each discount and stayed within budget.", "Dirancang dengan baik! Anda membandingkan harga akhir selepas setiap diskaun dan kekal dalam bajet.")}</Fb>}
      {over && <Fb ok={false}>{t("Over budget. Which item could you swap for a cheaper one?", "Melebihi bajet. Item mana boleh ditukar dengan yang lebih murah?")}</Fb>}
      {sel.length > 0 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSel([])}>{t("Start again", "Mula semula")}</button>}
    </div>
  );
}

/* ---------------- Secondary: Compound interest ---------------- */
export function CompoundActivity() {
  const t = useT();
  const [P, setP] = useState(1000);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(10);
  const [guess, setGuess] = useState("");
  const [res, setRes] = useState<boolean | null>(null);
  const comp = (n: number) => P * Math.pow(1 + rate / 100, n);
  const simple = (n: number) => P + P * (rate / 100) * n;
  const maxV = comp(years) * 1.05;
  const x = (n: number) => 40 + (n / years) * 250, y = (v: number) => 160 - ((v - P * 0.9) / (maxV - P * 0.9)) * 140;
  const pts = (f: (n: number) => number) => Array.from({ length: years + 1 }, (_, n) => `${x(n)},${y(f(n))}`).join(" ");
  const fmt = (v: number) => formatMYR(Math.round(v * 100));
  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
      <div>
        <svg viewBox="0 0 310 190" className="w-full rounded-3xl bg-white" role="img" aria-label={t("Chart comparing simple and compound growth", "Carta membandingkan pertumbuhan mudah dan kompaun")}>
          <path d="M40 20 V160 H290" stroke="#1b1340" strokeWidth="2" fill="none" />
          <polyline points={pts(simple)} fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="6 5" />
          <polyline points={pts(comp)} fill="none" stroke="#ff4f7b" strokeWidth="4" />
          <text x="290" y="180" fontSize="11" textAnchor="end" fill="#6b6490">{t("years", "tahun")}</text>
          <text x="44" y="16" fontSize="11" fill="#6b6490">RM</text>
          <text x="286" y={Math.max(24, y(comp(years)) - 6)} fontSize="12" textAnchor="end" fontWeight="800" fill="#ff4f7b">{fmt(comp(years))}</text>
          <text x="286" y={y(simple(years)) + 16} fontSize="12" textAnchor="end" fontWeight="800" fill="#3b82f6">{fmt(simple(years))}</text>
        </svg>
        <p className="mt-2 flex gap-4 text-sm font-bold"><span className="text-rose-600">━ {t("Compound", "Kompaun")}</span><span className="text-blue-600">┅ {t("Simple", "Mudah")}</span></p>
      </div>
      <div className="space-y-3">
        <Slider label={t("Starting amount", "Jumlah permulaan")} value={P} min={500} max={10000} step={100} unit=" RM" onChange={(v) => { setP(v); setRes(null); }} />
        <Slider label={t("Interest rate per year", "Kadar faedah setahun")} value={rate} min={1} max={10} unit="%" onChange={(v) => { setRate(v); setRes(null); }} />
        <Slider label={t("Years", "Tahun")} value={years} min={1} max={30} onChange={(v) => { setYears(v); setRes(null); }} />
        <p className="rounded-2xl bg-white p-3 text-sm font-semibold">{t(`After ${years} years, compound interest earns ${fmt(comp(years) - P)} while simple interest earns ${fmt(simple(years) - P)}. The extra ${fmt(comp(years) - simple(years))} is interest earned on past interest.`, `Selepas ${years} tahun, faedah kompaun memperoleh ${fmt(comp(years) - P)} manakala faedah mudah ${fmt(simple(years) - P)}. Lebihan ${fmt(comp(years) - simple(years))} ialah faedah atas faedah lepas.`)}</p>
        <div className="rounded-2xl bg-sun/30 p-3">
          <p className="font-bold">{t(`Predict: what is the compound amount after ${years} years? (RM)`, `Ramal: berapa jumlah kompaun selepas ${years} tahun? (RM)`)}</p>
          <div className="mt-2 flex gap-2"><input aria-label={t("Your estimate", "Anggaran anda")} inputMode="decimal" className="field !w-36" value={guess} onChange={(e) => { setGuess(e.target.value); setRes(null); }} /><button type="button" className="btn btn-sm btn-primary" onClick={() => setRes(Math.abs(parseFloat(guess) - comp(years)) <= comp(years) * 0.02)}>{t("Check", "Semak")}</button></div>
          {res === true && <div className="mt-2"><Fb ok>{t(`Within 2%! The exact amount is ${fmt(comp(years))}.`, `Dalam 2%! Jumlah tepat ialah ${fmt(comp(years))}.`)}</Fb></div>}
          {res === false && <div className="mt-2"><Fb ok={false}>{t(`Not within 2%. Use amount = start × (1 + rate)^years. Exact: ${fmt(comp(years))}.`, `Tidak dalam 2%. Guna jumlah = permulaan × (1 + kadar)^tahun. Tepat: ${fmt(comp(years))}.`)}</Fb></div>}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Secondary: Probability simulation ---------------- */
export function ProbabilityActivity() {
  const t = useT();
  const [heads, setHeads] = useState(0);
  const [tails, setTails] = useState(0);
  const total = heads + tails;
  const run = (n: number) => { let h = 0; for (let i = 0; i < n; i++) if (Math.random() < 0.5) h++; setHeads((x) => x + h); setTails((x) => x + n - h); };
  const pct = (v: number) => (total ? (v / total) * 100 : 0);
  return (
    <div className="space-y-4">
      <p className="font-display text-xl font-bold">{t("Flip a fair coin. Predict: does the share of heads get closer to 50% as you flip more?", "Lambung syiling adil. Ramal: adakah peratus kepala semakin hampir 50% apabila anda melambung lebih banyak?")}</p>
      <div className="flex flex-wrap gap-2">{[1, 10, 100, 1000].map((n) => <button key={n} type="button" className="btn btn-sm btn-primary" onClick={() => run(n)}>{t("Flip", "Lambung")} ×{n}</button>)}<button type="button" className="btn btn-sm btn-ghost" onClick={() => { setHeads(0); setTails(0); }}>{t("Reset", "Set semula")}</button></div>
      <div className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-4">
        {[[t("Heads", "Kepala"), heads, "#ff4f7b"], [t("Tails", "Ekor"), tails, "#3b82f6"]].map(([l, v, c]) => (
          <div key={l as string} className="text-center">
            <div className="relative mx-auto h-40 w-16 rounded-xl bg-ink/5"><div className="absolute bottom-0 w-full rounded-xl transition-all duration-500" style={{ height: `${pct(v as number)}%`, background: c as string }} /><div className="absolute left-0 right-0 border-t-2 border-dashed border-ink/50" style={{ bottom: "50%" }} /></div>
            <p className="mt-1 font-display text-xl font-bold">{l as string}: {v as number}</p><p className="text-sm font-bold text-ink/60">{pct(v as number).toFixed(1)}%</p>
          </div>))}
      </div>
      <p className="text-sm font-semibold text-ink/70">{t("The dashed line is the theoretical 50%.", "Garis putus-putus ialah 50% teori.")}</p>
      {total === 0 && <Fb ok={null}>{t("Start flipping to collect data.", "Mula melambung untuk mengumpul data.")}</Fb>}
      {total > 0 && total < 50 && <Fb ok={null}>{t(`${total} flips so far. Small samples can look unbalanced just by chance.`, `${total} lambungan setakat ini. Sampel kecil boleh kelihatan tidak seimbang secara kebetulan.`)}</Fb>}
      {total >= 50 && <Fb ok>{t(`With ${total} flips, heads is ${pct(heads).toFixed(1)}%. Larger samples usually settle nearer 50%, but each single flip is still unpredictable.`, `Dengan ${total} lambungan, kepala ialah ${pct(heads).toFixed(1)}%. Sampel lebih besar biasanya menghampiri 50%, tetapi setiap lambungan tetap tidak dapat diramal.`)}</Fb>}
    </div>
  );
}

/* ---------------- Secondary: Linear graph ---------------- */
export function GraphActivity() {
  const t = useT();
  const [m, setM] = useState(2);
  const [c, setC] = useState(1);
  const [tgt, setTgt] = useState(0);
  const [res, setRes] = useState<boolean | null>(null);
  const TG: [number, number][] = [[2, 5], [-1, 4], [3, -2], [4, 0]];
  const [tx, ty] = TG[tgt % TG.length];
  const X = (v: number) => 150 + v * 24, Y = (v: number) => 130 - v * 12;
  const y1 = m * -6 + c, y2 = m * 6 + c;
  return (
    <div className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
      <svg viewBox="0 0 300 260" className="w-full rounded-3xl bg-white" role="img" aria-label={`y = ${m}x + ${c}`}>
        <defs><clipPath id="gclip"><rect x="0" y="0" width="300" height="260" /></clipPath></defs>
        {Array.from({ length: 13 }, (_, i) => <path key={`v${i}`} d={`M${X(i - 6)} 0 V260`} stroke="#e9e5fb" />)}
        {Array.from({ length: 21 }, (_, i) => <path key={`h${i}`} d={`M0 ${Y(i - 10)} H300`} stroke="#e9e5fb" />)}
        <path d={`M0 ${Y(0)} H300 M${X(0)} 0 V260`} stroke="#1b1340" strokeWidth="2" />
        <g clipPath="url(#gclip)"><path d={`M${X(-6)} ${Y(y1)} L${X(6)} ${Y(y2)}`} stroke="#6c3df0" strokeWidth="4" strokeLinecap="round" /></g>
        <circle cx={X(tx)} cy={Y(ty)} r="6" fill="#ff4f7b" stroke="#fff" strokeWidth="2" />
        <text x={X(tx) + 9} y={Y(ty) - 8} fontSize="11" fontWeight="800" fill="#ff4f7b">({tx}, {ty})</text>
        <circle cx={X(0)} cy={Y(c)} r="4" fill="#22c55e" />
      </svg>
      <div className="space-y-3">
        <p className="font-display text-3xl font-bold text-grape">y = {m}x {c >= 0 ? "+" : "−"} {Math.abs(c)}</p>
        <Slider label={t("Gradient m (steepness)", "Kecerunan m (kecuraman)")} value={m} min={-5} max={5} onChange={(v) => { setM(v); setRes(null); }} />
        <Slider label={t("y-intercept c (where it crosses the y-axis)", "Pintasan-y c (di mana ia memotong paksi-y)")} value={c} min={-8} max={8} onChange={(v) => { setC(v); setRes(null); }} />
        <p className="rounded-2xl bg-white p-3 text-sm font-semibold">{t(`Each step right changes y by ${m}. The line crosses the y-axis at (0, ${c})${m !== 0 ? ` and the x-axis at x = ${Math.round((-c / m) * 100) / 100}` : ""}.`, `Setiap langkah ke kanan mengubah y sebanyak ${m}. Garis memotong paksi-y di (0, ${c})${m !== 0 ? ` dan paksi-x di x = ${Math.round((-c / m) * 100) / 100}` : ""}.`)}</p>
        <div className="rounded-2xl bg-sun/30 p-3">
          <p className="font-bold">{t(`Challenge: make the line pass through (${tx}, ${ty}).`, `Cabaran: jadikan garis melalui (${tx}, ${ty}).`)}</p>
          <div className="mt-2 flex gap-2"><button type="button" className="btn btn-sm btn-primary" onClick={() => setRes(m * tx + c === ty)}>{t("Check", "Semak")}</button><button type="button" className="btn btn-sm btn-ghost" onClick={() => { setTgt((x) => x + 1); setRes(null); }}>{t("New point", "Titik baharu")}</button></div>
          {res === true && <div className="mt-2"><Fb ok>{t(`Yes: ${m}(${tx}) + ${c} = ${ty}.`, `Betul: ${m}(${tx}) + ${c} = ${ty}.`)}</Fb></div>}
          {res === false && <div className="mt-2"><Fb ok={false}>{t(`At x = ${tx} your line gives y = ${m * tx + c}, not ${ty}. Adjust m or c.`, `Pada x = ${tx} garis anda memberi y = ${m * tx + c}, bukan ${ty}. Laraskan m atau c.`)}</Fb></div>}
        </div>
      </div>
    </div>
  );
}
