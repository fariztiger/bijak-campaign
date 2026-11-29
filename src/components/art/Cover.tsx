"use client";
import { useId } from "react";
import { EDITIONS, LEVELS, pick, type Band, type Lang } from "@/data/meta";
import type { Product } from "@/data/catalogue";
import { MascotGroup } from "./Mascots";

const FONT = "Fredoka Variable, Nunito Variable, sans-serif";
const rnd = (seed: number) => {
  let s = seed * 9301 + 49297;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
};

const THEME: Record<Band, { stops: string[]; ink: string; stroke: string; pill: string; pillInk: string; sub: string }> = {
  kg: { stops: ["#ffd0ea", "#d6c4ff", "#a6f5ea"], ink: "#4b2a7b", stroke: "#fff", pill: "rgba(255,255,255,.92)", pillInk: "#6a3fc4", sub: "#5b3a99" },
  lp: { stops: ["#c8ecff", "#a595ff", "#ff9fd6"], ink: "#1f2a7d", stroke: "#fff", pill: "rgba(255,255,255,.9)", pillInk: "#4a36c8", sub: "#27327f" },
  up: { stops: ["#060a2c", "#2b1a88", "#0a63d6"], ink: "#ffffff", stroke: "#0a0f46", pill: "rgba(24,213,255,.18)", pillInk: "#a4efff", sub: "#cfe8ff" },
  ls: { stops: ["#09102e", "#123a73", "#12a9aa"], ink: "#ffffff", stroke: "#071029", pill: "rgba(55,224,200,.18)", pillInk: "#a7fff1", sub: "#d4fbf5" },
  us: { stops: ["#030617", "#0a1840", "#16346f"], ink: "#fff6d6", stroke: "#030617", pill: "rgba(255,201,51,.16)", pillInk: "#ffe08a", sub: "#f2e3b0" },
};

