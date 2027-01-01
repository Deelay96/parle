import { PLACEMENT } from "@/content/extra"; import { LEVELS, type LevelEst, type PlacementItem, type Skill } from "./types"; import { rng } from "./dates";
export interface Ans { item: PlacementItem; ok: boolean }
export const PLACEMENT_N = 24;
/** Adaptive Auswahl: zwei richtige in Folge heben die Stufe, zwei falsche senken sie. Fertigkeiten wechseln sich ab. */
export function nextItem(done: Ans[], start: LevelEst): PlacementItem | null {
  if (done.length >= PLACEMENT_N) return null; let lv = Math.max(0, LEVELS.indexOf(start as never)), run = 0;
  for (const a of done) { run = a.ok ? Math.max(0, run) + 1 : Math.min(0, run) - 1; if (run >= 2) { lv = Math.min(3, lv + 1); run = 0; } else if (run <= -2) { lv = Math.max(0, lv - 1); run = 0; } }
  const used = new Set(done.map((a) => a.item.id)), count = (s: string) => done.filter((a) => a.item.skill === s).length, r = rng(`${done.length}-${start}`);
  return PLACEMENT.filter((p) => !used.has(p.id)).map((p) => ({ p, k: Math.abs(LEVELS.indexOf(p.level) - lv) * 10 + count(p.skill) * 2 + r() })).sort((a, b) => a.k - b.k)[0]?.p ?? null;
}
const CHANCE = 0.25;
export function evaluate(done: Ans[]): { level: LevelEst; skills: Partial<Record<Skill, number>>; byLevel: { level: string; ok: number; n: number }[] } {
  const by = LEVELS.map((l) => { const a = done.filter((d) => d.item.level === l); return { level: l as string, ok: a.filter((x) => x.ok).length, n: a.length }; }); let level: LevelEst = "A0";
  for (let i = 0; i < 4; i++) { const { ok, n } = by[i], q = n ? ok / n : 0, higher = by.slice(i + 1).some((x) => x.n >= 3 && x.ok / x.n >= 0.65); if (n >= 2 ? q >= 0.65 : higher) level = LEVELS[i]; else if (!higher) break; }
  const key = (s: PlacementItem["skill"]): Skill => (s === "order" ? "writing" : s), skills: Partial<Record<Skill, number>> = {};
  for (const s of ["vocabPassive", "grammar", "listening", "reading", "writing"] as Skill[]) { const a = done.filter((d) => key(d.item.skill) === s); if (!a.length) continue; let best = 0; LEVELS.forEach((l, i) => { const x = a.filter((d) => d.item.level === l); if (!x.length) return; const raw = x.filter((d) => d.ok).length / x.length, guess = x[0].item.options ? CHANCE : 0; best = Math.max(best, (i + Math.max(0, (raw - guess) / (1 - guess))) * 25 * +(raw > guess)); }); skills[s] = Math.round(Math.min(best, (LEVELS.indexOf(level as never) + 2) * 25)); }
  return { level, skills, byLevel: by };
}
