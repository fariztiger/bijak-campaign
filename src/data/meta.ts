export type Lang = "en" | "ms";
export type Bi = readonly [string, string];
export const pick = (b: Bi, l: Lang) => b[l === "en" ? 0 : 1];

export type Stream = "math" | "sains";
export type LevelKey = "k1" | "k2" | "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "f1" | "f2" | "f3" | "f4" | "f5";
export type Band = "kg" | "lp" | "up" | "ls" | "us";
export type EditionKey = "bts" | "adv" | "mas" | "exam" | "gen" | "disc" | "dig" | "fut";
export type Format = "printable" | "digital" | "interactive";
export type MascotKey =
  | "kiki" | "mochi" | "numi" | "bobo" | "aurora" | "luna" | "guardians" | "nova" | "robo" | "atom" | "aiko" | "axel";

export const LEVELS: Record<LevelKey, { label: Bi; age: Bi; ageNum: string; band: Band; group: "kg" | "primary" | "secondary"; order: number }> = {
  k1: { label: ["Ages 4–5", "Umur 4–5 tahun"], age: ["Ages 4–5", "Umur 4–5 tahun"], ageNum: "4–5", band: "kg", group: "kg", order: 1 },
  k2: { label: ["Ages 5–6", "Umur 5–6 tahun"], age: ["Ages 5–6", "Umur 5–6 tahun"], ageNum: "5–6", band: "kg", group: "kg", order: 2 },
  s1: { label: ["Standard 1", "Darjah 1"], age: ["Age 7", "Umur 7 tahun"], ageNum: "7", band: "lp", group: "primary", order: 3 },
  s2: { label: ["Standard 2", "Darjah 2"], age: ["Age 8", "Umur 8 tahun"], ageNum: "8", band: "lp", group: "primary", order: 4 },
  s3: { label: ["Standard 3", "Darjah 3"], age: ["Age 9", "Umur 9 tahun"], ageNum: "9", band: "lp", group: "primary", order: 5 },
  s4: { label: ["Standard 4", "Darjah 4"], age: ["Age 10", "Umur 10 tahun"], ageNum: "10", band: "up", group: "primary", order: 6 },
  s5: { label: ["Standard 5", "Darjah 5"], age: ["Age 11", "Umur 11 tahun"], ageNum: "11", band: "up", group: "primary", order: 7 },
  s6: { label: ["Standard 6", "Darjah 6"], age: ["Age 12", "Umur 12 tahun"], ageNum: "12", band: "up", group: "primary", order: 8 },
  f1: { label: ["Form 1", "Tingkatan 1"], age: ["Age 13", "Umur 13 tahun"], ageNum: "13", band: "ls", group: "secondary", order: 9 },
  f2: { label: ["Form 2", "Tingkatan 2"], age: ["Age 14", "Umur 14 tahun"], ageNum: "14", band: "ls", group: "secondary", order: 10 },
  f3: { label: ["Form 3", "Tingkatan 3"], age: ["Age 15", "Umur 15 tahun"], ageNum: "15", band: "ls", group: "secondary", order: 11 },
  f4: { label: ["Form 4", "Tingkatan 4"], age: ["Age 16", "Umur 16 tahun"], ageNum: "16", band: "us", group: "secondary", order: 12 },
  f5: { label: ["Form 5", "Tingkatan 5"], age: ["Age 17", "Umur 17 tahun"], ageNum: "17", band: "us", group: "secondary", order: 13 },
};
export const LEVEL_KEYS = Object.keys(LEVELS) as LevelKey[];