function Scene({ band, id, r }: { band: Band; id: string; r: () => number }) {
  const stars = Array.from({ length: 22 }, () => ({ x: r() * 600, y: 330 + r() * 340, s: 3 + r() * 6 }));
  if (band === "kg")
    return (
      <g>
        <g fill="#fff" opacity=".8"><ellipse cx="110" cy="360" rx="70" ry="22" /><ellipse cx="150" cy="350" rx="40" ry="20" /><ellipse cx="480" cy="390" rx="62" ry="20" /></g>
        {stars.slice(0, 12).map((s, i) => (<path key={i} className="twinkle" style={{ animationDelay: `${i * 0.2}s`, transformOrigin: `${s.x}px ${s.y}px` }} d={`M${s.x} ${s.y - s.s * 1.6} L${s.x + s.s * 0.5} ${s.y - s.s * 0.4} L${s.x + s.s * 1.6} ${s.y} L${s.x + s.s * 0.5} ${s.y + s.s * 0.4} L${s.x} ${s.y + s.s * 1.6} L${s.x - s.s * 0.5} ${s.y + s.s * 0.4} L${s.x - s.s * 1.6} ${s.y} L${s.x - s.s * 0.5} ${s.y - s.s * 0.4}Z`} fill={i % 2 ? "#ffe45c" : "#fff"} />))}
        <path d="M0 610 Q75 575 150 610 T300 610 T450 610 T600 610 V800 H0Z" fill={`url(#${id}w1)`} opacity=".75" />
        <path d="M0 650 Q75 622 150 650 T300 650 T450 650 T600 650 V800 H0Z" fill={`url(#${id}w2)`} />
        {Array.from({ length: 10 }, (_, i) => (<circle key={i} cx={30 + r() * 540} cy={440 + r() * 230} r={4 + r() * 9} fill="#fff" opacity=".45" stroke="#fff" />))}
      </g>
    );
  if (band === "lp")
    return (
      <g>
        <g fill="#fff" opacity=".38"><path d="M0 700 V600 H40 V560 L60 540 L80 560 V600 H130 V520 L155 490 L180 520 V600 H230 V570 H260 V600 H300 V500 L330 460 L360 500 V600 H420 V560 L445 530 L470 560 V600 H520 V580 H600 V700Z" /></g>
        {Array.from({ length: 7 }, (_, i) => { const x = 40 + i * 85 + r() * 20, h = 50 + r() * 70; return (<path key={i} d={`M${x} 690 L${x - 18} ${690 - h * 0.6} L${x} ${690 - h} L${x + 18} ${690 - h * 0.6}Z`} fill="#e3f7ff" stroke="#fff" strokeWidth="3" opacity=".85" strokeLinejoin="round" />); })}
        {stars.map((s, i) => (<circle key={i} className="twinkle" style={{ animationDelay: `${i * 0.15}s` }} cx={s.x} cy={s.y} r={s.s / 2.2} fill="#fff" />))}
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8">{[[90, 400], [510, 430], [60, 560]].map(([x, y], i) => (<path key={i} d={`M${x - 14} ${y} H${x + 14} M${x} ${y - 14} V${y + 14} M${x - 10} ${y - 10} L${x + 10} ${y + 10} M${x + 10} ${y - 10} L${x - 10} ${y + 10}`} />))}</g>
      </g>
    );
  if (band === "up")
    return (
      <g>
        <circle cx="500" cy="380" r="56" fill={`url(#${id}p)`} /><ellipse cx="500" cy="380" rx="92" ry="20" fill="none" stroke="#18d5ff" strokeWidth="5" transform="rotate(-20 500 380)" opacity=".85" />
        {stars.map((s, i) => (<circle key={i} className="twinkle" style={{ animationDelay: `${i * 0.2}s` }} cx={s.x} cy={s.y} r={s.s / 3} fill="#fff" />))}
        <g stroke="#18d5ff" strokeWidth="1.6" opacity=".4">{Array.from({ length: 9 }, (_, i) => (<path key={i} d={`M${300 + (i - 4) * 18} 640 L${300 + (i - 4) * 120} 692`} />))}{[640, 652, 668, 690].map((y) => (<path key={y} d={`M0 ${y} H600`} />))}</g>
        <g fill="#0b1558" opacity=".95">{[[20, 80], [70, 120], [130, 70], [470, 90], [520, 140], [560, 80]].map(([x, h], i) => (<rect key={i} x={x} y={640 - h} width="40" height={h + 52} rx="4" />))}</g>
        <g fill="#18d5ff" opacity=".8">{[[30, 580], [78, 560], [140, 590], [480, 570], [530, 540], [570, 590]].map(([x, y], i) => (<rect key={i} x={x} y={y} width="8" height="5" />))}</g>
      </g>
    );
  if (band === "ls")
    return (
      <g>
        <g fill="none" stroke="#37e0c8" strokeWidth="1.5" opacity=".22">
          {Array.from({ length: 6 }, (_, row) => Array.from({ length: 7 }, (_, col) => { const x = col * 90 + (row % 2) * 45, y = 340 + row * 52; return <path key={`${row}-${col}`} d={`M${x} ${y} l26 -15 l26 15 v30 l-26 15 l-26 -15z`} />; }))}
        </g>
        <circle cx="400" cy="520" r="150" fill="none" stroke="#37e0c8" strokeWidth="2" strokeDasharray="6 10" opacity=".6" className="spin-slow" style={{ transformOrigin: "400px 520px" }} />
        <circle cx="400" cy="520" r="120" fill="none" stroke="#ff4fa3" strokeWidth="2" opacity=".5" />
        <g fill="#0a1a44" opacity=".95">{[[0, 90], [50, 130], [110, 70], [440, 120], [500, 90], [550, 140]].map(([x, h], i) => (<rect key={i} x={x} y={690 - h} width="46" height={h} />))}</g>
        <path d="M0 690 H600" stroke="#ff4fa3" strokeWidth="3" opacity=".8" />
        {stars.slice(0, 14).map((s, i) => (<circle key={i} className="twinkle" style={{ animationDelay: `${i * 0.2}s` }} cx={s.x} cy={s.y} r={s.s / 3.4} fill="#a7fff1" />))}
      </g>
    );
  return (
    <g>
      <g fill="none" stroke="#ffc933" opacity=".4">{[170, 230, 290, 350].map((rr, i) => (<ellipse key={rr} cx="400" cy="520" rx={rr} ry={rr * 0.42} transform="rotate(-18 400 520)" strokeWidth={i === 1 ? 2.5 : 1.2} />))}</g>
      <g stroke="#ffc933" strokeWidth="1.2" opacity=".25">{Array.from({ length: 12 }, (_, i) => (<path key={i} d={`M0 ${340 + i * 30} H600`} />))}</g>
      <g stroke="#18d5ff" strokeWidth="2.5" fill="none" opacity=".7"><path d="M20 640 H120 L150 610 H260" /><path d="M580 600 H500 L470 640 H400" /><circle cx="262" cy="610" r="5" fill="#18d5ff" /><circle cx="398" cy="640" r="5" fill="#18d5ff" /></g>
      {stars.map((s, i) => (<circle key={i} className="twinkle" style={{ animationDelay: `${i * 0.2}s` }} cx={s.x} cy={s.y} r={s.s / 3.5} fill="#ffe9a8" />))}
      <path d="M0 690 H600 V800 H0Z" fill="#030617" opacity=".55" />
    </g>
  );
}

