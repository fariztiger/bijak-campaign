import { applyDiscount, RETAIL_MINOR } from "@/lib/pricing";
import { MATH, SAINS, type LC } from "./content";
import {
  BANDS, EDITIONS, LEVELS, STREAMS,
  type Band, type Bi, type EditionKey, type Format, type Lang, type LevelKey, type MascotKey, type Stream, pick,
} from "./meta";

export type Availability = "available" | "preorder";
export interface Product {
  id: string;
  slug: string;
  stream: Stream;
  level: LevelKey;
  band: Band;
  edition: EditionKey;
  discountPct: number;
  formats: Format[];
  availability: Availability;
  mascot: MascotKey;
  motif: string;
  volume: number;
  /** higher = newer */ release: number;
  featured: number;
  originalMinor: number;
  finalMinor: number;
  savingsMinor: number;
}

type Row = [Stream, LevelKey, EditionKey, number, MascotKey, string, Availability?];
const P: Format[] = ["printable"];
const D: Format[] = ["digital", "interactive"];

const ROWS: Row[] = [
  ["math", "k1", "bts", 10, "numi", "numbers"],
  ["math", "k2", "adv", 8, "mochi", "plusminus"],
  ["sains", "k1", "disc", 5, "bobo", "sprout"],
  ["sains", "k2", "adv", 12, "kiki", "boat"],
  ["math", "s1", "bts", 15, "aurora", "blocks"],
  ["math", "s2", "adv", 12, "guardians", "times"],
  ["math", "s3", "mas", 8, "guardians", "fraction"],
  ["math", "s4", "bts", 5, "robo", "decimal"],
  ["math", "s5", "mas", 10, "nova", "percent"],
  ["math", "s6", "exam", 12, "robo", "ratio", "preorder"],
  ["sains", "s1", "bts", 8, "luna", "eye"],
  ["sains", "s2", "disc", 15, "luna", "flower"],
  ["sains", "s3", "adv", 5, "guardians", "magnet"],
  ["sains", "s4", "dig", 10, "nova", "planet"],
  ["sains", "s5", "disc", 12, "atom", "ramp"],
  ["sains", "s6", "exam", 8, "atom", "bulb", "preorder"],
  ["math", "f1", "bts", 10, "aiko", "algebra"],
  ["math", "f2", "dig", 12, "aiko", "graph"],
  ["math", "f3", "mas", 5, "aiko", "coins"],
  ["math", "f4", "gen", 15, "aiko", "parabola"],
  ["math", "f5", "exam", 10, "aiko", "matrix", "preorder"],
  ["sains", "f1", "disc", 10, "aiko", "cell"],
  ["sains", "f2", "dig", 12, "aiko", "speed"],
  ["sains", "f3", "disc", 5, "aiko", "solar"],
  ["sains", "f4", "fut", 15, "axel", "atom"],
  ["sains", "f5", "fut", 8, "axel", "wind", "preorder"],
];

const FEATURED_ORDER: EditionKey[] = ["bts", "disc", "adv", "mas", "dig", "gen", "exam", "fut"];

