"use client";
import { useEffect, useRef, useState } from "react";
import { Visual } from "@/components/art/Visuals";
import { useT } from "@/lib/i18n";
import { Fb, Slider } from "./MathActivities";

/* ---------------- Solar system ---------------- */
const PLANETS = [
  { n: "Mercury", ms: "Utarid", c: "#b5b5b5", r: 5, f: ["The closest planet to the Sun and the smallest planet. It has no moons.", "Planet paling dekat dengan Matahari dan paling kecil. Ia tiada bulan."] },
  { n: "Venus", ms: "Zuhrah", c: "#e8c07a", r: 8, f: ["The hottest planet: about 465 °C at the surface, because its thick atmosphere traps heat.", "Planet paling panas: kira-kira 465 °C di permukaan, kerana atmosfera tebalnya memerangkap haba."] },
  { n: "Earth", ms: "Bumi", c: "#3b82f6", r: 8.5, f: ["Our home: the only planet known to have life. It has one moon.", "Rumah kita: satu-satunya planet yang diketahui ada hidupan. Ia mempunyai satu bulan."] },
  { n: "Mars", ms: "Marikh", c: "#e2583e", r: 6.5, f: ["The Red Planet, coloured by iron-rich dust. It has two small moons.", "Planet Merah, berwarna oleh debu kaya besi. Ia mempunyai dua bulan kecil."] },
  { n: "Jupiter", ms: "Musytari", c: "#d9a066", r: 17, f: ["The largest planet: a gas giant with a huge storm called the Great Red Spot.", "Planet terbesar: gergasi gas dengan ribut besar bernama Bintik Merah Besar."] },
  { n: "Saturn", ms: "Zuhal", c: "#e5cf8a", r: 14, f: ["Famous for its bright rings made of ice and rock. It is a gas giant.", "Terkenal dengan cincin terang daripada ais dan batu. Ia gergasi gas."] },
  { n: "Uranus", ms: "Uranus", c: "#7fd8e0", r: 11, f: ["An ice giant that spins tilted on its side.", "Gergasi ais yang berputar dalam keadaan senget ke sisi."] },
  { n: "Neptune", ms: "Neptun", c: "#4a63e0", r: 11, f: ["The farthest planet from the Sun, cold, blue and very windy.", "Planet paling jauh dari Matahari, sejuk, biru dan sangat berangin."] },
];
const QUIZ: { q: [string, string]; a: number }[] = [
  { q: ["Which planet is third from the Sun?", "Planet mana ketiga dari Matahari?"], a: 2 },
  { q: ["Which is the largest planet?", "Planet mana paling besar?"], a: 4 },
  { q: ["Which planet is the hottest?", "Planet mana paling panas?"], a: 1 },
];
export function SolarActivity() {
  const t = useT();
  const [sel, setSel] = useState(2);
  const [qi, setQi] = useState(0);
  const [ok, setOk] = useState<boolean | null>(null);
  const P = PLANETS[sel];
  return (
    <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
      <div className="rounded-3xl bg-gradient-to-b from-[#0b1240] to-[#2a1a85] p-3">
        <svg viewBox="0 0 400 240" className="w-full" role="img" aria-label={t("The Solar System, not to scale", "Sistem Suria, tidak mengikut skala")}>
          <circle cx="20" cy="120" r="38" fill="#ffc933" /><circle cx="20" cy="120" r="48" fill="#ffc933" opacity=".25" />
          {PLANETS.map((p, i) => { const x = 80 + i * 41; return (
            <g key={p.n}>
              <ellipse cx="20" cy="120" rx={x - 20} ry="1" fill="none" />
              <g role="button" tabIndex={0} aria-label={t(p.n, p.ms)} aria-pressed={sel === i} style={{ cursor: "pointer", outline: "none" }} onClick={() => setSel(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(i); } }}>
                <circle cx={x} cy={120 + (i % 2 ? 36 : -36)} r={p.r + 8} fill="transparent" />
                <circle cx={x} cy={120 + (i % 2 ? 36 : -36)} r={p.r} fill={p.c} stroke={sel === i ? "#fff" : "none"} strokeWidth="3" />
                {p.n === "Saturn" && <ellipse cx={x} cy={120 + (i % 2 ? 36 : -36)} rx={p.r + 9} ry="4" fill="none" stroke="#f3e3a8" strokeWidth="2.5" />}
                <text x={x} y={120 + (i % 2 ? 36 : -36) + (i % 2 ? p.r + 14 : -p.r - 6)} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">{i + 1}</text>
              </g>
            </g>); })}
        </svg>
        <p className="px-2 pb-1 text-xs font-semibold text-white/70">{t("Sizes and distances are not to scale. Tap a planet.", "Saiz dan jarak tidak mengikut skala. Ketik satu planet.")}</p>
      </div>
      <div className="space-y-3">
        <div className="rounded-3xl bg-white p-4">
          <p className="text-sm font-extrabold uppercase tracking-wider text-violet">{t("Planet", "Planet")} {sel + 1} / 8</p>
          <h3 className="font-display text-3xl font-bold">{t(P.n, P.ms)}</h3>
          <p className="mt-1">{t(P.f[0], P.f[1])}</p>
        </div>
        <div className="rounded-3xl bg-sun/30 p-4">
          <p className="font-bold">{t(QUIZ[qi % 3].q[0], QUIZ[qi % 3].q[1])}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PLANETS.map((p, i) => <button key={p.n} type="button" className="btn btn-sm btn-ghost !px-3" onClick={() => setOk(i === QUIZ[qi % 3].a)}>{t(p.n, p.ms)}</button>)}
          </div>
          {ok === true && <div className="mt-2"><Fb ok>{t("Correct!", "Betul!")}</Fb><button type="button" className="btn btn-sm btn-primary mt-2" onClick={() => { setQi((x) => x + 1); setOk(null); }}>{t("Next question", "Soalan seterusnya")}</button></div>}
          {ok === false && <div className="mt-2"><Fb ok={false}>{t("Not quite. Read the facts for each planet and try again.", "Belum tepat. Baca fakta setiap planet dan cuba lagi.")}</Fb></div>}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Plant growth ---------------- */