const Tile = ({ x, y, t, c, rot = 0, ink = "#2b1b57" }: { x: number; y: number; t: string; c: string; rot?: number; ink?: string }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x="-30" y="-30" width="60" height="60" rx="14" fill={c} stroke="#fff" strokeWidth="4" />
    <text y="14" textAnchor="middle" fontSize="40" fontWeight="800" fill={ink} fontFamily={FONT}>{t}</text>
  </g>
);

function Motif({ k, gold }: { k: string; gold: boolean }) {
  const A = gold ? "#ffc933" : "#ffb703", B = gold ? "#18d5ff" : "#ff4fa3", C = gold ? "#e7ecff" : "#12c9b8";
  const ax = <g stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M-70 60 H70 M-60 70 V-60" /></g>;
  switch (k) {
    case "numbers": return <g><Tile x={-50} y={20} t="1" c="#ff7ac2" rot={-12} /><Tile x={10} y={-10} t="2" c="#ffe45c" rot={6} /><Tile x={60} y={40} t="3" c="#5ee6d8" rot={-5} /></g>;
    case "plusminus": return <g><circle cx="-30" cy="0" r="50" fill={B} stroke="#fff" strokeWidth="5" /><text x="-30" y="22" textAnchor="middle" fontSize="70" fontWeight="800" fill="#fff" fontFamily={FONT}>+</text><circle cx="50" cy="45" r="34" fill={A} stroke="#fff" strokeWidth="5" /><text x="50" y="66" textAnchor="middle" fontSize="60" fontWeight="800" fill="#2b1b57" fontFamily={FONT}>−</text></g>;
    case "blocks": return <g>{[0, 1, 2, 3].map((i) => (<g key={i}><rect x={-70 + i * 22} y={-60} width="18" height="120" rx="4" fill="#5ee6d8" stroke="#fff" strokeWidth="3" />{Array.from({ length: 9 }, (_, j) => (<path key={j} d={`M${-70 + i * 22} ${-48 + j * 12} h18`} stroke="#fff" strokeWidth="1.5" />))}</g>))}{[0, 1, 2].map((i) => (<rect key={i} x={30} y={20 + i * 22} width="20" height="20" rx="4" fill="#ff7ac2" stroke="#fff" strokeWidth="3" />))}</g>;
    case "times": return <g><circle r="52" fill={B} stroke="#fff" strokeWidth="5" /><text y="24" textAnchor="middle" fontSize="76" fontWeight="800" fill="#fff" fontFamily={FONT}>×</text>{[0, 1, 2].map((i) => [0, 1, 2].map((j) => (<circle key={`${i}${j}`} cx={-30 + j * 30} cy={78 + i * 0} r="0" />)))}<g fill={A} stroke="#fff" strokeWidth="2">{[0, 1, 2].flatMap((i) => [0, 1, 2, 3].map((j) => (<circle key={`${i}-${j}`} cx={-45 + j * 30} cy={72 + i * 0 + i * 0} r="0" />)))}</g></g>;
    case "fraction": return <g><circle r="64" fill="#fff" stroke="#fff" strokeWidth="4" /><path d="M0 0 L0 -60 A60 60 0 1 1 -60 0Z" fill={B} /><path d="M0 0 L-60 0 A60 60 0 0 1 0 -60Z" fill="#fff" stroke={A} strokeWidth="3" /><path d="M0 0 V-62 M0 0 H62 M0 0 V62 M0 0 H-62" stroke="#fff" strokeWidth="3" /><text x="62" y="-48" fontSize="34" fontWeight="800" fill={A} stroke="#2b1b57" strokeWidth="1" fontFamily={FONT}>¾</text></g>;
    case "decimal": return <g><Tile x={-30} y={-20} t="0.5" c="#ffe45c" rot={-6} /><rect x="-80" y="30" width="160" height="30" rx="6" fill="#fff" stroke={A} strokeWidth="3" />{Array.from({ length: 11 }, (_, i) => (<path key={i} d={`M${-72 + i * 14.4} 30 v${i % 5 === 0 ? 16 : 9}`} stroke="#2b1b57" strokeWidth="2" />))}</g>;
    case "percent": return <g><circle r="58" fill={A} stroke="#fff" strokeWidth="5" /><text y="24" textAnchor="middle" fontSize="72" fontWeight="800" fill="#2b1b57" fontFamily={FONT}>%</text><rect x="20" y="50" width="86" height="34" rx="17" fill={B} stroke="#fff" strokeWidth="3" /><text x="63" y="74" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff" fontFamily={FONT}>−15%</text></g>;
    case "ratio": return <g>{[0, 1].map((i) => (<rect key={i} x={-70 + i * 32} y={20 - i * 8} width="26" height={50 + i * 8} rx="6" fill={A} stroke="#fff" strokeWidth="3" />))}{[0, 1, 2].map((i) => (<rect key={i} x={0 + i * 28} y={0} width="24" height="70" rx="6" fill="#18d5ff" stroke="#fff" strokeWidth="3" />))}<text x="0" y="-18" textAnchor="middle" fontSize="44" fontWeight="800" fill="#fff" stroke="#2b1b57" strokeWidth="1" fontFamily={FONT}>2 : 3</text></g>;
    case "algebra": return <g><text x="-10" y="30" textAnchor="middle" fontSize="110" fontWeight="800" fill={B} stroke="#fff" strokeWidth="6" paintOrder="stroke" fontFamily={FONT}>x</text><path d="M-60 70 H70 M5 70 V50 M-50 50 H55" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><text x="62" y="-28" fontSize="34" fontWeight="800" fill={A} fontFamily={FONT}>= 4</text></g>;
    case "graph": return <g>{ax}<path d="M-60 50 L-20 20 L10 30 L60 -40" stroke={A} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />{[[-60, 50], [-20, 20], [10, 30], [60, -40]].map(([x, y], i) => (<circle key={i} cx={x} cy={y} r="7" fill={B} stroke="#fff" strokeWidth="3" />))}</g>;
    case "coins": return <g>{[0, 1, 2, 3].map((i) => (<ellipse key={i} cx="-20" cy={56 - i * 16} rx="46" ry="14" fill={A} stroke="#fff" strokeWidth="3" />))}<ellipse cx="-20" cy="-8" rx="46" ry="14" fill="#ffe08a" stroke="#fff" strokeWidth="3" /><text x="-20" y="-1" textAnchor="middle" fontSize="18" fontWeight="800" fill="#7a5300" fontFamily={FONT}>RM</text><path d="M40 40 L50 10 L66 -10 L80 -40" stroke={B} strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M64 -44 L84 -48 L80 -28Z" fill={B} /></g>;
    case "parabola": return <g>{ax}<path d="M-60 -50 Q0 140 60 -50" stroke={A} strokeWidth="6" fill="none" strokeLinecap="round" /><circle cx="-33" cy="60" r="6" fill={B} stroke="#fff" strokeWidth="2.5" /><circle cx="33" cy="60" r="6" fill={B} stroke="#fff" strokeWidth="2.5" /></g>;
    case "matrix": return <g><path d="M-60 -50 H-72 V60 H-60 M60 -50 H72 V60 H60" stroke={A} strokeWidth="6" fill="none" strokeLinecap="round" />{[["1", -30, -10], ["2", 30, -10], ["3", -30, 40], ["4", 30, 40]].map(([t, x, y]) => (<text key={t as string} x={x as number} y={y as number} textAnchor="middle" fontSize="48" fontWeight="800" fill="#fff" fontFamily={FONT}>{t}</text>))}</g>;
    case "sprout": return <g><path d="M-44 40 H44 L34 86 H-34Z" fill="#ff9d5c" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><path d="M0 40 Q0 0 0 -30" stroke="#2fb85f" strokeWidth="8" strokeLinecap="round" fill="none" /><path d="M0 -10 Q-50 -20 -52 -64 Q-8 -56 0 -10Z" fill="#59d97b" stroke="#fff" strokeWidth="3" /><path d="M0 -26 Q46 -30 52 -74 Q8 -68 0 -26Z" fill="#7be89a" stroke="#fff" strokeWidth="3" /></g>;
    case "boat": return <g><path d="M-80 50 Q-50 30 -20 50 T40 50 T100 50 V90 H-80Z" fill="#5ec9ff" opacity=".9" /><path d="M-40 30 H50 L36 56 H-26Z" fill="#ff7ac2" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><path d="M5 26 V-60 L50 20Z" fill="#fff" stroke="#6a3fc4" strokeWidth="3" /><path d="M-4 26 V-50 L-40 20Z" fill="#ffe45c" stroke="#6a3fc4" strokeWidth="3" /></g>;
    case "eye": return <g><path d="M-80 10 Q0 -70 80 10 Q0 90 -80 10Z" fill="#fff" stroke="#2b1b57" strokeWidth="5" /><circle cx="0" cy="10" r="30" fill="#6a3fc4" /><circle cx="0" cy="10" r="14" fill="#1b1340" /><circle cx="9" cy="2" r="7" fill="#fff" /><path d="M-60 -22 L-70 -44 M-30 -40 L-34 -62 M0 -48 V-72 M30 -40 L34 -62 M60 -22 L70 -44" stroke="#2b1b57" strokeWidth="5" strokeLinecap="round" /></g>;
    case "flower": return <g><path d="M0 20 V90" stroke="#2fb85f" strokeWidth="8" strokeLinecap="round" /><path d="M0 70 Q-44 60 -50 30 Q-8 36 0 70Z" fill="#59d97b" stroke="#fff" strokeWidth="3" />{Array.from({ length: 6 }, (_, i) => (<ellipse key={i} cx="0" cy="-28" rx="18" ry="30" fill={i % 2 ? "#ff7ac2" : "#ffa7d6"} stroke="#fff" strokeWidth="3" transform={`rotate(${i * 60} 0 -4)`} />))}<circle cx="0" cy="-4" r="16" fill="#ffe45c" stroke="#fff" strokeWidth="3" /></g>;
    case "magnet": return <g><path d="M-52 -50 V20 A52 52 0 0 0 52 20 V-50" stroke="#e53e5a" strokeWidth="28" fill="none" /><rect x="-66" y="-62" width="28" height="38" fill="#fff" /><rect x="38" y="-62" width="28" height="38" fill="#fff" /><text x="-52" y="-72" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff" fontFamily={FONT}>N</text><text x="52" y="-72" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff" fontFamily={FONT}>S</text><path d="M-40 -90 Q0 -130 40 -90" stroke="#fff" strokeWidth="3" strokeDasharray="6 6" fill="none" /></g>;
    case "planet": return <g><circle r="50" fill="#ff9d5c" stroke="#fff" strokeWidth="4" /><path d="M-40 -14 Q0 -4 40 -22 M-48 12 Q0 26 46 6" stroke="#ffd29c" strokeWidth="8" fill="none" /><ellipse rx="86" ry="18" fill="none" stroke="#ffe45c" strokeWidth="6" transform="rotate(-20)" opacity=".95" /><circle cx="70" cy="-52" r="12" fill="#e9ecff" stroke="#fff" strokeWidth="3" /></g>;
    case "ramp": return <g><path d="M-80 70 L70 70 L70 -20Z" fill="#ffb703" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><circle cx="22" cy="12" r="16" fill="#ff4fa3" stroke="#fff" strokeWidth="3" /><path d="M-60 90 H60" stroke="#fff" strokeWidth="4" /><path d="M20 -50 L60 -50" stroke="#18d5ff" strokeWidth="6" strokeLinecap="round" /><path d="M56 -62 L76 -50 L56 -38Z" fill="#18d5ff" /></g>;
    case "bulb": return <g><circle cx="0" cy="-10" r="46" fill="#ffe45c" stroke="#fff" strokeWidth="5" /><rect x="-20" y="32" width="40" height="30" rx="6" fill="#cfd5e8" stroke="#fff" strokeWidth="3" /><path d="M-12 -4 L0 20 L12 -4" stroke="#ff9d00" strokeWidth="4" fill="none" /><g stroke="#ffe45c" strokeWidth="5" strokeLinecap="round"><path d="M0 -76 V-92 M-54 -50 L-66 -60 M54 -50 L66 -60 M-66 -10 H-84 M66 -10 H84" /></g></g>;
    case "cell": return <g><ellipse rx="82" ry="62" fill="#c8f7e8" stroke="#fff" strokeWidth="5" /><ellipse rx="82" ry="62" fill="none" stroke="#18c9a0" strokeWidth="3" transform="scale(.9)" /><circle cx="-8" cy="-4" r="26" fill="#a78bfa" stroke="#fff" strokeWidth="4" /><circle cx="-4" cy="-8" r="9" fill="#6d4ae0" />{[[40, 22], [-48, 28], [38, -34]].map(([x, y], i) => (<ellipse key={i} cx={x} cy={y} rx="12" ry="7" fill="#ffb703" stroke="#fff" strokeWidth="2.5" />))}</g>;
    case "speed": return <g><path d="M-76 50 A76 76 0 0 1 76 50" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" /><path d="M-76 50 A76 76 0 0 1 -30 -18" stroke="#2fd48a" strokeWidth="14" fill="none" strokeLinecap="round" /><path d="M-30 -18 A76 76 0 0 1 30 -18" stroke="#ffc933" strokeWidth="14" fill="none" /><path d="M30 -18 A76 76 0 0 1 76 50" stroke="#ff4f6a" strokeWidth="14" fill="none" strokeLinecap="round" /><path d="M0 50 L36 -22" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><circle cy="50" r="12" fill="#18d5ff" stroke="#fff" strokeWidth="3" /></g>;
    case "solar": return <g><circle cx="-50" cy="-48" r="26" fill="#ffe45c" stroke="#fff" strokeWidth="3" /><path d="M-50 -84 V-96 M-86 -48 H-98 M-76 -74 L-84 -82" stroke="#ffe45c" strokeWidth="5" strokeLinecap="round" /><path d="M-60 10 L70 10 L90 70 L-80 70Z" fill="#1d3f9a" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><path d="M-26 10 L-34 70 M18 10 L22 70 M-70 40 H80" stroke="#8fb5ff" strokeWidth="2.5" /></g>;
    case "atom": return <g><g fill="none" stroke={C} strokeWidth="4"><ellipse rx="80" ry="26" /><ellipse rx="80" ry="26" transform="rotate(60)" /><ellipse rx="80" ry="26" transform="rotate(-60)" /></g><circle r="18" fill={A} stroke="#fff" strokeWidth="3" /><circle cx="80" r="8" fill={B} /><circle cx="-40" cy="-69" r="8" fill={B} /><circle cx="-40" cy="69" r="8" fill={B} /></g>;
    case "wind": return <g><path d="M-6 0 L6 0 L12 96 L-12 96Z" fill="#e7ecff" stroke="#fff" strokeWidth="3" /><g transform="translate(0,-4)">{[0, 120, 240].map((a) => (<path key={a} d="M0 0 Q-10 -40 0 -86 Q10 -40 0 0Z" fill="#fff" stroke="#9fb4e8" strokeWidth="2.5" transform={`rotate(${a})`} />))}<circle r="9" fill={A} stroke="#fff" strokeWidth="3" /></g></g>;
    default: return null;
  }
}

