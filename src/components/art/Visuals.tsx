import type { ReactNode } from "react";

const F = "Fredoka Variable, Nunito Variable, sans-serif";
const INK = "#1b1340";
const R = "#ff4f7b", B = "#3b82f6", G = "#22c55e", Y = "#ffc933", P = "#8b5cf6", T = "#12c9b8";

const Txt = ({ x, y, t, s = 14, c = INK, a = "middle", w = 700 }: { x: number; y: number; t: string; s?: number; c?: string; a?: "start" | "middle" | "end"; w?: number }) => (
  <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={w} fontFamily={F}>{t}</text>
);
const Arrow = ({ x1, y1, x2, y2, c = INK, w = 4 }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number) => x2 - 10 * Math.cos(a + d), hy = (d: number) => y2 - 10 * Math.sin(a + d);
  return (<g><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={c} strokeWidth={w} strokeLinecap="round" /><path d={`M${x2} ${y2} L${hx(0.5)} ${hy(0.5)} L${hx(-0.5)} ${hy(-0.5)}Z`} fill={c} /></g>);
};

function Dots({ a, b }: { a: number; b: number }) {
  const n = a + b;
  if (n <= 10) {
    return (
      <g>
        {Array.from({ length: 10 }, (_, i) => {
          const x = 50 + (i % 5) * 40, y = 50 + Math.floor(i / 5) * 40;
          return (<g key={i}><rect x={x - 18} y={y - 18} width="36" height="36" rx="6" fill="#fff" stroke="#c9c2e6" strokeWidth="2" />{i < n && <circle cx={x} cy={y} r="13" fill={i < a ? R : B} />}</g>);
        })}
        <Txt x={285} y={74} t={`${a} + ${b} = ${n}`} s={26} a="end" />
        <Txt x={285} y={104} t={n === 10 ? "Ten-frame full!" : `${10 - n} empty`} s={14} c="#6b6490" a="end" />
      </g>
    );
  }
  return <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={30 + (i % 10) * 26} cy={60 + Math.floor(i / 10) * 30} r="10" fill={i < a ? R : B} />)}</g>;
}

function Pie({ n, d, cx = 150, cy = 90, r = 70 }: { n: number; d: number; cx?: number; cy?: number; r?: number }) {
  const slices = Array.from({ length: d }, (_, i) => {
    const a0 = (i / d) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / d) * Math.PI * 2 - Math.PI / 2;
    const p = (a: number) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
    return <path key={i} d={`M${cx} ${cy} L${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}Z`} fill={i < n ? Y : "#fff"} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />;
  });
  return <g>{slices}<Txt x={cx + r + 20} y={cy + 8} t={`${n}/${d}`} s={30} a="start" /></g>;
}

function Grid100({ n }: { n: number }) {
  return (
    <g>
      {Array.from({ length: 100 }, (_, i) => (<rect key={i} x={30 + (i % 10) * 15} y={14 + Math.floor(i / 10) * 15} width="13" height="13" rx="2" fill={i < n ? T : "#fff"} stroke="#c9c2e6" strokeWidth="1.2" />))}
      <Txt x={230} y={86} t={`${n}%`} s={40} />
      <Txt x={230} y={112} t={`${n} out of 100`} s={14} c="#6b6490" />
    </g>
  );
}

function Circuit({ kind }: { kind: string }) {
  const bulb = (x: number, y: number, k: number) => (<g key={k}><circle cx={x} cy={y} r="14" fill="#fff6bf" stroke={INK} strokeWidth="3" /><path d={`M${x - 6} ${y + 4} L${x} ${y - 5} L${x + 6} ${y + 4}`} stroke="#ff9d00" strokeWidth="2.5" fill="none" /></g>);
  const wire = { stroke: INK, strokeWidth: 4, fill: "none", strokeLinejoin: "round" as const };
  const battery = (<g><rect x="40" y="76" width="22" height="36" rx="4" fill={Y} stroke={INK} strokeWidth="3" /><Txt x={51} y={98} t="+" s={18} /><Txt x={51} y={134} t="Battery" s={12} c="#6b6490" /></g>);
  if (kind === "parallel")
    return (
      <g>
        <path d="M51 76 V30 H120 M120 30 H250 V150 H120 M120 30 V150 M51 112 V150 H120" {...wire} />
        <path d="M120 70 H250" {...wire} /><path d="M120 110 H250" {...wire} />
        {bulb(185, 30, 1)}{bulb(185, 70, 2)}{bulb(185, 110, 3)}
        {battery}
        <Txt x={285} y={74} t="Parallel" s={14} a="end" /><Txt x={285} y={94} t="3 paths" s={12} c="#6b6490" a="end" />
      </g>
    );
  return (
    <g>
      <path d="M51 76 V30 H250 V150 H51 V112" {...wire} />
      {bulb(120, 30, 1)}{bulb(190, 30, 2)}
      <rect x="214" y="136" width="22" height="28" fill="#fff" />
      {battery}
      <Txt x={150} y={96} t="One path" s={14} c="#6b6490" /><Txt x={150} y={116} t="Series" s={14} />
    </g>
  );
}