export const BANDS: Record<Band, {
  label: Bi; short: Bi; universe: Bi; mascots: Bi; blurb: Bi; parent: Bi; teacher: Bi; accent: string; dark: boolean; grad: string;
}> = {
  kg: {
    label: ["Kindergarten", "Tadika"], short: ["Kindergarten · Ages 4–6", "Tadika · Umur 4–6"],
    universe: ["Cute Cartoon Adventure", "Pengembaraan Kartun Comel"],
    mascots: ["Kiki, Mochi, Numi, Professor Bubble & Bobo", "Kiki, Mochi, Numi, Profesor Gelembung & Bobo"],
    blurb: ["Pastel oceans, friendly creatures and floating numbers make a joyful first step into maths and science.", "Lautan pastel, makhluk mesra dan nombor terapung menjadikan langkah pertama matematik dan sains penuh keceriaan."],
    parent: ["Count, sort, build and ask questions together. Short, playful sessions work best at this age.", "Mengira, menyusun, membina dan bertanya bersama. Sesi pendek yang bermain paling sesuai pada usia ini."],
    teacher: ["Use the pages as story prompts and hands-on circle-time activities. Let children explain with objects before symbols.", "Gunakan halaman sebagai pencetus cerita dan aktiviti praktikal. Biar kanak-kanak menerangkan dengan objek sebelum simbol."],
    accent: "#ff7ac2", dark: false, grad: "linear-gradient(135deg,#ffd6ec,#c9b6ff 55%,#8ff0e4)",
  },
  lp: {
    label: ["Standard 1–3", "Darjah 1–3"], short: ["Lower Primary · Standard 1–3", "Rendah Bawah · Darjah 1–3"],
    universe: ["Magical Heroes & Adventure Academy", "Akademi Wira Ajaib & Pengembaraan"],
    mascots: ["Aurora, Luna, the Number Guardians & the Science Rangers", "Aurora, Luna, Penjaga Nombor & Renjer Sains"],
    blurb: ["Crystal kingdoms and heroic quests turn every topic into a learning adventure.", "Kerajaan kristal dan pencarian wira menjadikan setiap topik satu pengembaraan pembelajaran."],
    parent: ["Ask “how do you know?” after every answer. Let your child draw the problem before solving it.", "Tanya “bagaimana awak tahu?” selepas setiap jawapan. Biar anak melukis masalah sebelum menyelesaikannya."],
    teacher: ["Pair the visual models with short discussions. Invite pupils to compare two different ways to the same answer.", "Gandingkan model visual dengan perbincangan ringkas. Jemput murid membandingkan dua cara untuk jawapan yang sama."],
    accent: "#8f7bff", dark: false, grad: "linear-gradient(135deg,#bde8ff,#8f7bff 60%,#ff9fd6)",
  },
  up: {
    label: ["Standard 4–6", "Darjah 4–6"], short: ["Upper Primary · Standard 4–6", "Rendah Atas · Darjah 4–6"],
    universe: ["Future Explorers", "Penjelajah Masa Depan"],
    mascots: ["Captain Nova, Professor Atom, Robo-BIJAK & the STEM Explorers", "Kapten Nova, Profesor Atom, Robo-BIJAK & Penjelajah STEM"],
    blurb: ["Rockets, robots and holographic labs invite young inventors to model, test and discover.", "Roket, robot dan makmal holografik menjemput pencipta muda memodel, menguji dan menemui."],
    parent: ["Connect topics to real choices: discounts, recipes, travel time. Encourage your child to estimate first.", "Kaitkan topik dengan pilihan sebenar: diskaun, resipi, masa perjalanan. Galakkan anak menganggar dahulu."],
    teacher: ["Use the real-world pages for estimation talks and fair-test planning. Ask pupils to justify methods, not just answers.", "Gunakan halaman dunia sebenar untuk perbincangan anggaran dan perancangan ujian adil. Minta murid mewajarkan kaedah, bukan sekadar jawapan."],
    accent: "#18d5ff", dark: true, grad: "linear-gradient(135deg,#070b2e,#3a1fa3 55%,#0a7be0)",
  },
  ls: {
    label: ["Form 1–3", "Tingkatan 1–3"], short: ["Lower Secondary · Form 1–3", "Menengah Rendah · Tingkatan 1–3"],
    universe: ["Future Innovators", "Inovator Masa Depan"],
    mascots: ["Aiko and the Innovation Lab crew", "Aiko dan kru Makmal Inovasi"],
    blurb: ["Advanced labs, space missions and computational challenges with a more mature, cinematic look.", "Makmal canggih, misi angkasa dan cabaran pengkomputeran dengan rupa yang lebih matang dan sinematik."],
    parent: ["Ask your teenager to explain a model or graph in their own words, and discuss what assumptions it makes.", "Minta remaja menerangkan model atau graf dengan perkataan sendiri, dan bincangkan andaian yang dibuat."],
    teacher: ["Complement exercises with open-ended investigations and modelling tasks. Encourage evidence-based reasoning.", "Lengkapkan latihan dengan penyiasatan terbuka dan tugasan pemodelan. Galakkan penaakulan berasaskan bukti."],
    accent: "#37e0c8", dark: true, grad: "linear-gradient(135deg,#0b1230,#153e75 55%,#12b5b0)",
  },
  us: {
    label: ["Form 4–5", "Tingkatan 4–5"], short: ["Upper Secondary · Form 4–5", "Menengah Atas · Tingkatan 4–5"],
    universe: ["The Next Generation of Innovators", "Generasi Inovator Seterusnya"],
    mascots: ["Aiko and Dr. Axel Orion (original characters)", "Aiko dan Dr. Axel Orion (watak asli)"],
    blurb: ["Midnight blue, electric cyan and metallic gold: engineering, AI and renewable energy with a premium, aspirational feel.", "Biru tengah malam, biru elektrik dan emas metalik: kejuruteraan, AI dan tenaga boleh baharu dengan nuansa premium."],
    parent: ["Encourage your teenager to question data sources and to verify results, including those produced by technology.", "Galakkan remaja menyoal sumber data dan mengesahkan keputusan, termasuk yang dihasilkan oleh teknologi."],
    teacher: ["Use modelling pages for extended investigations. Ask learners to state assumptions, test them and verify any technology-assisted output.", "Gunakan halaman pemodelan untuk penyiasatan lanjutan. Minta pelajar menyatakan andaian, menguji dan mengesahkan output bantuan teknologi."],
    accent: "#ffc933", dark: true, grad: "linear-gradient(135deg,#050a1f,#0b1a3d 55%,#8a6a10)",
  },
};