export const PRODUCTS: Product[] = ROWS.map(([stream, level, edition, discountPct, mascot, motif, avail], i) => {
  const finalMinor = applyDiscount(RETAIL_MINOR, discountPct);
  return {
    id: `${stream}-${level}`,
    slug: `${stream}-${LEVELS[level].label[0].toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    stream, level, band: LEVELS[level].band, edition, discountPct,
    formats: edition === "dig" ? D : P,
    availability: avail ?? "available",
    mascot, motif, volume: 1, release: i + 1,
    featured: FEATURED_ORDER.indexOf(edition) * 100 + i,
    originalMinor: RETAIL_MINOR, finalMinor, savingsMinor: RETAIL_MINOR - finalMinor,
  };
});

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug || p.id === slug);
export const getContent = (p: Pick<Product, "stream" | "level">): LC => (p.stream === "math" ? MATH : SAINS)[p.level];

export const levelName = (p: Pick<Product, "level">, l: Lang) => pick(LEVELS[p.level].label, l);
export const editionName = (p: Pick<Product, "edition">, l: Lang) => pick(EDITIONS[p.edition].name, l);
export const streamName = (p: Pick<Product, "stream">) => STREAMS[p.stream].name;
export const productTitle = (p: Product, l: Lang) => `${streamName(p)} — ${levelName(p, l)}`;
export const subjectName = (s: Stream, l: Lang) => pick(STREAMS[s].full, l);

export const AVAIL_LABEL: Record<Availability, Bi> = {
  available: ["Available to order", "Boleh ditempah"],
  preorder: ["Pre-order", "Pra-tempahan"],
};
export const FORMAT_LABEL: Record<Format, Bi> = {
  printable: ["Printable book", "Buku bercetak"],
  digital: ["Digital edition", "Edisi digital"],
  interactive: ["Interactive activities", "Aktiviti interaktif"],
};

/* -------- descriptive copy (bilingual) -------- */
export function describe(p: Product, l: Lang) {
  const c = getContent(p);
  const en = l === "en";
  const topics = c.t.map((t) => pick(t, l));
  const band = BANDS[p.band];
  const subj = subjectName(p.stream, l);
  const lvl = levelName(p, l);
  const ed = editionName(p, l);
  const edTag = pick(EDITIONS[p.edition].tag, l);
  const list = (arr: string[]) => (en ? arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1] : arr.slice(0, -1).join(", ") + " dan " + arr[arr.length - 1]);
  return {
    intro: en
      ? `${subj} for ${lvl} in the ${ed}: ${edTag.toLowerCase()}.`
      : `${subj} untuk ${lvl} dalam ${ed}: ${edTag.toLowerCase()}.`,
    detail: en
      ? `This ${ed.toLowerCase()} guides learners through ${list(topics)}. Each topic follows the BIJAK Learning Cycle — Explore, Visualize, Understand, Practice, Apply and Create — within the “${pick(band.universe, l)}” visual universe, so that learners understand why an idea works before they practise it.`
      : `${ed} ini membimbing pelajar melalui ${list(topics)}. Setiap topik mengikut Kitaran Pembelajaran BIJAK — Teroka, Visualkan, Fahami, Latih, Aplikasi dan Cipta — dalam alam visual “${pick(band.universe, l)}”, supaya pelajar memahami mengapa sesuatu idea berfungsi sebelum berlatih.`,
    learn: c.o.map((o) => pick(o, l)),
    inside: topics,
    real: pick(c.r.b, l),
    realTitle: pick(c.r.h, l),
    method: en
      ? ["Explore: start with a question or observation.", "Visualize: represent the idea with a picture or model.", "Understand: discover the relationship behind it.", "Practice: build fluency step by step.", "Apply: use it in a real situation.", "Create: pose a new question or design a solution."]
      : ["Teroka: mulakan dengan soalan atau pemerhatian.", "Visualkan: wakilkan idea dengan gambar atau model.", "Fahami: temui hubungan di sebaliknya.", "Latih: bina kefasihan langkah demi langkah.", "Aplikasi: guna dalam situasi sebenar.", "Cipta: kemukakan soalan baharu atau reka penyelesaian."],
    parent: pick(band.parent, l),
    teacher: pick(band.teacher, l),
    specs: [
      [en ? "Collection" : "Koleksi", streamName(p)],
      [en ? "Educational level" : "Peringkat pendidikan", lvl],
      [en ? "Recommended age" : "Umur disyorkan", pick(LEVELS[p.level].age, l)],
      [en ? "Edition" : "Edisi", ed],
      [en ? "Volume" : "Jilid", `${en ? "Volume" : "Jilid"} ${p.volume}`],
      [en ? "Format" : "Format", p.formats.map((f) => pick(FORMAT_LABEL[f], l)).join(" · ")],
      [en ? "Book preview" : "Pratonton buku", en ? "9 sample pages" : "9 halaman contoh"],
      [en ? "Availability" : "Ketersediaan", pick(AVAIL_LABEL[p.availability], l)],
    ] as [string, string][],
    delivery: p.formats.includes("digital")
      ? en
        ? "Digital edition: access details are delivered to the email address used at checkout once the order is fulfilled."
        : "Edisi digital: butiran akses dihantar ke alamat e-mel yang digunakan semasa pembayaran setelah pesanan dipenuhi."
      : en
        ? "Printed book: delivered to your address in Malaysia. Delivery charges are shown at checkout before you confirm."
        : "Buku bercetak: dihantar ke alamat anda di Malaysia. Caj penghantaran dipaparkan semasa pembayaran sebelum anda mengesahkan.",
  };
}

export function relatedProducts(p: Product, n = 4): Product[] {
  const lv = LEVELS[p.level].order;
  return PRODUCTS.filter((x) => x.id !== p.id)
    .sort((a, b) => {
      const sa = (a.level === p.level ? 0 : 100) + Math.abs(LEVELS[a.level].order - lv) + (a.stream === p.stream ? 0.5 : 0);
      const sb = (b.level === p.level ? 0 : 100) + Math.abs(LEVELS[b.level].order - lv) + (b.stream === p.stream ? 0.5 : 0);
      return (a.level === p.level ? -1 : 0) - (b.level === p.level ? -1 : 0) || sa - sb;
    })
    .slice(0, n);
}

export function searchText(p: Product): string {
  const parts: string[] = [p.stream === "math" ? "math matematik mathematics" : "sains science", p.slug];
  parts.push(...LEVELS[p.level].label, ...EDITIONS[p.edition].name, ...BANDS[p.band].label);
  getContent(p).t.forEach((t) => parts.push(...t));
  return parts.join(" ").toLowerCase();
}

/* -------- bundles -------- */
export interface Bundle {
  id: string;
  name: Bi;
  desc: Bi;
  discountPct: number;
  slugs: string[];
  band: Band;
}
const ids = (f: (p: Product) => boolean) => PRODUCTS.filter(f).map((p) => p.slug);

export const BUNDLES: Bundle[] = [
  { id: "kindergarten-starter-pack", name: ["BIJAK Kindergarten Starter Pack", "Pek Permulaan Tadika BIJAK"], desc: ["All four kindergarten titles for a joyful, curious start.", "Keempat-empat tajuk tadika untuk permulaan yang ceria dan penuh rasa ingin tahu."], discountPct: 18, slugs: ids((p) => p.band === "kg"), band: "kg" },
  { id: "math-primary-collection", name: ["BIJAK Math Primary Collection", "Koleksi Math Rendah BIJAK"], desc: ["BIJAK Math from Standard 1 to Standard 6.", "BIJAK Math dari Darjah 1 hingga Darjah 6."], discountPct: 20, slugs: ids((p) => p.stream === "math" && LEVELS[p.level].group === "primary"), band: "up" },
  { id: "sains-discovery-collection", name: ["BIJAK Sains Discovery Collection", "Koleksi Penemuan Sains BIJAK"], desc: ["Every BIJAK Sains title in the Discovery Edition.", "Setiap tajuk BIJAK Sains dalam Edisi Penemuan."], discountPct: 18, slugs: ids((p) => p.stream === "sains" && p.edition === "disc"), band: "lp" },
  { id: "standard-1-combo", name: ["BIJAK Standard 1 Math & Science Combo", "Kombo Math & Sains Darjah 1 BIJAK"], desc: ["Standard 1 Math and Standard 1 Sains together.", "Math Darjah 1 dan Sains Darjah 1 bersama."], discountPct: 18, slugs: ids((p) => p.level === "s1"), band: "lp" },
  { id: "back-to-school-mega-pack", name: ["BIJAK Back to School Mega Pack", "Pek Mega Kembali ke Sekolah BIJAK"], desc: ["Every title in the Back to School Edition.", "Setiap tajuk dalam Edisi Kembali ke Sekolah."], discountPct: 25, slugs: ids((p) => p.edition === "bts"), band: "up" },
  { id: "secondary-stem-collection", name: ["BIJAK Secondary STEM Collection", "Koleksi STEM Menengah BIJAK"], desc: ["BIJAK Math and BIJAK Sains from Form 1 to Form 5.", "BIJAK Math dan BIJAK Sains dari Tingkatan 1 hingga Tingkatan 5."], discountPct: 22, slugs: ids((p) => LEVELS[p.level].group === "secondary"), band: "us" },
];
export const getBundle = (id: string) => BUNDLES.find((b) => b.id === id);
export function bundlePricing(b: Bundle) {
  const items = b.slugs.map((s) => getProduct(s)!).filter(Boolean);
  const originalMinor = items.reduce((a, p) => a + p.originalMinor, 0);
  const finalMinor = applyDiscount(originalMinor, b.discountPct);
  return { items, originalMinor, finalMinor, savingsMinor: originalMinor - finalMinor };
}

export const DISCOUNT_STEPS = [5, 8, 10, 12, 15];
