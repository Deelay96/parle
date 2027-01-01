const TZ = "Europe/Zurich";
const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
/** Kalendertag in Zürich als JJJJ-MM-TT. Wechselt dort um Mitternacht. */
export const dayKey = (d: Date | number = new Date()) => fmt.format(d);
export const addDays = (key: string, n: number) => { const d = new Date(key + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const weekday = (key: string) => (new Date(key + "T12:00:00Z").getUTCDay() + 6) % 7; // 0 = Montag
export const weekStart = (key: string) => addDays(key, -weekday(key));
export const diffDays = (a: string, b: string) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 864e5);
export const niceDate = (key: string) => new Date(key + "T12:00:00Z").toLocaleDateString("de-CH", { day: "numeric", month: "long", timeZone: "UTC" });
export const WEEK = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
export function rng(seed: string) { let a = hash(seed); return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function shuffle<T>(xs: readonly T[], r: () => number = Math.random): T[] { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
