import { addDays, dayKey, diffDays, weekStart } from "./dates"; import { streak, sum, weekDays } from "./gamify"; import { dueCards, levelProgress, studyLevel, weakTags, weakestSkill } from "./plan"; import { isActive, isLearned } from "./srs"; import { LEVELS, SKILL_LABEL, type Skill } from "./types"; import type { State } from "./store";
/** Übliche Richtwerte für geführte Lernstunden je Stufe (kumuliert). Nur zur groben Schätzung. */
const HOURS = { A1: 80, A2: 180, B1: 370, B2: 580 } as const;
export function remaining(s: State) {
  const l = studyLevel(s), i = LEVELS.indexOf(l), p = levelProgress(s).pct / 100, prev = i ? HOURS[LEVELS[i - 1]] : 0;
  const h = s.tests["final-B2"]?.passed ? 0 : Math.max(0, Math.round(HOURS.B2 - prev - (HOURS[l] - prev) * p)), days = Math.ceil((h * 60) / Math.max(5, s.profile.minutes));
  return { hours: h, date: addDays(dayKey(), days), months: Math.round(days / 30), onTrack: !s.profile.target || addDays(dayKey(), days) <= s.profile.target, needMin: s.profile.target ? Math.ceil((h * 60) / Math.max(1, diffDays(dayKey(), s.profile.target))) : 0 };
}
export const overall = (s: State) => { const l = LEVELS.indexOf(studyLevel(s)), p = levelProgress(s).pct; return Math.round((l * 100 + p) / 4); };
export const vocabStats = (s: State) => { const c = Object.values(s.cards); return { learned: c.filter(isLearned).length, active: c.filter(isActive).length, total: c.filter((x) => x.reps > 0).length, due: dueCards(s).length, retention: (() => { const r = c.filter((x) => x.reps >= 3); return r.length ? Math.round((1 - r.reduce((a, x) => a + x.lapses / x.reps, 0) / r.length) * 100) : null; })() }; };
export const skillList = (s: State) => (Object.keys(SKILL_LABEL) as Skill[]).map((k) => ({ k, label: SKILL_LABEL[k], v: Math.round(s.skills[k].v), n: s.skills[k].n }));
export function report(s: State, start = addDays(weekStart(dayKey()), -7)) {
  const sumW = (st: string) => weekDays(s, st).reduce((a, { d }) => ({ sec: a.sec + (d?.sec ?? 0), xp: a.xp + (d?.xp ?? 0), ok: a.ok + (d?.ok ?? 0), n: a.n + (d?.n ?? 0), fresh: a.fresh + (d?.fresh ?? 0), speak: a.speak + (d?.speakN ?? 0), days: a.days + +!!d?.n }), { sec: 0, xp: 0, ok: 0, n: 0, fresh: 0, speak: 0, days: 0 });
  const w = sumW(start), p = sumW(addDays(start, -7)), tips: string[] = [], weak = weakTags(s)[0], ws = weakestSkill(s), v = vocabStats(s);
  if (weak) tips.push(`Dein häufigster Stolperstein ist «${weak}». Plane dafür zwei kurze Übungen ein.`);
  if (ws) tips.push(`Am meisten bringt dir gerade Training in «${SKILL_LABEL[ws]}».`);
  if (w.speak < 5) tips.push("Sprich diese Woche an drei Tagen je fünf Sätze laut nach.");
  if (v.due > 20) tips.push(`${v.due} Wörter warten auf Wiederholung. Nimm sie dir vor den neuen Lektionen vor.`);
  if (w.days > 0 && w.days < 4) tips.push("Lieber fünf Minuten täglich als eine lange Sitzung. Peile einen Tag mehr an.");
  if (!tips.length) tips.push("Weiter so. Trau dich an einen Dialog, der eine Stufe schwieriger ist.");
  return { ...w, prev: p, start, tips: tips.slice(0, 3), streak: streak(s.days) };
}
export const totalMin = (s: State) => Math.round(sum(s, (d) => d.sec) / 60);