export function BookCover({ product, lang = "en", className = "", viewBox = "0 0 600 800", title }: { product: Product; lang?: Lang; className?: string; viewBox?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const band = product.band;
  const th = THEME[band];
  const ed = EDITIONS[product.edition];
  const gold = band === "us";
  const r = rnd(product.release + 7);
  const level = pick(LEVELS[product.level].label, lang);
  const edName = pick(ed.name, lang);
  const streamWord = product.stream === "math" ? "Math" : "Sains";
  const streamColor = product.stream === "math" ? "#ffb703" : "#22d3a6";
  const syms = product.stream === "math" ? ["+", "−", "×", "÷", "=", "π", "%", "√", "7", "∑"] : ["●", "✦", "○", "✧"];
  const floaters = Array.from({ length: 9 }, (_, i) => ({ x: 24 + r() * 552, y: 350 + r() * 320, s: 22 + r() * 26, t: syms[i % syms.length], d: i * 0.4 }));
  const mascotScale = product.mascot === "guardians" ? 1.75 : 1.5;
  const pillW = Math.max(240, level.length * 22 + 70);
  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label={title ?? `${streamWord} ${level} ${edName}`} preserveAspectRatio="xMidYMid slice" style={{ display: "block", width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id={`${uid}bg`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor={th.stops[0]} /><stop offset=".55" stopColor={th.stops[1]} /><stop offset="1" stopColor={th.stops[2]} />
        </linearGradient>
        <linearGradient id={`${uid}w1`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ff3e6" /><stop offset="1" stopColor="#35c9d8" /></linearGradient>
        <linearGradient id={`${uid}w2`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fd7cc" /><stop offset="1" stopColor="#1493b8" /></linearGradient>
        <radialGradient id={`${uid}p`} cx=".35" cy=".3"><stop offset="0" stopColor="#c7a6ff" /><stop offset="1" stopColor="#5a2fd0" /></radialGradient>
        <linearGradient id={`${uid}rb`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={ed.c1} /><stop offset="1" stopColor={ed.c2} /></linearGradient>
        <radialGradient id={`${uid}glow`} cx=".5" cy=".5"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="600" height="800" fill={`url(#${uid}bg)`} />
      <circle cx="400" cy="520" r="230" fill={`url(#${uid}glow)`} />
      <Scene band={band} id={uid} r={r} />
      {floaters.map((f, i) => (
        <text key={i} x={f.x} y={f.y} fontSize={f.s} fontWeight="800" fontFamily={FONT} fill={band === "kg" || band === "lp" ? "#fff" : "#a4efff"} opacity=".5" className="float-b" style={{ animationDelay: `${f.d}s`, transformOrigin: `${f.x}px ${f.y}px` }}>{f.t}</text>
      ))}
      {/* brand */}
      <g transform="translate(40,44)">
        <circle r="17" fill="#ffc933" stroke="#fff" strokeWidth="3" /><text y="7" textAnchor="middle" fontSize="20" fontWeight="800" fill="#2b1b57" fontFamily={FONT}>B</text>
        <text x="28" y="6" fontSize="19" fontWeight="700" fill={th.ink} letterSpacing="3" fontFamily={FONT}>BIJAK PRODUCTION</text>
      </g>
      {/* title */}
      <g fontFamily={FONT} fontWeight="700" textAnchor="middle" strokeLinejoin="round" paintOrder="stroke">
        <text x="300" y="172" fontSize="92" fill={th.ink} stroke={th.stroke} strokeWidth="10" letterSpacing="2">BIJAK</text>
        <text x="300" y="256" fontSize="88" fill={streamColor} stroke={band === "kg" || band === "lp" ? "#fff" : "#071029"} strokeWidth="10">{streamWord}</text>
      </g>
      <g>
        <rect x={300 - pillW / 2} y="276" width={pillW} height="54" rx="27" fill={th.pill} stroke={th.pillInk} strokeWidth="2.5" />
        <text x="300" y="314" textAnchor="middle" fontSize="34" fontWeight="700" fill={th.pillInk} fontFamily={FONT}>{level}</text>
      </g>
      {/* art */}
      <g transform="translate(142,540) scale(1.15)" style={{ filter: "drop-shadow(0 8px 10px rgba(0,0,0,.25))" }}><Motif k={product.motif} gold={gold} /></g>
      <g className="float-a" style={{ transformOrigin: "400px 520px", filter: "drop-shadow(0 10px 12px rgba(0,0,0,.28))" }}>
        <MascotGroup k={product.mascot} x={410} y={520} s={mascotScale} />
      </g>
      {/* edition ribbon */}
      <rect x="24" y="690" width="552" height="68" rx="34" fill={`url(#${uid}rb)`} stroke="#fff" strokeWidth="3.5" />
      <text x="300" y="733" textAnchor="middle" fontSize={edName.length > 24 ? 27 : 31} fontWeight="700" fill={ed.text} fontFamily={FONT}>{edName}</text>
      <text x="300" y="786" textAnchor="middle" fontSize="15" fontWeight="700" fill={th.sub} fontFamily={FONT} letterSpacing=".6">Learn Smarter. Think Deeper. Build the Future.</text>
      {/* spine shading */}
      <rect width="22" height="800" fill="#000" opacity=".16" /><rect x="22" width="3" height="800" fill="#fff" opacity=".3" />
    </svg>
  );
}
