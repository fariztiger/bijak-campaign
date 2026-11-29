import type { MascotKey } from "@/data/meta";

/** Original BIJAK mascots, drawn in a 200×200 box. No third-party characters or real people are depicted. */
const Eye = ({ x, y, r = 9, c = "#2b1b57" }: { x: number; y: number; r?: number; c?: string }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill={c} />
    <circle cx={x + r * 0.35} cy={y - r * 0.45} r={r * 0.38} fill="#fff" />
    <circle cx={x - r * 0.3} cy={y + r * 0.4} r={r * 0.18} fill="#fff" />
  </g>
);
const Smile = ({ x, y, w = 14 }: { x: number; y: number; w?: number }) => (
  <path d={`M${x - w} ${y} Q${x} ${y + w * 1.1} ${x + w} ${y}`} stroke="#2b1b57" strokeWidth="4" strokeLinecap="round" fill="none" />
);

const Kiki = () => (
  <g>
    <path d="M52 70 L62 18 L98 52Z" fill="#ffc2e0" stroke="#ff7ac2" strokeWidth="4" strokeLinejoin="round" />
    <path d="M148 70 L138 18 L102 52Z" fill="#ffc2e0" stroke="#ff7ac2" strokeWidth="4" strokeLinejoin="round" />
    <path d="M62 38 L66 56 L80 50Z M138 38 L134 56 L120 50Z" fill="#ff7ac2" />
    <ellipse cx="100" cy="150" rx="40" ry="34" fill="#ffd8ec" stroke="#ff7ac2" strokeWidth="4" />
    <circle cx="100" cy="95" r="58" fill="#ffd8ec" stroke="#ff7ac2" strokeWidth="4" />
    <Eye x={78} y={92} r={10} /><Eye x={122} y={92} r={10} />
    <ellipse cx="62" cy="110" rx="11" ry="7" fill="#ff7ac2" opacity=".55" /><ellipse cx="138" cy="110" rx="11" ry="7" fill="#ff7ac2" opacity=".55" />
    <path d="M94 108 L106 108 L100 116Z" fill="#ff4fa3" />
    <path d="M100 116 Q92 128 84 120 M100 116 Q108 128 116 120" stroke="#2b1b57" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M40 100 L66 104 M40 114 L66 112 M160 100 L134 104 M160 114 L134 112" stroke="#b78bff" strokeWidth="3" strokeLinecap="round" />
    <path d="M84 138 L100 148 L116 138 L116 156 L100 148 L84 156Z" fill="#8f7bff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    <path d="M150 40 l4 10 10 1 -8 7 3 10 -9 -6 -9 6 3 -10 -8 -7 10 -1z" fill="#ffe45c" />
  </g>
);
const Mochi = () => (
  <g>
    <path d="M30 150 Q20 70 100 52 Q180 70 170 150 Q168 182 100 182 Q32 182 30 150Z" fill="#c9b6ff" stroke="#7a5ae0" strokeWidth="4" />
    <path d="M62 62 L50 30 L82 52Z M138 62 L150 30 L118 52Z" fill="#ff7ac2" stroke="#d6469a" strokeWidth="3.5" strokeLinejoin="round" />
    <circle cx="100" cy="100" r="26" fill="#fff" stroke="#2b1b57" strokeWidth="4" />
    <circle cx="104" cy="102" r="13" fill="#2b1b57" /><circle cx="108" cy="97" r="5" fill="#fff" />
    <path d="M58 138 Q100 176 142 138 Q100 150 58 138Z" fill="#7a2ea8" stroke="#2b1b57" strokeWidth="4" strokeLinejoin="round" />
    <path d="M78 143 L84 156 L92 146Z M122 143 L116 156 L108 146Z" fill="#fff" />
    <ellipse cx="52" cy="118" rx="10" ry="6" fill="#ff7ac2" opacity=".6" /><ellipse cx="148" cy="118" rx="10" ry="6" fill="#ff7ac2" opacity=".6" />
    <path d="M30 120 Q8 110 14 92 M170 120 Q192 110 186 92" stroke="#7a5ae0" strokeWidth="9" strokeLinecap="round" fill="none" />
    <text x="100" y="42" textAnchor="middle" fontSize="26" fontWeight="800" fill="#ffe45c" stroke="#7a5ae0" strokeWidth="1.5" fontFamily="Fredoka Variable, sans-serif">+</text>
  </g>
);
const Numi = () => (
  <g>
    <rect x="62" y="124" width="76" height="62" rx="26" fill="#12c9b8" stroke="#0a8a7e" strokeWidth="4" />
    <circle cx="100" cy="150" r="17" fill="#ffe45c" stroke="#0a8a7e" strokeWidth="3" />
    <text x="100" y="158" textAnchor="middle" fontSize="24" fontWeight="800" fill="#2b1b57" fontFamily="Fredoka Variable, sans-serif">7</text>
    <circle cx="100" cy="90" r="46" fill="#ffd9b8" stroke="#e29a63" strokeWidth="4" />
    <path d="M48 70 Q100 20 152 70 Q100 56 48 70Z" fill="#ffc933" stroke="#d99a00" strokeWidth="4" strokeLinejoin="round" />
    <rect x="40" y="66" width="120" height="12" rx="6" fill="#ff7ac2" stroke="#d6469a" strokeWidth="3" />
    <Eye x={82} y={96} r={8} /><Eye x={118} y={96} r={8} />
    <ellipse cx="68" cy="110" rx="9" ry="6" fill="#ff7ac2" opacity=".5" /><ellipse cx="132" cy="110" rx="9" ry="6" fill="#ff7ac2" opacity=".5" />
    <Smile x={100} y={112} w={12} />
    <path d="M62 140 L40 120 M138 140 L162 112" stroke="#ffd9b8" strokeWidth="10" strokeLinecap="round" />
    <circle cx="164" cy="108" r="8" fill="#ffe45c" stroke="#d99a00" strokeWidth="2" />
  </g>
);
const Bobo = () => (
  <g>
    <path d="M40 150 Q30 176 52 184 M68 160 Q64 188 84 188 M132 160 Q136 188 116 188 M160 150 Q170 176 148 184" stroke="#18bfae" strokeWidth="14" strokeLinecap="round" fill="none" />
    <path d="M36 110 Q36 36 100 36 Q164 36 164 110 Q164 168 100 168 Q36 168 36 110Z" fill="#5ee6d8" stroke="#18bfae" strokeWidth="4" />
    <circle cx="100" cy="104" r="62" fill="#bff6ff" opacity=".4" stroke="#fff" strokeWidth="5" />
    <path d="M62 66 Q76 52 94 50" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
    <Eye x={80} y={100} r={11} /><Eye x={120} y={100} r={11} />
    <ellipse cx="62" cy="124" rx="10" ry="6" fill="#ff7ac2" opacity=".55" /><ellipse cx="138" cy="124" rx="10" ry="6" fill="#ff7ac2" opacity=".55" />
    <Smile x={100} y={124} w={13} />
    <rect x="86" y="164" width="28" height="14" rx="5" fill="#ffc933" stroke="#d99a00" strokeWidth="3" />
    <circle cx="170" cy="46" r="8" fill="#fff" opacity=".7" /><circle cx="150" cy="24" r="5" fill="#fff" opacity=".7" />
  </g>
);
const Aurora = () => (
  <g>
    <path d="M42 190 Q26 110 56 66 Q100 18 144 66 Q174 110 158 190Z" fill="#8fd8ff" stroke="#4aa8e6" strokeWidth="4" />
    <path d="M60 190 L72 128 L128 128 L140 190Z" fill="#8f7bff" stroke="#5f48d8" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="100" cy="92" r="40" fill="#ffe0c8" stroke="#e3a67b" strokeWidth="4" />
    <path d="M60 86 Q70 46 100 50 Q132 46 140 86 Q120 66 100 70 Q78 64 60 86Z" fill="#8fd8ff" stroke="#4aa8e6" strokeWidth="4" strokeLinejoin="round" />
    <path d="M100 30 L108 46 L100 54 L92 46Z" fill="#fff" stroke="#8f7bff" strokeWidth="3" strokeLinejoin="round" />
    <Eye x={84} y={96} r={8} c="#3b2f8f" /><Eye x={116} y={96} r={8} c="#3b2f8f" />
    <ellipse cx="72" cy="108" rx="8" ry="5" fill="#ff7ac2" opacity=".5" /><ellipse cx="128" cy="108" rx="8" ry="5" fill="#ff7ac2" opacity=".5" />
    <Smile x={100} y={110} w={9} />
    <path d="M150 140 L168 122 L186 140 L168 172Z" fill="#c6f1ff" stroke="#4aa8e6" strokeWidth="4" strokeLinejoin="round" />
    <path d="M168 122 L168 172" stroke="#fff" strokeWidth="3" />
    <path d="M150 150 L128 150" stroke="#ffe0c8" strokeWidth="10" strokeLinecap="round" />
  </g>
);
const Luna = () => (
  <g>
    <path d="M52 190 Q54 130 100 130 Q146 130 148 190Z" fill="#fff" stroke="#8f7bff" strokeWidth="4" />
    <path d="M100 130 L88 190 M100 130 L112 190" stroke="#c9b6ff" strokeWidth="3" />
    <circle cx="100" cy="92" r="40" fill="#ffe0c8" stroke="#e3a67b" strokeWidth="4" />
    <circle cx="100" cy="42" r="18" fill="#e8f6ff" stroke="#7bbcf0" strokeWidth="4" />
    <path d="M58 90 Q62 48 100 50 Q138 48 142 90 Q120 70 100 74 Q80 70 58 90Z" fill="#e8f6ff" stroke="#7bbcf0" strokeWidth="4" strokeLinejoin="round" />
    <rect x="62" y="56" width="76" height="16" rx="8" fill="#ff7ac2" stroke="#d6469a" strokeWidth="3" />
    <circle cx="82" cy="64" r="10" fill="#bff6ff" stroke="#fff" strokeWidth="3" /><circle cx="118" cy="64" r="10" fill="#bff6ff" stroke="#fff" strokeWidth="3" />
    <Eye x={84} y={98} r={8} c="#2f4aa8" /><Eye x={116} y={98} r={8} c="#2f4aa8" />
    <Smile x={100} y={114} w={10} />
    <path d="M148 150 L166 130" stroke="#ffe0c8" strokeWidth="10" strokeLinecap="round" />
    <path d="M160 100 L176 100 L184 128 Q168 140 154 128Z" fill="#c9f2ff" stroke="#4aa8e6" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="168" cy="122" r="5" fill="#ff7ac2" />
  </g>
);
const Guardians = () => (
  <g>
    {[[48, "#ff7ac2", "#d6469a", "★"], [100, "#8f7bff", "#5f48d8", "+"], [152, "#18d5ff", "#0a8fb8", "="]].map(([x, c, d, s], i) => (
      <g key={i} transform={`translate(${(x as number) - 100},${i === 1 ? -14 : 8})`}>
        <path d={`M${64} 190 Q${66} 128 100 128 Q${134} 128 ${136} 190Z`} fill={c as string} stroke={d as string} strokeWidth="4" transform="translate(0,0) scale(.72) translate(38,52)" />
        <circle cx="100" cy="98" r="28" fill="#ffe0c8" stroke="#e3a67b" strokeWidth="3.5" transform="translate(0,0)" />
        <path d="M70 94 Q74 66 100 68 Q126 66 130 94 Q114 80 100 82 Q86 80 70 94Z" fill={d as string} />
        <Eye x={90} y={102} r={5} /><Eye x={110} y={102} r={5} />
        <path d="M94 114 Q100 120 106 114" stroke="#2b1b57" strokeWidth="3" fill="none" strokeLinecap="round" />
        <text x="100" y="170" textAnchor="middle" fontSize="26" fontWeight="800" fill="#fff" fontFamily="Fredoka Variable, sans-serif">{s as string}</text>
      </g>
    ))}
  </g>
);
const Nova = () => (
  <g>
    <rect x="58" y="128" width="84" height="62" rx="26" fill="#f1f5ff" stroke="#8fa5e8" strokeWidth="4" />
    <rect x="86" y="144" width="28" height="20" rx="6" fill="#18d5ff" stroke="#0a8fb8" strokeWidth="3" />
    <path d="M176 70 l4 10 10 1 -8 7 3 10 -9 -6 -9 6 3 -10 -8 -7 10 -1z" fill="#ffc933" transform="translate(-30,60) scale(.8)" />
    <circle cx="100" cy="86" r="54" fill="#f7f9ff" stroke="#8fa5e8" strokeWidth="5" />
    <rect x="58" y="58" width="84" height="56" rx="26" fill="#12195e" stroke="#4a5fd0" strokeWidth="4" />
    <path d="M70 70 Q84 62 98 66" stroke="#9fdcff" strokeWidth="5" strokeLinecap="round" fill="none" />
    <Eye x={84} y={90} r={7} c="#18d5ff" /><Eye x={116} y={90} r={7} c="#18d5ff" />
    <path d="M92 104 Q100 110 108 104" stroke="#18d5ff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <rect x="44" y="76" width="12" height="26" rx="6" fill="#ff4fa3" /><rect x="144" y="76" width="12" height="26" rx="6" fill="#ff4fa3" />
    <path d="M142 150 L170 128" stroke="#f1f5ff" strokeWidth="14" strokeLinecap="round" />
  </g>
);
const Robo = () => (
  <g>
    <path d="M100 18 L100 38" stroke="#9fb4e8" strokeWidth="5" /><circle cx="100" cy="16" r="8" fill="#ff4fa3" className="twinkle" />
    <rect x="62" y="122" width="76" height="64" rx="18" fill="#cfd8f0" stroke="#7a8fcf" strokeWidth="4" />
    <rect x="80" y="138" width="40" height="26" rx="8" fill="#0b1240" /><path d="M86 152 L94 152 L98 144 L104 160 L108 152 L114 152" stroke="#18d5ff" strokeWidth="3" fill="none" strokeLinejoin="round" />
    <rect x="44" y="38" width="112" height="84" rx="26" fill="#e7ecfb" stroke="#7a8fcf" strokeWidth="4" />
    <rect x="58" y="56" width="84" height="48" rx="18" fill="#0b1240" />
    <circle cx="82" cy="80" r="11" fill="#18d5ff" /><circle cx="118" cy="80" r="11" fill="#18d5ff" />
    <circle cx="85" cy="77" r="4" fill="#fff" /><circle cx="121" cy="77" r="4" fill="#fff" />
    <path d="M90 94 Q100 100 110 94" stroke="#18d5ff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <rect x="28" y="64" width="14" height="34" rx="7" fill="#7a8fcf" /><rect x="158" y="64" width="14" height="34" rx="7" fill="#7a8fcf" />
    <path d="M62 140 L34 150 M138 140 L168 120" stroke="#cfd8f0" strokeWidth="12" strokeLinecap="round" />
  </g>
);
const Atom = () => (
  <g>
    <g fill="none" stroke="#18d5ff" strokeWidth="3" opacity=".8">
      <ellipse cx="100" cy="100" rx="92" ry="30" /><ellipse cx="100" cy="100" rx="92" ry="30" transform="rotate(60 100 100)" /><ellipse cx="100" cy="100" rx="92" ry="30" transform="rotate(-60 100 100)" />
    </g>
    <circle cx="14" cy="100" r="7" fill="#ffc933" /><circle cx="156" cy="38" r="7" fill="#ff4fa3" /><circle cx="156" cy="162" r="7" fill="#12c9b8" />
    <path d="M60 192 Q62 138 100 138 Q138 138 140 192Z" fill="#fff" stroke="#7a8fcf" strokeWidth="4" />
    <circle cx="100" cy="98" r="40" fill="#ffd9b8" stroke="#e29a63" strokeWidth="4" />
    <path d="M64 80 Q58 40 84 44 Q96 28 116 44 Q142 40 136 80 Q118 64 100 68 Q82 64 64 80Z" fill="#f4f6ff" stroke="#9fb0e0" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="84" cy="98" r="14" fill="#fff" fillOpacity=".5" stroke="#2b1b57" strokeWidth="4" /><circle cx="116" cy="98" r="14" fill="#fff" fillOpacity=".5" stroke="#2b1b57" strokeWidth="4" />
    <path d="M98 98 L102 98" stroke="#2b1b57" strokeWidth="4" />
    <circle cx="84" cy="100" r="5" fill="#2b1b57" /><circle cx="116" cy="100" r="5" fill="#2b1b57" />
    <Smile x={100} y={120} w={10} />
  </g>
);
const Aiko = () => (
  <g>
    <path d="M44 192 Q46 134 100 130 Q154 134 156 192Z" fill="#14264f" stroke="#37e0c8" strokeWidth="3.5" />
    <path d="M100 130 L100 192 M74 150 L74 170 M126 150 L126 170" stroke="#37e0c8" strokeWidth="3" strokeLinecap="round" />
    <path d="M62 112 Q50 60 82 36 L92 56 L104 28 L116 54 L134 38 Q158 70 138 112 Q130 80 100 78 Q70 80 62 112Z" fill="#1d2f5a" stroke="#37e0c8" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M70 100 Q70 130 100 134 Q130 130 130 100 Q124 80 100 82 Q76 80 70 100Z" fill="#ffe0c8" stroke="#e3a67b" strokeWidth="3.5" />
    <path d="M72 96 Q86 80 100 90 Q114 80 128 96 Q112 88 100 100 Q88 88 72 96Z" fill="#1d2f5a" />
    <ellipse cx="86" cy="106" rx="9" ry="12" fill="#1a3a5c" /><ellipse cx="114" cy="106" rx="9" ry="12" fill="#1a3a5c" />
    <ellipse cx="86" cy="106" rx="5" ry="8" fill="#37e0c8" /><ellipse cx="114" cy="106" rx="5" ry="8" fill="#37e0c8" />
    <circle cx="89" cy="101" r="3.5" fill="#fff" /><circle cx="117" cy="101" r="3.5" fill="#fff" />
    <path d="M94 122 Q100 127 106 122" stroke="#2b1b57" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M64 108 Q56 106 56 118 Q56 128 66 126" stroke="#37e0c8" strokeWidth="5" fill="none" strokeLinecap="round" />
    <rect x="144" y="132" width="40" height="28" rx="5" fill="#37e0c8" fillOpacity=".25" stroke="#37e0c8" strokeWidth="3" transform="rotate(-12 164 146)" />
    <path d="M152 152 L160 142 L166 148 L176 136" stroke="#fff" strokeWidth="3" fill="none" transform="rotate(-12 164 146)" />
  </g>
);
const Axel = () => (
  <g>
    <path d="M44 192 Q46 134 100 130 Q154 134 156 192Z" fill="#101a3c" stroke="#ffc933" strokeWidth="4" />
    <path d="M100 130 L100 192" stroke="#ffc933" strokeWidth="3" /><path d="M72 134 L88 160 L100 134 L112 160 L128 134" fill="#fff" stroke="#ffc933" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="100" cy="150" r="0" />
    <path d="M118 150 l3 7 7 .5 -5.5 4.5 2 7 -6.5 -4 -6.5 4 2 -7 -5.5 -4.5 7 -.5z" fill="#ffc933" transform="scale(.8) translate(24,36)" />
    <ellipse cx="100" cy="92" rx="38" ry="42" fill="#f6d2b4" stroke="#d99f77" strokeWidth="4" />
    <path d="M62 86 Q60 46 100 46 Q140 46 138 86 Q130 62 100 62 Q70 62 62 86Z" fill="#3a2a1e" stroke="#2a1d14" strokeWidth="3" strokeLinejoin="round" />
    <Eye x={84} y={96} r={6.5} c="#14264f" /><Eye x={116} y={96} r={6.5} c="#14264f" />
    <path d="M74 82 L94 84 M126 82 L106 84" stroke="#3a2a1e" strokeWidth="4" strokeLinecap="round" />
    <path d="M90 116 Q100 124 112 114" stroke="#2b1b57" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M150 140 L164 124" stroke="#f6d2b4" strokeWidth="11" strokeLinecap="round" />
    <g transform="translate(168,92) rotate(20)">
      <path d="M0 0 Q12 -22 24 0 L24 30 L0 30Z" fill="#f1f5ff" stroke="#8fa5e8" strokeWidth="3" />
      <circle cx="12" cy="12" r="6" fill="#18d5ff" />
      <path d="M0 24 L-8 38 L0 32Z M24 24 L32 38 L24 32Z" fill="#ff4fa3" />
      <path d="M6 32 Q12 50 18 32Z" fill="#ffc933" />
    </g>
  </g>
);