function Atom({ p, n, e }: { p: number; n: number; e: number }) {
  const nuc = Array.from({ length: p + n }, (_, i) => { const a = i * 2.4, rr = 5 + 4.3 * Math.sqrt(i); return <circle key={i} cx={150 + rr * Math.cos(a)} cy={90 + rr * Math.sin(a)} r="6.5" fill={i < p ? R : "#94a3b8"} stroke="#fff" strokeWidth="1.4" />; });
  const inner = Math.min(2, e), outer = Math.max(0, e - 2);
  return (
    <g>
      <ellipse cx="150" cy="90" rx="30" ry="30" fill="none" stroke="#c9c2e6" strokeWidth="2" />
      <ellipse cx="150" cy="90" rx="62" ry="62" fill="none" stroke="#c9c2e6" strokeWidth="2" />
      {nuc}
      {Array.from({ length: inner }, (_, i) => <circle key={`i${i}`} cx={150 + 30 * Math.cos(i * Math.PI)} cy={90 + 30 * Math.sin(i * Math.PI)} r="5" fill={B} />)}
      {Array.from({ length: outer }, (_, i) => <circle key={`o${i}`} cx={150 + 62 * Math.cos((i / outer) * Math.PI * 2 + 0.5)} cy={90 + 62 * Math.sin((i / outer) * Math.PI * 2 + 0.5)} r="5" fill={B} />)}
      <circle cx="240" cy="40" r="6" fill={R} /><Txt x={250} y={44} t="proton" s={11} a="start" />
      <circle cx="240" cy="60" r="6" fill="#94a3b8" /><Txt x={250} y={64} t="neutron" s={11} a="start" />
      <circle cx="240" cy="80" r="5" fill={B} /><Txt x={250} y={84} t="electron" s={11} a="start" />
    </g>
  );
}

