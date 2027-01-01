import { addDays, dayKey, diffDays, hash, weekStart } from "./dates"; import { isLearned } from "./srs"; import type { Day, State } from "./store";
const active = (d?: Day) => !!d && (d.n >= 3 || d.sec >= 60);
export function streak(days: State["days"], today = dayKey()) { let k = active(days[today]) ? today : addDays(today, -1), n = 0; while (active(days[k])) { n++; k = addDays(k, -1); } return n; }
export function longest(days: State["days"]) { let best = 0, run = 0, prev = ""; for (const k of Object.keys(days).filter((x) => active(days[x])).sort()) { run = prev && diffDays(prev, k) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = k; } return best; }
export const learnedCount = (s: Pick<State, "cards">) => Object.values(s.cards).filter(isLearned).length;
export const sum = (s: Pick<State, "days">, f: (d: Day) => number) => Object.values(s.days).reduce((a, d) => a + f(d), 0);
export interface Badge { id: string; name: string; text: string; icon: string; goal: number; now: (s: State) => number }
export const BADGES: Badge[] = [
  { id: "bonjour", name: "Bonjour!", text: "Erste Lektion abgeschlossen", icon: "hand", goal: 1, now: (s) => Object.keys(s.lessons).length },
  { id: "croissant", name: "Croissant Club", text: "7 Tage in Folge", icon: "croissant", goal: 7, now: (s) => longest(s.days) },
  { id: "ohlala", name: "Oh là là!", text: "30 Tage in Folge", icon: "flame", goal: 30, now: (s) => longest(s.days) },
  { id: "paris", name: "Paris Calling", text: "100 Vokabeln gelernt", icon: "map-pin", goal: 100, now: learnedCount },
  { id: "mille", name: "Mille mots", text: "1000 Vokabeln gelernt", icon: "library", goal: 1000, now: learnedCount },
  { id: "faute", name: "Sans faute", text: "10 perfekte Lektionen", icon: "sparkles", goal: 10, now: (s) => s.perfect },
  { id: "voix", name: "À voix haute", text: "100 Sprechübungen", icon: "mic", goal: 100, now: (s) => sum(s, (d) => d.speakN) },
  { id: "conversation", name: "La conversation", text: "30 Minuten gesprochen", icon: "messages-square", goal: 30, now: (s) => Math.floor(sum(s, (d) => d.speakSec) / 60) },
  { id: "detective", name: "Le détective", text: "25 Mal Grammatik und Artikel sicher angewendet", icon: "search", goal: 25, now: (s) => Math.round(s.tags["Artikel"]?.ok ?? 0) + Object.values(s.grammar).reduce((a, g) => a + g.n, 0) },
  { id: "b2", name: "Objectif B2", text: "B2-Abschlusstest bestanden", icon: "award", goal: 1, now: (s) => +!!s.tests["final-B2"]?.passed },
];
export const checkBadges = (s: State) => BADGES.filter((b) => !s.badges[b.id] && b.now(s) >= b.goal);
/** Lernstufen sind reine Motivation und unabhängig vom Sprachniveau. */
export const rank = (xp: number) => { let n = 1, need = 100, left = xp; while (left >= need) { left -= need; n++; need = 100 + (n - 1) * 50; } return { n, left, need }; };
export interface Challenge { text: string; now: number; goal: number }
export const weekDays = (s: Pick<State, "days">, start = weekStart(dayKey())) => Array.from({ length: 7 }, (_, i) => ({ key: addDays(start, i), d: s.days[addDays(start, i)] }));
export function weeklyChallenge(s: State, start = weekStart(dayKey())): Challenge {
  const w = weekDays(s, start).map((x) => x.d), S = (f: (d: Day) => number) => w.reduce((a, d) => a + (d ? f(d) : 0), 0);
  return [() => ({ text: "An 5 Tagen lernen", now: w.filter(active).length, goal: 5 }), () => ({ text: "120 richtige Antworten", now: S((d) => d.ok), goal: 120 }), () => ({ text: "4 Dialoge führen", now: S((d) => d.dialogues), goal: 4 }), () => ({ text: "20 Mal laut sprechen", now: S((d) => d.speakN), goal: 20 })][hash(start) % 4]();
}
export function monthGoal(s: State): Challenge { const m = dayKey().slice(0, 7); return { text: "An 20 Tagen in diesem Monat lernen", now: Object.entries(s.days).filter(([k, d]) => k.startsWith(m) && active(d)).length, goal: 20 }; }
export const DESIGNS = [
  { id: "foret", name: "Forêt", price: 0, primary: "#183F35", accent: "#D6F36B", second: "#B9C8FF" }, { id: "lavande", name: "Lavande", price: 200, primary: "#2E2A57", accent: "#DCC8FF", second: "#FFD9C2" },
  { id: "riviera", name: "Riviera", price: 350, primary: "#0E3B52", accent: "#FFD66B", second: "#A9E4E8" }, { id: "bordeaux", name: "Bordeaux", price: 500, primary: "#4A1730", accent: "#FFC2B0", second: "#E9D5F2" },
];