const MAP: Record<MascotKey, () => React.ReactElement> = {
  kiki: Kiki, mochi: Mochi, numi: Numi, bobo: Bobo, aurora: Aurora, luna: Luna, guardians: Guardians,
  nova: Nova, robo: Robo, atom: Atom, aiko: Aiko, axel: Axel,
};

export const MASCOT_NAMES: Record<MascotKey, string> = {
  kiki: "Kiki the Curious Kitten", mochi: "Mochi the Mathematics Monster", numi: "Numi the Number Explorer", bobo: "Bobo the Ocean Explorer",
  aurora: "Aurora the Crystal Explorer", luna: "Luna the Ice Scientist", guardians: "The Number Guardians", nova: "Captain Nova",
  robo: "Robo-BIJAK", atom: "Professor Atom", aiko: "Aiko the Innovator", axel: "Dr. Axel Orion",
};

export function MascotGroup({ k, x, y, s }: { k: MascotKey; x: number; y: number; s: number }) {
  const M = MAP[k];
  return (
    <g transform={`translate(${x - 100 * s},${y - 100 * s}) scale(${s})`}>
      <M />
    </g>
  );
}

export function Mascot({ k, size = 160, className = "" }: { k: MascotKey; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label={MASCOT_NAMES[k]}>
      <MascotGroup k={k} x={100} y={100} s={1} />
    </svg>
  );
}