export function Visual({ k, className = "" }: { k: string; className?: string }) {
  const ix = k.indexOf(":");
  const name = ix < 0 ? k : k.slice(0, ix);
  const arg = ix < 0 ? "" : k.slice(ix + 1);
  let body: ReactNode = null;
  switch (name) {
    case "dots": { const [a, b] = arg.split(",").map(Number); body = <Dots a={a} b={b} />; break; }
    case "pattern":
      body = (<g>{["R", "B", "R", "B", "R"].map((c, i) => (<circle key={i} cx={40 + i * 48} cy="90" r="19" fill={c === "R" ? R : B} stroke="#fff" strokeWidth="3" />))}<circle cx={40 + 5 * 48} cy="90" r="19" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="5 5" /><Txt x={40 + 5 * 48} y={98} t="?" s={26} /></g>);
      break;
    case "blocks": { const [t, o] = arg.split(",").map(Number); body = (<g>{Array.from({ length: t }, (_, i) => (<g key={i}><rect x={30 + i * 30} y="30" width="24" height="120" rx="3" fill={T} stroke="#0a8a7e" strokeWidth="2" />{Array.from({ length: 9 }, (_, j) => <path key={j} d={`M${30 + i * 30} ${42 + j * 12} h24`} stroke="#fff" strokeWidth="1.5" />)}</g>))}{Array.from({ length: o }, (_, i) => <rect key={i} x={190 + (i % 2) * 28} y={30 + Math.floor(i / 2) * 28} width="24" height="24" rx="3" fill={R} stroke="#b02a50" strokeWidth="2" />)}<Txt x={30 + (t * 30) / 2} y={172} t={`${t} tens`} s={13} /><Txt x={204} y={172} t={`${o} ones`} s={13} /><Txt x={285} y={100} t={`${t * 10 + o}`} s={34} a="end" /></g>); break; }
    case "array": { const [r, c] = arg.split("x").map(Number); const s = Math.min(30, 150 / Math.max(r, c)); body = (<g>{Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => <circle key={`${i}-${j}`} cx={40 + j * (s + 6)} cy={30 + i * (s + 6)} r={s / 2.2} fill={i % 2 ? Y : R} />))}<Txt x={290} y={86} t={`${r} × ${c} = ${r * c}`} s={26} a="end" /><Txt x={290} y={110} t={`${r} rows of ${c}`} s={13} c="#6b6490" a="end" /></g>); break; }
    case "pie": { const [n, d] = arg.split("/").map(Number); body = <Pie n={n} d={d} />; break; }
    case "strips":
      body = (<g>{[["1", 1, 1], ["1/2", 2, 1], ["1/4", 4, 1]].map(([lab, parts, shade], row) => (<g key={lab as string}><Txt x={34} y={50 + (row as number) * 50} t={lab as string} s={18} />{Array.from({ length: parts as number }, (_, i) => <rect key={i} x={60 + i * (220 / (parts as number))} y={30 + (row as number) * 50} width={220 / (parts as number)} height="30" fill={i < (shade as number) ? Y : "#fff"} stroke={INK} strokeWidth="2.5" />)}</g>))}</g>);
      break;
    case "tenths": { const n = Number(arg); body = (<g>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={30 + i * 24} y="60" width="24" height="50" fill={i < n ? Y : "#fff"} stroke={INK} strokeWidth="2.5" />)}<Txt x={150} y={140} t={`0.${n} = ${n}/10`} s={24} /></g>); break; }
    case "percent": body = <Grid100 n={Number(arg)} />; break;
    case "ratio": { const [a, b] = arg.split(":").map(Number); body = (<g><Txt x={30} y={52} t="Rice" s={14} a="start" /><Txt x={30} y={112} t="Water" s={14} a="start" />{Array.from({ length: a }, (_, i) => <rect key={i} x={90 + i * 34} y="30" width="28" height="30" rx="5" fill={Y} stroke={INK} strokeWidth="2.5" />)}{Array.from({ length: b }, (_, i) => <rect key={i} x={90 + i * 34} y="90" width="28" height="30" rx="5" fill={B} stroke={INK} strokeWidth="2.5" />)}<Txt x={150} y={160} t={`${a} : ${b}`} s={26} /></g>); break; }
    case "balance":
      body = (<g><path d="M150 40 V150 M100 150 H200" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M50 52 H250" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M50 52 V84 M250 52 V84" stroke={INK} strokeWidth="3" /><path d="M20 84 H80 Q50 112 20 84Z M220 84 H280 Q250 112 220 84Z" fill={Y} stroke={INK} strokeWidth="3" /><Txt x={50} y={76} t="2x + 3" s={18} /><Txt x={250} y={76} t="11" s={20} /><Txt x={150} y={30} t="balanced when x = 4" s={13} c="#6b6490" /></g>);
      break;
    case "flow":
      body = (<g>{[["Start", 20, 20], ["Compare A and B", 110, 20], ["Keep the larger", 200, 20], ["Compare with C", 200, 95], ["Larger is the answer", 100, 95]].map(([t, x, y], i) => (<g key={i}><rect x={x as number} y={y as number} width="82" height="44" rx={i === 0 ? 22 : 8} fill={i === 4 ? Y : "#fff"} stroke={INK} strokeWidth="2.5" /><foreignObject x={x as number} y={y as number} width="82" height="44"><div style={{ fontFamily: F, fontSize: 11, fontWeight: 700, textAlign: "center", height: 44, display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1.1, padding: 3, color: INK }}>{t}</div></foreignObject></g>))}<Arrow x1={102} y1={42} x2={110} y2={42} /><Arrow x1={192} y1={42} x2={200} y2={42} /><Arrow x1={241} y1={64} x2={241} y2={95} /><Arrow x1={200} y1={117} x2={182} y2={117} /></g>);
      break;
    case "seq":
      body = (<g>{[2, 5, 8, 11].map((v, i) => (<g key={v}><rect x={20 + i * 70} y="70" width="52" height="52" rx="12" fill={i === 3 ? Y : "#fff"} stroke={INK} strokeWidth="3" /><Txt x={46 + i * 70} y={104} t={`${v}`} s={26} />{i < 3 && <g><path d={`M${46 + i * 70} 66 Q${81 + i * 70} 20 ${116 + i * 70} 66`} stroke={P} strokeWidth="3" fill="none" /><Txt x={81 + i * 70} y={36} t="+3" s={14} c={P} /></g>}</g>))}<Txt x={150} y={160} t="n-th term = 3n − 1" s={16} /></g>);
      break;
    case "spinner": {
      const cols = [R, R, R, B, B, G, G, G];
      body = (<g>{cols.map((c, i) => { const a0 = (i / 8) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / 8) * Math.PI * 2 - Math.PI / 2; return <path key={i} d={`M150 92 L${150 + 70 * Math.cos(a0)} ${92 + 70 * Math.sin(a0)} A70 70 0 0 1 ${150 + 70 * Math.cos(a1)} ${92 + 70 * Math.sin(a1)}Z`} fill={c} stroke="#fff" strokeWidth="3" />; })}<circle cx="150" cy="92" r="9" fill={INK} /><Arrow x1={150} y1={92} x2={176} y2={50} c={INK} w={5} /><Txt x={250} y={50} t="3 red" s={13} c={R} /><Txt x={250} y={72} t="2 blue" s={13} c={B} /><Txt x={250} y={94} t="3 green" s={13} c={G} /></g>);
      break; }
    case "compound": {
      const pts = (f: (n: number) => number) => Array.from({ length: 11 }, (_, n) => `${40 + n * 22},${150 - (f(n) - 1000) / 7.2}`).join(" ");
      body = (<g><path d="M40 20 V150 H270" stroke={INK} strokeWidth="2.5" fill="none" /><polyline points={pts((n) => 1000 + 50 * n)} fill="none" stroke={B} strokeWidth="3.5" strokeDasharray="6 5" /><polyline points={pts((n) => 1000 * Math.pow(1.05, n))} fill="none" stroke={R} strokeWidth="4" /><Txt x={262} y={26} t="Compound" s={12} c={R} a="end" /><Txt x={262} y={44} t="Simple" s={12} c={B} a="end" /><Txt x={155} y={170} t="years" s={12} c="#6b6490" /><Txt x={22} y={152} t="RM1k" s={10} c="#6b6490" a="middle" /></g>);
      break; }
    case "parabola": {
      const pts = Array.from({ length: 41 }, (_, i) => { const x = i / 10; const y = x * x - 4 * x + 3; return `${50 + x * 50},${70 - y * 22}`; }).join(" ");
      body = (<g><path d="M20 70 H290 M50 10 V160" stroke="#c9c2e6" strokeWidth="2" /><polyline points={pts} fill="none" stroke={P} strokeWidth="4" /><circle cx="100" cy="70" r="5" fill={R} /><circle cx="200" cy="70" r="5" fill={R} /><circle cx="150" cy="92" r="5" fill={G} /><Txt x={100} y={58} t="(1, 0)" s={11} /><Txt x={200} y={58} t="(3, 0)" s={11} /><Txt x={150} y={116} t="vertex (2, −1)" s={11} /></g>);
      break; }
    case "linear": {
      const kk = Number(arg) || 4;
      body = (<g><path d="M40 10 V150 H280" stroke={INK} strokeWidth="2.5" fill="none" /><path d={`M40 150 L${40 + 5 * 40} ${150 - 5 * kk * 6}`} stroke={P} strokeWidth="4" /><circle cx={40 + 3 * 40} cy={150 - 3 * kk * 6} r="5" fill={R} /><Txt x={40 + 3 * 40 + 6} y={150 - 3 * kk * 6 + 20} t="(3, 12)" s={12} a="start" /><Txt x={150} y={24} t={`y = ${kk}x`} s={18} a="start" /></g>);
      break; }
    case "matrix":
      body = (<g><Txt x={150} y={74} t="[1 2; 3 4] × [2; 1]" s={22} /><Txt x={150} y={108} t="= [1×2 + 2×1; 3×2 + 4×1]" s={16} c="#6b6490" /><Txt x={150} y={140} t="= [4; 10]" s={26} c={P} /></g>);
      break;
    case "emoji": {
      const items = arg.split(",");
      const step = Math.min(56, 280 / items.length);
      body = (<g>{items.map((e, i) => <text key={i} x={150 - ((items.length - 1) * step) / 2 + i * step} y="108" fontSize={Math.min(44, step * 0.85)} textAnchor="middle">{e}</text>)}</g>);
      break; }
    case "plant":
      body = arg === "parts"
        ? (<g><path d="M150 160 V70" stroke={G} strokeWidth="8" strokeLinecap="round" /><path d="M150 120 Q100 110 96 76 Q142 84 150 120Z M150 100 Q200 90 204 56 Q158 64 150 100Z" fill="#59d97b" stroke="#1f9d4f" strokeWidth="2.5" /><circle cx="150" cy="50" r="12" fill={Y} />{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx="150" cy="30" rx="9" ry="16" fill="#ff9ccf" transform={`rotate(${i * 60} 150 50)`} />)}<path d="M150 160 Q120 175 100 172 M150 160 Q150 180 150 186 M150 160 Q180 175 200 172" stroke="#a16207" strokeWidth="4" fill="none" strokeLinecap="round" /><Txt x={230} y={60} t="flower" s={12} a="start" /><Txt x={218} y={92} t="leaf" s={12} a="start" /><Txt x={166} y={140} t="stem" s={12} a="start" /><Txt x={206} y={176} t="roots" s={12} a="start" /></g>)
        : (<g>{[["seed", ""], ["root", "r"], ["shoot", "s"], ["leaves", "l"]].map(([lab, st], i) => { const x = 40 + i * 74; return (<g key={lab}><rect x={x - 28} y="110" width="56" height="44" rx="8" fill="#a16207" /><ellipse cx={x} cy="116" rx="9" ry="6" fill={st === "" ? "#d6a156" : "#a16207"} opacity={st === "" ? 1 : 0} />{st === "" && <ellipse cx={x} cy="126" rx="8" ry="5" fill="#d6a156" />}{st !== "" && <path d={`M${x} 126 v16`} stroke="#f5deb3" strokeWidth="3" />}{(st === "s" || st === "l") && <path d={`M${x} 112 V${st === "s" ? 82 : 66}`} stroke={G} strokeWidth="5" strokeLinecap="round" />}{st === "l" && <><path d={`M${x} 82 Q${x - 26} 72 ${x - 30} 48 Q${x - 4} 54 ${x} 82Z`} fill="#59d97b" /><path d={`M${x} 74 Q${x + 26} 64 ${x + 30} 40 Q${x + 4} 46 ${x} 74Z`} fill="#7be89a" /></>}<Txt x={x} y={176} t={lab} s={12} /></g>); })}</g>);
      break;
    case "matter":
      body = (<g>{[["Solid", 0], ["Liquid", 1], ["Gas", 2]].map(([lab, m]) => { const x0 = 20 + (m as number) * 96; return (<g key={lab as string}><rect x={x0} y="30" width="84" height="100" rx="8" fill="#fff" stroke={INK} strokeWidth="2.5" />{Array.from({ length: 12 }, (_, i) => { const col = i % 4, row = Math.floor(i / 4); const jitter = [0, 7, 22][m as number]; return <circle key={i} cx={x0 + 16 + col * 17 + ((i * 7) % 5) * (jitter / 5) - jitter / 4} cy={(m as number) === 2 ? 44 + ((i * 37) % 80) : 100 + row * 12 - ((m as number) === 1 ? 8 : 0) + ((i * 3) % 4) * (jitter / 8)} r="5.5" fill={[R, B, G][m as number]} />; })}<Txt x={x0 + 42} y={152} t={lab as string} s={13} /></g>); })}</g>);
      break;
    case "circuit": body = <Circuit kind={arg} />; break;
    case "forces":
      body = (<g><rect x="105" y="62" width="90" height="56" rx="10" fill={Y} stroke={INK} strokeWidth="3" /><Txt x={150} y={96} t="Box" s={16} /><Arrow x1={20} y1={90} x2={100} y2={90} c={G} w={6} /><Txt x={60} y={78} t="Push" s={13} c={G} /><Arrow x1={280} y1={130} x2={200} y2={130} c={R} w={6} /><Txt x={240} y={152} t="Friction" s={13} c={R} /><path d="M10 120 H290" stroke={INK} strokeWidth="3" /><Txt x={150} y={40} t="Net force = push − friction" s={14} c="#6b6490" /></g>);
      break;
    case "cell":
      body = (<g><ellipse cx="150" cy="90" rx="95" ry="68" fill="#e0fbf1" stroke={T} strokeWidth="4" /><circle cx="140" cy="86" r="26" fill="#c4b5fd" stroke={P} strokeWidth="3" /><circle cx="146" cy="80" r="8" fill={P} /><ellipse cx="200" cy="112" rx="14" ry="8" fill={Y} stroke="#b88500" strokeWidth="2" /><ellipse cx="96" cy="116" rx="14" ry="8" fill={Y} stroke="#b88500" strokeWidth="2" /><Txt x={140} y={134} t="nucleus" s={12} /><Txt x={150} y={22} t="cell membrane" s={12} /><Txt x={246} y={82} t="cytoplasm" s={12} a="start" /></g>);
      break;
    case "energy":
      body = (<g><rect x="20" y="60" width="90" height="60" rx="10" fill={Y} stroke={INK} strokeWidth="3" /><Txt x={65} y={86} t="Input" s={14} /><Txt x={65} y={106} t="100 J" s={14} /><Arrow x1={112} y1={80} x2={180} y2={60} c={G} w={6} /><Arrow x1={112} y1={104} x2={180} y2={126} c={R} w={4} /><rect x="184" y="34" width="96" height="48" rx="10" fill="#bbf7d0" stroke={INK} strokeWidth="3" /><Txt x={232} y={55} t="Useful" s={13} /><Txt x={232} y={73} t="light / motion" s={11} /><rect x="184" y="108" width="96" height="40" rx="10" fill="#fecaca" stroke={INK} strokeWidth="3" /><Txt x={232} y={133} t="Wasted heat" s={13} /></g>);
      break;
    case "speed":
      body = (<g><path d="M20 120 H280" stroke={INK} strokeWidth="4" /><rect x="40" y="86" width="44" height="22" rx="8" fill={R} /><circle cx="52" cy="112" r="7" fill={INK} /><circle cx="74" cy="112" r="7" fill={INK} /><path d="M40 138 H260 M40 130 V146 M260 130 V146" stroke={INK} strokeWidth="2.5" /><Txt x={150} y={162} t="distance = 60 m" s={14} /><Txt x={150} y={52} t="time = 12 s" s={16} c={P} /><Txt x={150} y={78} t="speed = 60 ÷ 12 = 5 m/s" s={15} /></g>);
      break;
    case "atom": { const [p, n, e] = arg.split(",").map(Number); body = <Atom p={p} n={n} e={e} />; break; }
    case "halflife":
      body = (<g>{[80, 40, 20, 10].map((v, i) => (<g key={v}><rect x={30 + i * 66} y={150 - v * 1.5} width="46" height={v * 1.5} rx="6" fill={[R, Y, G, B][i]} stroke={INK} strokeWidth="2.5" /><Txt x={53 + i * 66} y={142 - v * 1.5} t={`${v} g`} s={13} /><Txt x={53 + i * 66} y={170} t={i === 0 ? "start" : `${i} half-life`} s={10} c="#6b6490" /></g>))}</g>);
      break;
    case "magnet":
      body = (<g><path d="M110 110 V70 A40 40 0 0 1 190 70 V110" stroke={R} strokeWidth="24" fill="none" /><rect x="98" y="90" width="24" height="26" fill="#e2e8f0" /><rect x="178" y="90" width="24" height="26" fill="#e2e8f0" /><Txt x={110} y={138} t="N" s={20} /><Txt x={190} y={138} t="S" s={20} /><path d="M92 120 Q60 150 120 160 M208 120 Q240 150 180 160" stroke={P} strokeWidth="2.5" fill="none" strokeDasharray="5 5" /><Txt x={150} y={30} t="N–S attract · N–N repel" s={13} c="#6b6490" /></g>);
      break;
    case "colours":
      body = (<g style={{ mixBlendMode: "multiply" }}><circle cx="115" cy="72" r="46" fill="#ffe45c" /><circle cx="185" cy="72" r="46" fill="#ff4f4f" opacity=".85" /><circle cx="150" cy="122" r="46" fill="#3b82f6" opacity=".8" /></g>);
      break;
    case "speedx": break;
    default:
      body = <Txt x={150} y={96} t="BIJAK" s={30} />;
  }
  return (
    <svg viewBox="0 0 300 180" className={className} role="img" aria-label={k.replace(/[:,]/g, " ")} style={{ width: "100%", height: "auto" }}>
      {body}
    </svg>
  );
}
