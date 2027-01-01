import { createEmptyCard, fsrs, Rating, State, type Card } from "ts-fsrs";
/** FSRS-Wiederholung. Karten liegen als JSON im Speicher, Daten als ISO-Text. */
const engine = fsrs({ request_retention: 0.9, maximum_interval: 365, enable_fuzz: true });
export type Rate = "again" | "hard" | "good" | "easy";
const R = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy } as const;
export interface SrsCard {
  id: string; due: string; stability: number; difficulty: number; scheduled_days: number; learning_steps: number; reps: number; lapses: number; state: number; last?: string;
  fav: boolean; passOk: number; passN: number; actOk: number; actN: number; ms: number; updated: string; added: string;
}
const toLib = (c: SrsCard) => ({ due: new Date(c.due), stability: c.stability, difficulty: c.difficulty, scheduled_days: c.scheduled_days, learning_steps: c.learning_steps, reps: c.reps, lapses: c.lapses, state: c.state as State, last_review: c.last ? new Date(c.last) : undefined });
const merge = (c: SrsCard, l: Card, now: Date): SrsCard => ({ ...c, due: new Date(l.due).toISOString(), stability: l.stability, difficulty: l.difficulty, scheduled_days: l.scheduled_days, learning_steps: l.learning_steps, reps: l.reps, lapses: l.lapses, state: l.state, last: l.last_review ? new Date(l.last_review).toISOString() : undefined, updated: now.toISOString() });
export function newCard(id: string, now = new Date()): SrsCard {
  return merge({ id, fav: false, passOk: 0, passN: 0, actOk: 0, actN: 0, ms: 0, added: now.toISOString() } as SrsCard, createEmptyCard(now), now);
}
export const review = (c: SrsCard, rate: Rate, now = new Date()) => merge(c, engine.next(toLib(c), now, R[rate]).card, now);
export function preview(c: SrsCard, now = new Date()): Record<Rate, string> {
  const f = (r: Rate) => { const m = Math.max(1, Math.round((new Date(engine.next(toLib(c), now, R[r]).card.due).getTime() - now.getTime()) / 6e4)); return m < 60 ? `${m} Min.` : m < 1440 ? `${Math.round(m / 60)} Std.` : m < 43200 ? `${Math.round(m / 1440)} T.` : `${Math.round(m / 43200)} Mt.`; };
  return { again: f("again"), hard: f("hard"), good: f("good"), easy: f("easy") };
}
export type Status = "Neu" | "In Bearbeitung" | "Wiederholen" | "Gefestigt" | "Unsicher";
export function status(c?: SrsCard): Status {
  if (!c || c.state === State.New) return "Neu";
  if (c.state === State.Relearning || (c.lapses >= 3 && c.stability < 10)) return "Unsicher";
  if (c.state === State.Learning) return "In Bearbeitung";
  return c.stability >= 21 ? "Gefestigt" : "Wiederholen";
}
export const isDue = (c: SrsCard, now = Date.now()) => c.state !== State.New && Date.parse(c.due) <= now;
/** Gelernt: mindestens einmal erfolgreich aus der Lernphase gekommen. Aktiv: mehrfach selbst produziert. */
export const isLearned = (c: SrsCard) => c.state === State.Review || c.state === State.Relearning;
export const isActive = (c: SrsCard) => isLearned(c) && c.actOk >= 2 && c.actOk / Math.max(1, c.actN) >= 0.6;
