import { GRAMMAR } from "@/content/grammar"; import { LESSONS } from "@/content/lessons"; import { LISTENING } from "@/content/listening"; import { PRON } from "@/content/extra"; import { VOCAB } from "@/content/vocab";
import { dayKey } from "./dates"; import { isDue, isLearned } from "./srs"; import { LEVELS, type Level, type Skill, SKILL_LABEL } from "./types"; import type { State } from "./store";
export type TaskKind = "review" | "new" | "grammar" | "listening" | "speak" | "challenge" | "sentence" | "mistakes";
export interface PlanTask { kind: TaskKind; label: string; min: number; to: string; done: boolean; why?: string }
export const workLevel = (s: Pick<State, "profile">): Level => (s.profile.level === "A0" ? "A1" : s.profile.level);
/** Lernstufe: Das erreichte Niveau ist abgeschlossen, gelernt wird auf dem nächsten. */
export const studyLevel = (s: Pick<State, "profile" | "tests">): Level => { const l = s.profile.level; if (l === "A0") return "A1"; const i = LEVELS.indexOf(l); return LEVELS[Math.min(3, i + 1)]; };
export const nextLesson = (s: Pick<State, "profile" | "tests" | "lessons">) => { const from = LEVELS.indexOf(studyLevel(s)); return LESSONS.find((l) => LEVELS.indexOf(l.level) >= from && !s.lessons[l.id]) ?? LESSONS.find((l) => !s.lessons[l.id]) ?? [...LESSONS].sort((a, b) => (s.lessons[a.id]?.best ?? 0) - (s.lessons[b.id]?.best ?? 0))[0]; };
export const nextGrammar = (s: Pick<State, "profile" | "tests" | "grammar" | "tags">) => {
  const k = dayKey(), due = GRAMMAR.find((g) => s.grammar[g.id] && s.grammar[g.id].due <= k); if (due) return { g: due, repeat: true };
  const max = LEVELS.indexOf(studyLevel(s)), weak = weakTags(s).map((t) => GRAMMAR.find((g) => g.tag === t && !s.grammar[g.id] && LEVELS.indexOf(g.level) <= max)).find(Boolean); if (weak) return { g: weak, repeat: false };
  return { g: GRAMMAR.find((g) => !s.grammar[g.id] && LEVELS.indexOf(g.level) >= max) ?? GRAMMAR.find((g) => !s.grammar[g.id]) ?? GRAMMAR[0], repeat: false };
};
export const weakTags = (s: Pick<State, "tags">) => Object.entries(s.tags).filter(([, v]) => v.bad >= 1.5 && v.bad / (v.bad + v.ok) > 0.3).sort((a, b) => b[1].bad - a[1].bad).map(([k]) => k);
export const strongTags = (s: Pick<State, "tags">) => Object.entries(s.tags).filter(([, v]) => v.ok >= 6 && v.ok / (v.bad + v.ok) > 0.9).map(([k]) => k);
export const weakestSkill = (s: Pick<State, "skills">): Skill | undefined => (Object.entries(s.skills) as [Skill, { v: number; n: number }][]).filter(([, v]) => v.n >= 5).sort((a, b) => a[1].v - b[1].v)[0]?.[0];
export const dueCards = (s: Pick<State, "cards">) => Object.values(s.cards).filter((c) => isDue(c)).sort((a, b) => a.stability - b.stability);
/** 5–15 neue Wörter, weniger bei vielen Wiederholungen oder tiefer Trefferquote. */
export function newPerDay(s: Pick<State, "profile" | "days" | "cards">) {
  const base = s.profile.minutes <= 5 ? 5 : s.profile.minutes <= 10 ? 6 : s.profile.minutes <= 20 ? 8 : s.profile.minutes <= 30 ? 10 : s.profile.minutes <= 45 ? 12 : 15;
  const last = Object.entries(s.days).sort().slice(-5).map(([, d]) => d), n = last.reduce((a, d) => a + d.n, 0), q = n > 20 ? last.reduce((a, d) => a + d.ok, 0) / n : 0.8;
  return Math.max(5, Math.min(15, Math.round(base * (q < 0.6 ? 0.6 : q > 0.92 ? 1.2 : 1) * (dueCards(s).length > 40 ? 0.6 : 1))));
}
export function buildPlan(s: State): PlanTask[] {
  const m = s.profile.minutes, due = dueCards(s).length, t: PlanTask[] = [], T = (kind: TaskKind, label: string, min: number, to: string, why?: string) => t.push({ kind, label, min, to, why, done: false });
  const l = nextLesson(s), g = nextGrammar(s), weak = weakestSkill(s), k = dayKey(), mist = s.mistakes.filter((x) => x.due <= k).length;
  const unit = Math.max(1, Math.round(m / 6));
  T("sentence", "Satz des Tages", m <= 5 ? 2 : 3, "/satz");
  if (due) T("review", `${Math.min(due, m * 2)} Vokabeln wiederholen`, Math.max(2, Math.min(unit + 1, Math.ceil(Math.min(due, m * 2) / 4))), "/vokabeln/wiederholen");
  T("new", `Lektion: ${l.title}`, Math.max(3, unit + 1), `/lernen/lektion/${l.id}`, `${newPerDay(s)} neue Wörter pro Tag sind für dich gerade richtig.`);
  if (m >= 10 && mist >= 3) T("mistakes", `${Math.min(10, mist)} Fehler aufarbeiten`, 2, "/training/fehler");
  const opt: [TaskKind, string, string, Skill[]][] = [["grammar", g.repeat ? `Auffrischen: ${g.g.title}` : `Grammatik: ${g.g.title}`, `/lernen/grammatik/${g.g.id}`, ["grammar", "writing"]], ["listening", "Hörverständnis trainieren", `/lernen/hoeren/${nextListening(s).id}`, ["listening", "reading"]], ["speak", "Aussprache üben", `/sprechen/aussprache/${nextPron(s).id}`, ["speaking", "pronunciation"]], ["challenge", "Tageschallenge", "/training/challenge", ["vocabPassive", "vocabActive"]]];
  opt.sort((a, b) => +b[3].includes(weak!) - +a[3].includes(weak!));
  const n = m <= 5 ? 0 : m <= 10 ? 2 : 4;
  for (const [kind, label, to, sk] of opt.slice(0, n)) T(kind, label, Math.max(2, unit), to, weak && sk.includes(weak) ? `Priorität: ${SKILL_LABEL[weak]}` : undefined);
  const extra = m - t.reduce((a, x) => a + x.min, 0); if (extra > 0) t.find((x) => x.kind === "new")!.min += extra;
  return t;
}
export const nextListening = (s: Pick<State, "profile" | "tests" | "listening">) => { const i = LEVELS.indexOf(studyLevel(s)); return LISTENING.find((l) => !s.listening[l.id] && LEVELS.indexOf(l.level) >= i) ?? LISTENING.find((l) => !s.listening[l.id]) ?? [...LISTENING].sort((a, b) => (s.listening[a.id].at < s.listening[b.id].at ? -1 : 1))[0]; };
export const nextPron = (s: Pick<State, "pron">) => PRON.find((p) => !s.pron[p.id]) ?? [...PRON].sort((a, b) => (s.pron[a.id] < s.pron[b.id] ? -1 : 1))[0];
/** Fortschritt zum nächsten Niveau. Ohne bestandenen Abschlusstest bleibt er bei höchstens 95 %. */
export function levelProgress(s: State) {
  const l = studyLevel(s), ls = LESSONS.filter((x) => x.level === l), gs = GRAMMAR.filter((x) => x.level === l), vs = VOCAB.filter((x) => x.level === l);
  const a = ls.filter((x) => s.lessons[x.id]).length / ls.length, b = gs.filter((x) => (s.grammar[x.id]?.score ?? 0) >= 0.7).length / gs.length, c = vs.filter((v) => s.cards[v.id] && isLearned(s.cards[v.id])).length / vs.length;
  const done = !!s.tests[`final-${l}`]?.passed; return { level: l, pct: done ? 100 : Math.min(95, Math.round((a * 0.4 + b * 0.25 + c * 0.35) * 100)), lessons: a, grammar: b, vocab: c, done };
}