export function PlantActivity() {
  const t = useT();
  const [water, setWater] = useState(1);
  const [light, setLight] = useState(1);
  const [days, setDays] = useState(0);
  const healthy = water === 1 && light >= 1;
  const rate = healthy ? (light === 2 ? 1 : 0.8) : water === 2 ? 0.25 : water === 0 ? 0.1 : 0.2;
  const height = Math.min(120, days * 14 * rate);
  const stage = days === 0 ? 0 : height < 20 ? 1 : height < 60 ? 2 : 3;
  const stageName = [t("Seed", "Biji"), t("Germination", "Percambahan"), t("Seedling", "Anak benih"), t("Young plant", "Tumbuhan muda")][stage];
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div className="rounded-3xl bg-gradient-to-b from-sky-200 to-sky-50 p-3">
        <svg viewBox="0 0 240 220" className="w-full" role="img" aria-label={`${stageName}, ${Math.round(height)}`}>
          {light === 2 && <circle cx="200" cy="30" r="20" fill="#ffc933" />}{light === 0 && <rect width="240" height="220" fill="#1b1340" opacity=".35" />}
          <rect x="70" y="170" width="100" height="44" rx="8" fill="#a16207" />
          <ellipse cx="120" cy="172" rx="50" ry="8" fill="#7c4a0a" />
          {days === 0 ? <ellipse cx="120" cy="182" rx="8" ry="5" fill="#d6a156" /> : (
            <g>
              <path d={`M120 172 V${172 - Math.max(6, height)}`} stroke={healthy ? "#22a455" : "#a3a33a"} strokeWidth="6" strokeLinecap="round" />
              {height > 25 && <path d={`M120 ${172 - height * 0.6} q-30 -8 -34 -32 q28 4 34 32z`} fill={healthy ? "#59d97b" : "#c8c64a"} />}
              {height > 45 && <path d={`M120 ${172 - height * 0.8} q30 -8 34 -32 q-28 4 -34 32z`} fill={healthy ? "#7be89a" : "#d6d46a"} />}
              {height > 90 && <circle cx="120" cy={172 - height - 6} r="10" fill="#ff7ac2" />}
              <path d="M120 172 q-20 20 -34 22 M120 172 q20 20 34 22" stroke="#e4c88f" strokeWidth="3" fill="none" />
            </g>)}
          {water === 2 && <ellipse cx="120" cy="214" rx="55" ry="6" fill="#38bdf8" opacity=".6" />}
        </svg>
        <p className="text-center font-display text-lg font-bold">{stageName} · {t("Day", "Hari")} {days} · {Math.round(height)} mm</p>
      </div>
      <div className="space-y-3">
        <fieldset><legend className="font-extrabold">{t("Water", "Air")}</legend><div className="mt-1 flex gap-2">{[t("Very little", "Sangat sedikit"), t("Just right", "Sederhana"), t("Too much", "Terlalu banyak")].map((l, i) => <button key={i} type="button" aria-pressed={water === i} onClick={() => { setWater(i); setDays(0); }} className={`btn btn-sm ${water === i ? "btn-primary" : "btn-ghost"}`}>{l}</button>)}</div></fieldset>
        <fieldset><legend className="font-extrabold">{t("Light", "Cahaya")}</legend><div className="mt-1 flex gap-2">{[t("Dark", "Gelap"), t("Some light", "Sedikit cahaya"), t("Bright", "Terang")].map((l, i) => <button key={i} type="button" aria-pressed={light === i} onClick={() => { setLight(i); setDays(0); }} className={`btn btn-sm ${light === i ? "btn-primary" : "btn-ghost"}`}>{l}</button>)}</div></fieldset>
        <button type="button" className="btn btn-sun" onClick={() => setDays((d) => Math.min(10, d + 2))} disabled={days >= 10}>🌱 {t("Grow 2 days", "Tumbuh 2 hari")}</button>
        {days > 0 && (healthy
          ? <Fb ok>{t("Healthy growth! A seed needs water, light and warmth, in the right amounts.", "Pertumbuhan sihat! Biji memerlukan air, cahaya dan kehangatan dalam jumlah yang betul.")}</Fb>
          : <Fb ok={false}>{water === 0 ? t("Growth is slow. Plants need enough water.", "Pertumbuhan perlahan. Tumbuhan perlukan air yang cukup.") : water === 2 ? t("Too much water leaves roots without air, so growth is slow.", "Terlalu banyak air menjadikan akar kekurangan udara, jadi pertumbuhan perlahan.") : t("Plants need light to make their food.", "Tumbuhan perlukan cahaya untuk menghasilkan makanan.")}</Fb>)}
        <p className="text-sm font-semibold text-ink/70">{t("Scientists change one thing at a time to keep the test fair. Try changing only water, then only light.", "Saintis mengubah satu perkara pada satu masa supaya ujian adil. Cuba ubah air sahaja, kemudian cahaya sahaja.")}</p>
      </div>
    </div>
  );
}