export const EDITIONS: Record<EditionKey, { name: Bi; tag: Bi; desc: Bi; c1: string; c2: string; text: string }> = {
  bts: {
    name: ["Back to School Edition", "Edisi Kembali ke Sekolah"],
    tag: ["Progressive learning and academic preparation", "Pembelajaran progresif dan persediaan akademik"],
    desc: ["The flagship annual collection: progressive learning and academic preparation for the year ahead.", "Koleksi tahunan utama: pembelajaran progresif dan persediaan akademik untuk tahun hadapan."],
    c1: "#ff4fa3", c2: "#ffb703", text: "#ffffff",
  },
  adv: {
    name: ["Adventure Edition", "Edisi Pengembaraan"],
    tag: ["Story-driven educational exploration", "Penerokaan pendidikan berasaskan cerita"],
    desc: ["Story-driven exploration where each concept is met on a quest.", "Penerokaan berasaskan cerita di mana setiap konsep ditemui dalam sesuatu pencarian."],
    c1: "#f97316", c2: "#facc15", text: "#3b1500",
  },
  mas: {
    name: ["Mastery Edition", "Edisi Penguasaan"],
    tag: ["Structured conceptual practice and skill development", "Latihan konsep berstruktur dan pembangunan kemahiran"],
    desc: ["Structured conceptual practice that builds fluency step by step.", "Latihan konsep berstruktur yang membina kefasihan langkah demi langkah."],
    c1: "#2563eb", c2: "#22d3ee", text: "#ffffff",
  },
  exam: {
    name: ["Exam Ready Edition", "Edisi Sedia Peperiksaan"],
    tag: ["Revision and examination preparation", "Ulang kaji dan persediaan peperiksaan"],
    desc: ["Focused revision and examination preparation, always linked back to understanding.", "Ulang kaji tertumpu dan persediaan peperiksaan, sentiasa dikaitkan dengan kefahaman."],
    c1: "#dc2626", c2: "#fb923c", text: "#ffffff",
  },
  gen: {
    name: ["Genius Edition", "Edisi Genius"],
    tag: ["Advanced reasoning and enrichment challenges", "Penaakulan lanjutan dan cabaran pengayaan"],
    desc: ["Advanced reasoning and enrichment challenges for curious minds.", "Penaakulan lanjutan dan cabaran pengayaan untuk minda yang ingin tahu."],
    c1: "#7c3aed", c2: "#f0abfc", text: "#ffffff",
  },
  disc: {
    name: ["Discovery Edition", "Edisi Penemuan"],
    tag: ["Scientific exploration and inquiry", "Penerokaan dan inkuiri saintifik"],
    desc: ["Scientific exploration and inquiry through observation and experiments.", "Penerokaan dan inkuiri saintifik melalui pemerhatian dan eksperimen."],
    c1: "#059669", c2: "#a3e635", text: "#ffffff",
  },
  dig: {
    name: ["Digital Interactive Edition", "Edisi Interaktif Digital"],
    tag: ["Interactive activities and technology-enhanced learning", "Aktiviti interaktif dan pembelajaran dipertingkat teknologi"],
    desc: ["Interactive activities and technology-enhanced learning for screens.", "Aktiviti interaktif dan pembelajaran dipertingkat teknologi untuk skrin."],
    c1: "#0891b2", c2: "#a78bfa", text: "#ffffff",
  },
  fut: {
    name: ["Future Innovators Edition", "Edisi Inovator Masa Depan"],
    tag: ["Science, engineering and innovation", "Sains, kejuruteraan dan inovasi"],
    desc: ["Science, engineering and innovation for tomorrow's problem solvers.", "Sains, kejuruteraan dan inovasi untuk penyelesai masalah masa depan."],
    c1: "#d4a017", c2: "#fde68a", text: "#1a1200",
  },
};
export const EDITION_KEYS = Object.keys(EDITIONS) as EditionKey[];

export const STREAMS: Record<Stream, { name: string; full: Bi; color: string; blurb: Bi }> = {
  math: { name: "BIJAK Math", full: ["Mathematics", "Matematik"], color: "#ffb703", blurb: ["Number sense, visual reasoning, problem-solving and financial literacy.", "Pemahaman nombor, penaakulan visual, penyelesaian masalah dan literasi kewangan."] },
  sains: { name: "BIJAK Sains", full: ["Science", "Sains"], color: "#22d3a6", blurb: ["Curiosity, investigation, evidence and scientific thinking.", "Rasa ingin tahu, penyiasatan, bukti dan pemikiran saintifik."] },
};
