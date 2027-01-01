import { DAILY } from "@/content/daily"; import { VOCAB } from "@/content/vocab"; import { LEVELS, type DailySentence, type LevelEst } from "./types"; import { rng } from "./dates"; import type { State } from "./store";
const idx = (l: LevelEst) => Math.max(0, LEVELS.indexOf(l as never));
/** Wählt den nächsten ungesehenen Satz nahe am Niveau. Danach folgen Beispielsätze aus dem Wortschatz. */
export function dailyFor(s: Pick<State, "daily" | "profile">, day: string): string {
  const seen = new Set(Object.values(s.daily).map((d) => d.id)), me = idx(s.profile.level), r = rng(day);
  const near = (l: LevelEst) => { const d = idx(l) - me; return d >= 0 ? d : -d + 0.5; };
  const pick = (xs: { id: string; level: LevelEst }[]) => { const best = Math.min(...xs.map((x) => near(x.level))), c = xs.filter((x) => near(x.level) === best); return c[Math.floor(r() * c.length)].id; };
  const a = DAILY.filter((d) => !seen.has(d.id) && near(d.level) <= 1); if (a.length) return pick(a);
  const b = VOCAB.flatMap((v) => v.ex.map((_, i) => ({ id: `v:${v.id}:${i}`, level: v.level }))).filter((x) => !seen.has(x.id)); return pick(b.length ? b : DAILY);
}
export function dailyById(id: string): DailySentence | undefined {
  const d = DAILY.find((x) => x.id === id); if (d) return d;
  const [, vid, i] = id.split(":"), v = VOCAB.find((x) => x.id === vid); if (!v) return;
  return { id, level: v.level, ...v.ex[Number(i)], parts: [{ fr: v.fr, de: v.de }], pron: "Hör den Satz zuerst langsam und sprich ihn dann in einem Zug.", grammar: `Im Mittelpunkt steht «${v.fr}», ${v.de}.${v.coll[0] ? ` Typische Verbindung: «${v.coll[0]}».` : ""}` };
}
