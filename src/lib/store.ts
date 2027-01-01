"use client";
import { create } from "zustand"; import { persist, createJSONStorage } from "zustand/middleware";
import { addDays, dayKey, weekStart } from "./dates"; import { newCard, review, type Rate, type SrsCard } from "./srs"; import type { Exercise } from "./exercises"; import type { Level, LevelEst, Skill, Vocab } from "./types";
import { checkBadges } from "./gamify"; import { dailyFor } from "./daily"; import { buildPlan, type PlanTask, type TaskKind } from "./plan";
export interface Profile { name: string; self: LevelEst; why: string[]; minutes: number; topics: string[]; variant: "fr-FR" | "fr-CH"; target: string; address: "f" | "m" | "n"; level: LevelEst; created: string; onboarded: boolean; placed: boolean }
export interface Settings { theme: "system" | "light" | "dark"; design: string; voice: "f" | "m"; voiceName: string; rate: number; autoplay: boolean; saveRecordings: boolean; correction: "sofort" | "antwort" | "ende"; accessCode: string; micOn: boolean }
export interface Day { xp: number; sec: number; ok: number; n: number; fresh: number; reviews: number; speakSec: number; speakN: number; lessons: number; dialogues: number; goal: boolean }
export interface Mistake { id: string; ex: Exercise; given: string; at: string; due: string; fixed: number; tag: string }
export interface SkillScore { v: number; n: number }
export interface Conversation { id: string; scenario: string; title: string; at: string; mode: "geführt" | "KI"; sec: number; words: string[]; errors: { bad: string; good: string; why: string }[]; better: string[]; tips: string[] }
export interface PronScore { at: string; text: string; acc: number; flu: number; comp: number; weak: string[] }
export interface State {
  rev: number; updated: string; profile: Profile; settings: Settings; cards: Record<string, SrsCard>; days: Record<string, Day>; lessons: Record<string, { best: number; n: number; at: string; perfect: boolean }>;
  grammar: Record<string, { score: number; at: string; due: string; n: number }>; listening: Record<string, { score: number; at: string }>; stories: Record<string, string[]>; pron: Record<string, string>; skills: Record<Skill, SkillScore>;
  mistakes: Mistake[]; tags: Record<string, { bad: number; ok: number }>; daily: Record<string, { id: string; done: boolean }>; favSent: string[]; plan: { day: string; tasks: PlanTask[] }; badges: Record<string, string>; coins: number; designs: string[];
  xp: number; perfect: number; tests: Record<string, { score: number; passed: boolean; at: string; skills: Record<string, number> }>; custom: Vocab[]; lists: Record<string, string[]>; conversations: Conversation[]; writings: { id: string; prompt: string; text: string; at: string; self: number; feedback?: string }[]; pronScores: PronScore[];
  records: { timed: number; memory: number; dayXp: number }; weekly: Record<string, boolean>; surprise: string; toast: { id: number; text: string; sub?: string; party?: boolean } | null;
}
const day0 = (): Day => ({ xp: 0, sec: 0, ok: 0, n: 0, fresh: 0, reviews: 0, speakSec: 0, speakN: 0, lessons: 0, dialogues: 0, goal: false });
export const initial = (): State => ({
  rev: 1, updated: new Date(0).toISOString(), profile: { name: "", self: "A0", why: [], minutes: 15, topics: [], variant: "fr-FR", target: "", address: "n", level: "A0", created: "", onboarded: false, placed: false },
  settings: { theme: "system", design: "foret", voice: "f", voiceName: "", rate: 1, autoplay: true, saveRecordings: false, correction: "sofort", accessCode: "", micOn: true },
  cards: {}, days: {}, lessons: {}, grammar: {}, listening: {}, stories: {}, pron: {}, skills: Object.fromEntries(["vocabPassive", "vocabActive", "listening", "reading", "grammar", "writing", "speaking", "pronunciation"].map((k) => [k, { v: 0, n: 0 }])) as Record<Skill, SkillScore>,
  mistakes: [], tags: {}, daily: {}, favSent: [], plan: { day: "", tasks: [] }, badges: {}, coins: 0, designs: ["foret"], xp: 0, perfect: 0, tests: {}, custom: [], lists: {}, conversations: [], writings: [], pronScores: [], records: { timed: 0, memory: 0, dayXp: 0 }, weekly: {}, surprise: "", toast: null,
});
export const XP = { answer: 5, lesson: 30, perfect: 15, goal: 50, daily: 20, talk: 40, week: 150 } as const;
export const useStore = create<State>()(persist(() => initial(), { name: "parle-v1", version: 1, storage: createJSONStorage(() => localStorage), skipHydration: true, partialize: ({ toast: _t, ...s }) => s as State, merge: (p, c) => { const s = (p ?? {}) as Partial<State>; return { ...c, ...s, profile: { ...c.profile, ...s.profile }, settings: { ...c.settings, ...s.settings }, skills: { ...c.skills, ...s.skills }, records: { ...c.records, ...s.records } }; } }));
const get = useStore.getState;
function set(fn: (s: State) => Partial<State>) { useStore.setState((s) => ({ ...fn(s), rev: s.rev + 1, updated: new Date().toISOString() })); }
let toastId = 0;
export const toast = (text: string, sub?: string, party = false) => useStore.setState({ toast: { id: ++toastId, text, sub, party } });
const withDay = (s: State, f: (d: Day) => Partial<Day>) => { const k = dayKey(), d = s.days[k] ?? day0(); return { days: { ...s.days, [k]: { ...d, ...f(d) } } }; };
export const today = (s: State) => s.days[dayKey()] ?? day0();
function after() {
  const s = get(), d = today(s);
  if (!d.goal && s.profile.onboarded && d.sec >= s.profile.minutes * 60) { set((x) => ({ ...withDay(x, (y) => ({ goal: true, xp: y.xp + XP.goal })), xp: x.xp + XP.goal, coins: x.coins + 20 })); toast("Tagesziel erreicht!", `+${XP.goal} XP und 20 Münzen`, true); }
  const fresh = checkBadges(get());
  if (fresh.length) { set((x) => ({ badges: { ...x.badges, ...Object.fromEntries(fresh.map((b) => [b.id, dayKey()])) }, coins: x.coins + 25 * fresh.length })); toast(fresh[0].name, fresh[0].text, true); }
  const r = today(get()).xp; if (r > get().records.dayXp) set((x) => ({ records: { ...x.records, dayXp: r } }));
}
export const act = {
  profile: (p: Partial<Profile>) => set((s) => ({ profile: { ...s.profile, ...p } })),
  settings: (p: Partial<Settings>) => set((s) => ({ settings: { ...s.settings, ...p } })),
  xp: (n: number, coins = 0) => { set((s) => ({ ...withDay(s, (d) => ({ xp: d.xp + n })), xp: s.xp + n, coins: s.coins + coins })); after(); },
  tick: (sec: number) => { set((s) => withDay(s, (d) => ({ sec: d.sec + sec }))); after(); },
  /** Ergebnis einer Übung: XP, Kompetenz, Fehlerthema, Wortzähler, Wiedervorlage. */
  answer: (e: Exercise, ok: boolean, given: string, ms: number, selfJudged = false) => {
    set((s) => {
      const k = s.skills[e.skill], a = k.n < 10 ? 1 / (k.n + 1) : 0.08, w = ok ? (selfJudged ? 0.7 : 1) : 0;
      const levelW = { A1: 0.25, A2: 0.5, B1: 0.75, B2: 1 }[e.level];
      const skills = { ...s.skills, [e.skill]: { v: k.v + a * (w * levelW * 100 - k.v), n: k.n + 1 } };
      const tags = e.tag ? { ...s.tags, [e.tag]: { bad: (s.tags[e.tag]?.bad ?? 0) * 0.97 + (ok ? 0 : 1), ok: (s.tags[e.tag]?.ok ?? 0) * 0.97 + (ok ? 1 : 0) } } : s.tags;
      const cards = { ...s.cards }; const c = e.vocab ? cards[e.vocab] : undefined;
      if (c) { const active = e.lang === "fr" && !e.options && e.kind !== "speak"; const passive = !active && e.kind !== "speak"; cards[c.id] = { ...c, actN: c.actN + +active, actOk: c.actOk + +(active && ok), passN: c.passN + +passive, passOk: c.passOk + +(passive && ok), ms: c.ms ? Math.round(c.ms * 0.7 + ms * 0.3) : ms, due: !ok && c.state === 2 ? new Date().toISOString() : c.due, updated: new Date().toISOString() }; }
      let mistakes = s.mistakes; const same = (m: Mistake) => m.ex.kind === e.kind && m.ex.fr === e.fr;
      if (!ok) { const old = mistakes.find(same); mistakes = [{ id: old?.id ?? e.id, ex: { ...e, repeat: true }, given, at: new Date().toISOString(), due: addDays(dayKey(), 1), fixed: 0, tag: e.tag ?? "" }, ...mistakes.filter((m) => !same(m))].slice(0, 200); }
      else if (e.repeat) mistakes = mistakes.flatMap((m) => !same(m) ? [m] : m.fixed >= 1 ? [] : [{ ...m, fixed: m.fixed + 1, due: addDays(dayKey(), 4) }]);
      const add = ok ? XP.answer : 0;
      return { skills, tags, cards, mistakes, xp: s.xp + add, coins: s.coins + (ok ? 1 : 0), ...withDay(s, (d) => ({ xp: d.xp + add, n: d.n + 1, ok: d.ok + +ok })) };
    }); after();
  },
  addCard: (id: string) => { if (!get().cards[id]) set((s) => ({ cards: { ...s.cards, [id]: newCard(id) } })); },
  /** Neues Wort eingeführt: kommt noch am selben Tag zur ersten Wiederholung. */
  introduce: (ids: string[]) => { const now = new Date(); set((s) => { const cards = { ...s.cards }; let n = 0; for (const id of ids) { const c = cards[id] ?? newCard(id, now); if (c.reps === 0) { cards[id] = review(c, "good", now); n++; } } return { cards, ...withDay(s, (d) => ({ fresh: d.fresh + n })) }; }); after(); },
  rate: (id: string, r: Rate) => { set((s) => { const c = s.cards[id] ?? newCard(id), first = c.reps === 0; return { cards: { ...s.cards, [id]: review(c, r) }, xp: s.xp + (r === "again" ? 0 : XP.answer), ...withDay(s, (d) => ({ reviews: d.reviews + +!first, fresh: d.fresh + +first, n: d.n + 1, ok: d.ok + +(r !== "again"), xp: d.xp + (r === "again" ? 0 : XP.answer) })) }; }); after(); },
  fav: (id: string) => set((s) => { const c = s.cards[id] ?? newCard(id); return { cards: { ...s.cards, [id]: { ...c, fav: !c.fav, updated: new Date().toISOString() } } }; }),
  favSent: (id: string) => set((s) => ({ favSent: s.favSent.includes(id) ? s.favSent.filter((x) => x !== id) : [...s.favSent, id] })),
  lesson: (id: string, score: number) => { const perfect = score >= 1; set((s) => ({ lessons: { ...s.lessons, [id]: { best: Math.max(s.lessons[id]?.best ?? 0, score), n: (s.lessons[id]?.n ?? 0) + 1, at: dayKey(), perfect: perfect || !!s.lessons[id]?.perfect } }, perfect: s.perfect + +perfect, ...withDay(s, (d) => ({ lessons: d.lessons + 1 })) })); act.xp(XP.lesson + (perfect ? XP.perfect : 0), 10); act.task("new"); },
  grammar: (id: string, score: number) => { set((s) => ({ grammar: { ...s.grammar, [id]: { score: Math.max(score, s.grammar[id]?.score ?? 0), at: dayKey(), n: (s.grammar[id]?.n ?? 0) + 1, due: addDays(dayKey(), score < 0.7 ? 1 : [3, 7, 21, 60][Math.min(3, s.grammar[id]?.n ?? 0)]) } } })); act.xp(XP.lesson + (score >= 1 ? XP.perfect : 0), 10); act.task("grammar"); },
  listening: (id: string, score: number) => { set((s) => ({ listening: { ...s.listening, [id]: { score: Math.max(score, s.listening[id]?.score ?? 0), at: dayKey() } } })); act.xp(XP.lesson, 10); act.task("listening"); },
  story: (id: string, end: string) => { set((s) => ({ stories: { ...s.stories, [id]: [...new Set([...(s.stories[id] ?? []), end])] } })); act.xp(XP.lesson, 10); act.task("listening"); },
  pronLesson: (id: string) => { set((s) => ({ pron: { ...s.pron, [id]: dayKey() } })); act.xp(XP.lesson, 10); act.task("speak"); },
  spoke: (sec: number) => { set((s) => withDay(s, (d) => ({ speakSec: d.speakSec + sec, speakN: d.speakN + 1 }))); after(); },
  pronScore: (p: PronScore) => set((s) => { const k = s.skills.pronunciation, a = k.n < 10 ? 1 / (k.n + 1) : 0.1; return { pronScores: [p, ...s.pronScores].slice(0, 300), skills: { ...s.skills, pronunciation: { v: k.v + a * (p.acc - k.v), n: k.n + 1 } } }; }),
  conversation: (c: Conversation, score: number, level: Level) => { set((s) => { const k = s.skills.speaking, a = k.n < 6 ? 1 / (k.n + 1) : 0.15, w = { A1: 25, A2: 50, B1: 75, B2: 100 }[level]; return { conversations: [c, ...s.conversations].slice(0, 100), skills: { ...s.skills, speaking: { v: k.v + a * (score * w - k.v), n: k.n + 1 } }, ...withDay(s, (d) => ({ dialogues: d.dialogues + 1 })) }; }); act.xp(XP.talk, 10); act.task("speak"); },
  dailyDone: () => { const k = dayKey(); if (get().daily[k]?.done) return; set((s) => ({ daily: { ...s.daily, [k]: { id: s.daily[k]?.id ?? "", done: true } } })); act.xp(XP.daily, 5); act.task("sentence"); },
  test: (id: string, score: number, skills: Record<string, number>, passed: boolean) => set((s) => ({ tests: { ...s.tests, [id]: !s.tests[id]?.passed || passed ? { score, skills, passed, at: dayKey() } : s.tests[id] } })),
  task: (k: TaskKind) => { const p = get().plan; if (p.day !== dayKey() || !p.tasks.some((t) => t.kind === k && !t.done)) return; set((s) => ({ plan: { ...s.plan, tasks: s.plan.tasks.map((t) => (t.kind === k ? { ...t, done: true } : t)) } })); },
  ensureToday: () => { const k = dayKey(), s = get(); if (!s.profile.onboarded) return; if (!s.daily[k]) set((x) => ({ daily: { ...x.daily, [k]: { id: dailyFor(x, k), done: false } } })); if (s.plan.day !== k) set((x) => ({ plan: { day: k, tasks: buildPlan(x) } })); },
  replan: () => set((s) => ({ plan: { day: dayKey(), tasks: buildPlan(s).map((t) => ({ ...t, done: s.plan.day === dayKey() && !!s.plan.tasks.find((o) => o.kind === t.kind)?.done })) } })),
  addCustom: (v: Vocab) => set((s) => ({ custom: [...s.custom.filter((x) => x.id !== v.id), v], cards: { ...s.cards, [v.id]: s.cards[v.id] ?? newCard(v.id) } })),
  delCustom: (id: string) => set((s) => { const cards = { ...s.cards }; delete cards[id]; return { custom: s.custom.filter((x) => x.id !== id), cards, lists: Object.fromEntries(Object.entries(s.lists).map(([k, l]) => [k, l.filter((x) => x !== id)])) }; }),
  list: (name: string, id?: string) => set((s) => { const l = s.lists[name] ?? []; return { lists: { ...s.lists, [name]: id ? (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]) : l } }; }),
  delList: (name: string) => set((s) => { const lists = { ...s.lists }; delete lists[name]; return { lists }; }),
  writing: (w: State["writings"][number], level: Level) => { const isNew = !get().writings.some((x) => x.id === w.id); set((s) => { const k = s.skills.writing, a = k.n < 6 ? 1 / (k.n + 1) : 0.1, l = { A1: 25, A2: 50, B1: 75, B2: 100 }[level]; return { writings: [w, ...s.writings.filter((x) => x.id !== w.id)].slice(0, 60), ...(isNew ? { skills: { ...s.skills, writing: { v: k.v + a * (w.self * l * 0.8 - k.v), n: k.n + 1 } } } : {}) }; }); if (isNew) act.xp(XP.lesson, 10); },
  buy: (id: string, price: number) => { const s = get(); if (s.designs.includes(id) || s.coins < price) return false; set((x) => ({ designs: [...x.designs, id], coins: x.coins - price, settings: { ...x.settings, design: id } })); return true; },
  record: (k: "timed" | "memory", v: number) => { const old = get().records[k], better = k === "memory" ? !old || v < old : v > old; if (better) set((s) => ({ records: { ...s.records, [k]: v } })); return better; },
  weekly: () => { const k = weekStart(dayKey()); if (get().weekly[k]) return; set((s) => ({ weekly: { ...s.weekly, [k]: true } })); act.xp(XP.week, 50); toast("Wochenchallenge geschafft!", `+${XP.week} XP und 50 Münzen`, true); },
  surprise: () => { set(() => ({ surprise: dayKey() })); act.xp(0, 15); },
  replace: (s: Partial<State>) => useStore.setState((c) => ({ ...c, ...s, toast: null })),
  reset: () => useStore.setState({ ...initial() }),
};
