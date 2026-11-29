/** Currency-safe pricing. All amounts are integer sen (1 RM = 100 sen). */
export const RETAIL_MINOR = 4990;

/** Apply a whole-percent discount using integer arithmetic, rounding half up. */
export function applyDiscount(minor: number, pct: number): number {
  return Math.floor((minor * (100 - pct) + 50) / 100);
}

export function formatMYR(minor: number): string {
  const sign = minor < 0 ? "-" : "";
  const abs = Math.abs(minor);
  const whole = Math.floor(abs / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const frac = (abs % 100).toString().padStart(2, "0");
  return `${sign}RM${whole}.${frac}`;
}

export const SHIPPING = {
  westMinor: 800,
  eastMinor: 1200,
  freeOverMinor: 15000,
  eastStates: ["Sabah", "Sarawak", "Labuan"],
};

export const PROMO_CODES: Record<string, { pct: number; label: string }> = {
  BIJAKWELCOME: { pct: 5, label: "Welcome offer" },
};

export const MY_STATES = [
  "Johor", "Kedah", "Kelantan", "Melaka", "Negeri Sembilan", "Pahang", "Perak", "Perlis", "Pulau Pinang",
  "Sabah", "Sarawak", "Selangor", "Terengganu", "Kuala Lumpur", "Labuan", "Putrajaya",
];