/* ---------------- States of matter (canvas) ---------------- */
export function MatterActivity() {
  const t = useT();
  const [temp, setTemp] = useState(25);
  const ref = useRef<HTMLCanvasElement>(null);
  const tRef = useRef(temp);
  tRef.current = temp;
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const W = cv.width, H = cv.height, N = 30;
    const ps = Array.from({ length: N }, (_, i) => ({ x: 40 + (i % 6) * 40, y: H - 30 - Math.floor(i / 6) * 28, vx: Math.random() - 0.5, vy: Math.random() - 0.5, hx: 40 + (i % 6) * 40, hy: H - 30 - Math.floor(i / 6) * 28 }));
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const T = tRef.current;
      ctx.clearRect(0, 0, W, H);
      const state = T <= 0 ? 0 : T < 100 ? 1 : 2;
      const speed = state === 0 ? 0.6 : state === 1 ? 1.4 + T / 60 : 3.5 + (T - 100) / 25;
      ps.forEach((p) => {
        if (state === 0) { p.x = p.hx + Math.sin(performance.now() / 120 + p.hx) * speed; p.y = p.hy + Math.cos(performance.now() / 130 + p.hy) * speed; }
        else {
          p.vx += (Math.random() - 0.5) * 0.4; p.vy += (Math.random() - 0.5) * 0.4 + (state === 1 ? 0.12 : 0);
          const m = Math.hypot(p.vx, p.vy) || 1; p.vx = (p.vx / m) * speed; p.vy = (p.vy / m) * speed;
          p.x += p.vx; p.y += p.vy;
          const top = state === 1 ? H * 0.45 : 8;
          if (p.x < 10 || p.x > W - 10) p.vx *= -1; if (p.y < top || p.y > H - 10) p.vy *= -1;
          p.x = Math.min(W - 10, Math.max(10, p.x)); p.y = Math.min(H - 10, Math.max(top, p.y));
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = state === 0 ? "#60a5fa" : state === 1 ? "#3b82f6" : "#f97316"; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    if (reduce) { const id = setInterval(draw, 400); return () => clearInterval(id); }
    return () => cancelAnimationFrame(raf);
  }, []);
  const state = temp <= 0 ? 0 : temp < 100 ? 1 : 2;
  const names = [[t("Solid (ice)", "Pepejal (ais)"), t("Particles are packed closely and only vibrate in place.", "Zarah tersusun rapat dan hanya bergetar di tempat.")], [t("Liquid (water)", "Cecair (air)"), t("Particles are close but slide past each other, so a liquid flows.", "Zarah rapat tetapi menggelongsor antara satu sama lain, jadi cecair mengalir.")], [t("Gas (steam)", "Gas (stim)"), t("Particles move fast and far apart, filling the whole space.", "Zarah bergerak laju dan berjauhan, memenuhi seluruh ruang.")]][state];
  return (
    <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
      <canvas ref={ref} width={320} height={240} className="w-full rounded-3xl bg-sky-50" role="img" aria-label={names[0]} />
      <div className="space-y-3">
        <Slider label={t("Temperature of water", "Suhu air")} value={temp} min={-20} max={130} unit=" °C" onChange={setTemp} />
        <p className="font-display text-3xl font-bold" style={{ color: ["#2563eb", "#1d4ed8", "#ea580c"][state] }}>{names[0]}</p>
        <Fb ok={null}>{names[1]}</Fb>
        <div className="flex flex-wrap gap-2">{[[-10, t("Freeze", "Beku")], [25, t("Room", "Bilik")], [100, t("Boil", "Didih")]].map(([v, l]) => <button key={l as string} type="button" className="btn btn-sm btn-ghost" onClick={() => setTemp(v as number)}>{l as string} ({v as number} °C)</button>)}</div>
        <p className="text-sm font-semibold text-ink/70">{t("At normal sea-level pressure, water freezes at 0 °C and boils at 100 °C. The particles are the same; their energy and movement change.", "Pada tekanan aras laut biasa, air membeku pada 0 °C dan mendidih pada 100 °C. Zarahnya sama; tenaga dan pergerakannya berubah.")}</p>
      </div>
    </div>
  );
}

/* ---------------- Colour mixing ---------------- */
const MIX: Record<string, [string, string, string]> = {
  "red": ["Red", "Merah", "#e53935"], "yellow": ["Yellow", "Kuning", "#fdd835"], "blue": ["Blue", "Biru", "#1e88e5"],
  "red+yellow": ["Orange", "Oren", "#fb8c00"], "blue+yellow": ["Green", "Hijau", "#43a047"], "blue+red": ["Purple", "Ungu", "#8e24aa"],
  "blue+red+yellow": ["Brown", "Coklat", "#6d4c41"],
};
const GOALS = ["blue+yellow", "red+yellow", "blue+red"];
export function ColourActivity() {
  const t = useT();
  const [sel, setSel] = useState<string[]>([]);
  const [g, setG] = useState(0);
  const key = [...sel].sort().join("+");
  const res = MIX[key];
  const goal = GOALS[g % 3];
  const done = key === goal;
  return (
    <div className="space-y-4">
      <p className="font-display text-xl font-bold">{t(`Mix paints to make ${MIX[goal][0].toLowerCase()}.`, `Campurkan cat untuk membuat warna ${MIX[goal][1].toLowerCase()}.`)}</p>
      <div className="flex flex-wrap items-center gap-4">
        {(["red", "yellow", "blue"] as const).map((c) => (
          <button key={c} type="button" aria-pressed={sel.includes(c)} onClick={() => setSel((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))} className={`grid h-24 w-24 place-items-center rounded-full text-sm font-extrabold text-white shadow-lg transition ${sel.includes(c) ? "scale-110 ring-4 ring-ink" : ""}`} style={{ background: MIX[c][2], color: c === "yellow" ? "#1b1340" : "#fff" }}>{t(MIX[c][0], MIX[c][1])}</button>
        ))}
        <span className="text-4xl font-bold" aria-hidden>→</span>
        <div className="grid h-28 w-28 place-items-center rounded-full border-4 border-white text-center font-display font-bold shadow-xl" style={{ background: res ? res[2] : "#fff", color: "#fff", textShadow: "0 1px 3px rgba(0,0,0,.5)" }} aria-live="polite">{res ? t(res[0], res[1]) : sel.length ? t("Mix of 2 same?", "?") : t("Pick paints", "Pilih cat")}</div>
      </div>
      <p className="text-sm font-semibold text-ink/70">{t("Red, yellow and blue are primary colours. Mixing two gives a secondary colour; mixing all three of these paints gives a muddy brown.", "Merah, kuning dan biru ialah warna primer. Campuran dua memberi warna sekunder; campuran ketiga-tiga cat ini memberi coklat keruh.")}</p>
      {done ? <Fb ok>{t(`Yes! ${key.split("+").map((c) => MIX[c][0]).join(" + ")} makes ${MIX[goal][0].toLowerCase()}.`, `Betul! ${key.split("+").map((c) => MIX[c][1]).join(" + ")} menjadi ${MIX[goal][1].toLowerCase()}.`)}</Fb> : sel.length >= 2 && <Fb ok={false}>{t("That makes a different colour. Which two primaries do you need?", "Itu menghasilkan warna lain. Dua warna primer mana yang diperlukan?")}</Fb>}
      <div className="flex gap-2"><button type="button" className="btn btn-sm btn-ghost" onClick={() => setSel([])}>{t("Clear paints", "Kosongkan cat")}</button>{done && <button type="button" className="btn btn-sm btn-primary" onClick={() => { setG((x) => x + 1); setSel([]); }}>{t("Next colour", "Warna seterusnya")}</button>}</div>
    </div>
  );
}

/* ---------------- Force and motion ---------------- */
export function ForceActivity() {
  const t = useT();
  const [mass, setMass] = useState(4);
  const [force, setForce] = useState(20);
  const [fric, setFric] = useState(4);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [goal, setGoal] = useState<boolean | null>(null);
  const raf = useRef(0);
  const net = Math.max(0, force - fric);
  const a = net / mass;
  useEffect(() => {
    if (!running) return;
    const t0 = performance.now() - time * 1000;
    const loop = (now: number) => { const s = (now - t0) / 1000; if (s >= 5) { setTime(5); setRunning(false); return; } setTime(s); raf.current = requestAnimationFrame(loop); };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  const v = a * time, d = 0.5 * a * time * time, ke = 0.5 * mass * v * v;
  const dMax = 0.5 * a * 25 || 1;
  const px = Math.min(1, d / Math.max(dMax, 1)) * 230;
  const reset = () => { setRunning(false); setTime(0); setGoal(null); };
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white p-3">
        <svg viewBox="0 0 320 110" className="w-full" role="img" aria-label={t("Trolley on a track", "Troli di atas landasan")}>
          <path d="M10 90 H310" stroke="#1b1340" strokeWidth="4" />
          <g transform={`translate(${20 + px},0)`}><rect x="0" y="48" width={30 + mass * 3} height="30" rx="6" fill="#ffb703" stroke="#1b1340" strokeWidth="3" /><circle cx="10" cy="82" r="8" fill="#1b1340" /><circle cx={20 + mass * 3} cy="82" r="8" fill="#1b1340" /><text x={(30 + mass * 3) / 2} y="68" textAnchor="middle" fontSize="12" fontWeight="800">{mass} kg</text>
            <path d={`M-4 62 H${-4 - Math.min(40, force)}`} stroke="#22c55e" strokeWidth="5" strokeLinecap="round" /><text x="-6" y="40" fontSize="10" textAnchor="end" fontWeight="800" fill="#16a34a">{force} N →</text>
            {fric > 0 && <text x={30 + mass * 3 + 6} y="40" fontSize="10" fontWeight="800" fill="#dc2626">← {fric} N</text>}</g>
        </svg>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label={t("Mass", "Jisim")} value={mass} min={1} max={10} unit=" kg" onChange={(x) => { setMass(x); reset(); }} />
        <Slider label={t("Pushing force", "Daya tolakan")} value={force} min={0} max={50} unit=" N" onChange={(x) => { setForce(x); reset(); }} />
        <Slider label={t("Friction", "Geseran")} value={fric} min={0} max={20} unit=" N" onChange={(x) => { setFric(x); reset(); }} />
      </div>
      <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-5">
        {[[t("Net force", "Daya bersih"), `${net} N`], [t("Acceleration", "Pecutan"), `${a.toFixed(2)} m/s²`], [t("Speed", "Laju"), `${v.toFixed(1)} m/s`], [t("Distance", "Jarak"), `${d.toFixed(1)} m`], [t("Kinetic energy", "Tenaga kinetik"), `${ke.toFixed(0)} J`]].map(([l, x]) => <div key={l} className="rounded-2xl bg-white p-2"><p className="text-xs font-bold text-ink/60">{l}</p><p className="font-display text-lg font-bold text-grape">{x}</p></div>)}
      </div>
      <p className="font-semibold text-ink/75">{t(`a = net force ÷ mass = ${net} ÷ ${mass} = ${a.toFixed(2)} m/s². ${force <= fric ? "The push is not bigger than friction, so the trolley stays still." : ""}`, `a = daya bersih ÷ jisim = ${net} ÷ ${mass} = ${a.toFixed(2)} m/s². ${force <= fric ? "Tolakan tidak melebihi geseran, jadi troli kekal diam." : ""}`)}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-sun" onClick={() => { setTime(0); setRunning(true); }}>▶ {t("Run 5 seconds", "Jalan 5 saat")}</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>{t("Reset", "Set semula")}</button>
        <button type="button" className="btn btn-primary" onClick={() => setGoal(Math.abs(a - 2) < 0.01)}>{t("Challenge: make a = 2 m/s²", "Cabaran: jadikan a = 2 m/s²")}</button>
      </div>
      {goal === true && <Fb ok>{t("Yes! For example 12 N net force on 6 kg gives exactly 2 m/s².", "Betul! Contohnya daya bersih 12 N pada 6 kg memberi tepat 2 m/s².")}</Fb>}
      {goal === false && <Fb ok={false}>{t(`Right now a = ${a.toFixed(2)} m/s². Adjust the net force (push − friction) or the mass until net ÷ mass = 2.`, `Sekarang a = ${a.toFixed(2)} m/s². Laraskan daya bersih (tolakan − geseran) atau jisim sehingga bersih ÷ jisim = 2.`)}</Fb>}
    </div>
  );
}

/* ---------------- Electric circuit ---------------- */
export function CircuitActivity() {
  const t = useT();
  const [V, setV] = useState(6);
  const [n, setN] = useState(2);
  const [par, setPar] = useState(false);
  const [on, setOn] = useState(true);
  const [ans, setAns] = useState<string | null>(null);
  const R = 3;
  const Rtot = par ? R / n : R * n;
  const I = on ? V / Rtot : 0;
  const Ib = on ? (par ? V / R : I) : 0;
  const P = Ib * Ib * R;
  const bright = Math.min(1, P / 12);
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white p-3">
        <svg viewBox="0 0 320 150" className="w-full" role="img" aria-label={t("Circuit diagram", "Gambar rajah litar")}>
          <rect x="30" y="30" width="260" height="90" rx="8" fill="none" stroke="#1b1340" strokeWidth="4" />
          <rect x="22" y="62" width="16" height="26" rx="3" fill="#ffc933" stroke="#1b1340" strokeWidth="3" /><text x="30" y="108" textAnchor="middle" fontSize="11" fontWeight="800" transform="rotate(-90 14 75)">{V} V</text>
          <path d={on ? "M130 30 H190" : "M130 30 L180 12"} stroke="#fff" strokeWidth="8" /><path d={on ? "M130 30 H190" : "M130 30 L182 10"} stroke="#1b1340" strokeWidth="4" strokeLinecap="round" /><text x="160" y="52" textAnchor="middle" fontSize="11" fontWeight="800">{on ? t("Switch ON", "Suis HIDUP") : t("Switch OFF", "Suis MATI")}</text>
          {Array.from({ length: n }, (_, i) => {
            const cx = par ? 90 + i * 55 : 70 + i * 60, cy = par ? 120 : 120;
            return <g key={i}>{par && i > 0 && <path d={`M${cx} 30 V120`} stroke="#1b1340" strokeWidth="4" />}<circle cx={cx} cy={par ? 75 : 120} r="15" fill={`rgba(255,220,60,${0.15 + bright * 0.85})`} stroke="#1b1340" strokeWidth="3" />{on && bright > 0.05 && <circle cx={cx} cy={par ? 75 : 120} r={20 + bright * 8} fill="none" stroke="#ffc933" strokeOpacity={bright} strokeWidth="3" />}{par && <rect x={cx - 3} y={0} width="0" height="0" />}</g>;
          })}
        </svg>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label={t("Battery voltage", "Voltan bateri")} value={V} min={1.5} max={12} step={1.5} unit=" V" onChange={(x) => { setV(x); setAns(null); }} />
        <Slider label={t("Number of bulbs", "Bilangan mentol")} value={n} min={1} max={4} onChange={(x) => { setN(x); setAns(null); }} />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={!par} className={`btn btn-sm ${!par ? "btn-primary" : "btn-ghost"}`} onClick={() => setPar(false)}>{t("Series", "Siri")}</button>
        <button type="button" aria-pressed={par} className={`btn btn-sm ${par ? "btn-primary" : "btn-ghost"}`} onClick={() => setPar(true)}>{t("Parallel", "Selari")}</button>
        <button type="button" aria-pressed={on} className="btn btn-sm btn-sun" onClick={() => setOn((x) => !x)}>{on ? t("Switch off", "Matikan suis") : t("Switch on", "Hidupkan suis")}</button>
      </div>
      <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
        {[[t("Each bulb", "Setiap mentol"), "3 Ω"], [t("Total resistance", "Jumlah rintangan"), `${Rtot.toFixed(2)} Ω`], [t("Current from battery", "Arus dari bateri"), `${I.toFixed(2)} A`], [t("Power in each bulb", "Kuasa setiap mentol"), `${P.toFixed(2)} W`]].map(([l, x]) => <div key={l} className="rounded-2xl bg-white p-2"><p className="text-xs font-bold text-ink/60">{l}</p><p className="font-display text-lg font-bold text-grape">{x}</p></div>)}
      </div>
      <p className="font-semibold text-ink/75">{t(`I = V ÷ R = ${V} ÷ ${Rtot.toFixed(2)} = ${(V / Rtot).toFixed(2)} A. Energy changes from chemical (battery) to electrical to light and heat in the bulbs.`, `I = V ÷ R = ${V} ÷ ${Rtot.toFixed(2)} = ${(V / Rtot).toFixed(2)} A. Tenaga bertukar daripada kimia (bateri) kepada elektrik kepada cahaya dan haba dalam mentol.`)}</p>
      <div className="rounded-2xl bg-sun/30 p-3">
        <p className="font-bold">{t("With 3 bulbs, which arrangement keeps each bulb brighter?", "Dengan 3 mentol, susunan mana memastikan setiap mentol lebih terang?")}</p>
        <div className="mt-2 flex gap-2">{["series", "parallel"].map((k) => <button key={k} type="button" className="btn btn-sm btn-ghost" onClick={() => setAns(k)}>{k === "series" ? t("Series", "Siri") : t("Parallel", "Selari")}</button>)}</div>
        {ans === "parallel" && <div className="mt-2"><Fb ok>{t("Yes. In parallel every bulb gets the full battery voltage, so each is as bright as a single bulb.", "Betul. Dalam selari setiap mentol mendapat voltan penuh bateri, jadi setiap satu seterang satu mentol tunggal.")}</Fb></div>}
        {ans === "series" && <div className="mt-2"><Fb ok={false}>{t("In series the voltage is shared between bulbs, so each is dimmer. Try both with 3 bulbs and compare the power.", "Dalam siri voltan dikongsi antara mentol, jadi setiap satu malap. Cuba kedua-duanya dengan 3 mentol dan banding kuasa.")}</Fb></div>}
      </div>
    </div>
  );
}

/* ---------------- Atom builder ---------------- */
const EL = ["", "Hydrogen", "Helium", "Lithium", "Beryllium", "Boron", "Carbon", "Nitrogen", "Oxygen", "Fluorine", "Neon"];
const EL_MS = ["", "Hidrogen", "Helium", "Litium", "Berilium", "Boron", "Karbon", "Nitrogen", "Oksigen", "Fluorin", "Neon"];
const SYM = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne"];
export function AtomActivity() {
  const t = useT();
  const [p, setP] = useState(6);
  const [nn, setNn] = useState(6);
  const [e, setE] = useState(6);
  const [res, setRes] = useState<boolean | null>(null);
  const charge = p - e;
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div className="rounded-3xl bg-white p-2"><Visual k={`atom:${p},${nn},${e}`} /></div>
      <div className="space-y-3">
        <Slider label={t("Protons (+)", "Proton (+)")} value={p} min={1} max={10} onChange={(v) => { setP(v); setRes(null); }} />
        <Slider label={t("Neutrons (no charge)", "Neutron (tiada cas)")} value={nn} min={0} max={12} onChange={(v) => { setNn(v); setRes(null); }} />
        <Slider label={t("Electrons (−)", "Elektron (−)")} value={e} min={0} max={10} onChange={(v) => { setE(v); setRes(null); }} />
        <div className="rounded-2xl bg-white p-3">
          <p className="font-display text-2xl font-bold text-grape">{t(EL[p], EL_MS[p])} ({SYM[p]}) · {t("mass number", "nombor jisim")} {p + nn}</p>
          <p className="font-semibold">{t("Charge", "Cas")}: {charge === 0 ? t("neutral atom", "atom neutral") : charge > 0 ? `+${charge} ${t("(positive ion)", "(ion positif)")}` : `${charge} ${t("(negative ion)", "(ion negatif)")}`}</p>
          <p className="mt-1 text-sm text-ink/70">{t("The number of protons decides which element it is. Changing neutrons makes a different isotope; changing electrons makes an ion.", "Bilangan proton menentukan unsur. Mengubah neutron menghasilkan isotop berbeza; mengubah elektron menghasilkan ion.")}</p>
        </div>
        <div className="rounded-2xl bg-sun/30 p-3">
          <p className="font-bold">{t("Challenge: build a neutral carbon-12 atom.", "Cabaran: bina atom karbon-12 neutral.")}</p>
          <button type="button" className="btn btn-sm btn-primary mt-2" onClick={() => setRes(p === 6 && p + nn === 12 && e === 6)}>{t("Check", "Semak")}</button>
          {res === true && <div className="mt-2"><Fb ok>{t("Yes: 6 protons, 6 neutrons and 6 electrons.", "Betul: 6 proton, 6 neutron dan 6 elektron.")}</Fb></div>}
          {res === false && <div className="mt-2"><Fb ok={false}>{t("Carbon has 6 protons. Carbon-12 has mass number 12, so 6 neutrons. A neutral atom has equal protons and electrons.", "Karbon mempunyai 6 proton. Karbon-12 bernombor jisim 12, jadi 6 neutron. Atom neutral mempunyai proton dan elektron sama banyak.")}</Fb></div>}
        </div>
      </div>
    </div>
  );
}
