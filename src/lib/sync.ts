"use client";
import { create } from "zustand"; import { supabase } from "./supabase"; import { act, initial, useStore, type State } from "./store";
/** Teilt den Lernstand auf Tabellen auf und führt ihn beim Laden wieder zusammen. */
type Row = { key: string; data: unknown; updated_at: string };
const now = () => new Date().toISOString();
export const TABLES = ["profiles", "review_cards", "daily_stats", "learning_results", "error_history", "daily_sentence_log", "conversations", "writings", "user_badges", "user_vocabulary", "favorites", "learner_settings"] as const;
export type Rows = Record<(typeof TABLES)[number], Row[]>;
const map = (o: Record<string, unknown>, u: string): Row[] => Object.entries(o).map(([key, data]) => ({ key, data, updated_at: u }));
export function toRows(s: State): Rows {
  const u = s.updated; return {
    profiles: [{ key: "main", data: s.profile, updated_at: u }], learner_settings: [{ key: "main", data: { settings: { ...s.settings, accessCode: "" }, skills: s.skills, tags: s.tags, xp: s.xp, coins: s.coins, perfect: s.perfect, designs: s.designs, records: s.records, weekly: s.weekly, lists: s.lists, plan: s.plan, surprise: s.surprise, pronScores: s.pronScores }, updated_at: u }],
    review_cards: Object.values(s.cards).map((c) => ({ key: c.id, data: c, updated_at: c.updated })), daily_stats: map(s.days, u),
    learning_results: [...map(s.lessons, u).map((r) => ({ ...r, key: `lesson:${r.key}` })), ...map(s.grammar, u).map((r) => ({ ...r, key: `grammar:${r.key}` })), ...map(s.listening, u).map((r) => ({ ...r, key: `listening:${r.key}` })), ...map(s.stories, u).map((r) => ({ ...r, key: `stories:${r.key}` })), ...map(s.pron, u).map((r) => ({ ...r, key: `pron:${r.key}` })), ...map(s.tests, u).map((r) => ({ ...r, key: `tests:${r.key}` }))],
    error_history: s.mistakes.map((m) => ({ key: m.id, data: m, updated_at: m.at })), daily_sentence_log: map(s.daily, u), conversations: s.conversations.map((c) => ({ key: c.id, data: c, updated_at: c.at })), writings: s.writings.map((w) => ({ key: w.id, data: w, updated_at: w.at })), user_badges: map(s.badges, u), user_vocabulary: s.custom.map((v) => ({ key: v.id, data: v, updated_at: u })), favorites: s.favSent.map((id) => ({ key: id, data: true, updated_at: u })),
  };
}
const obj = (r: Row[]) => Object.fromEntries(r.map((x) => [x.key, x.data]));
export function fromRows(r: Rows): Partial<State> | null {
  if (!r.profiles.length) return null; const pick = (p: string) => Object.fromEntries(r.learning_results.filter((x) => x.key.startsWith(p + ":")).map((x) => [x.key.slice(p.length + 1), x.data]));
  return { ...(r.learner_settings[0]?.data as Partial<State>), profile: r.profiles[0].data as State["profile"], updated: r.profiles[0].updated_at, cards: obj(r.review_cards) as State["cards"], days: obj(r.daily_stats) as State["days"], lessons: pick("lesson") as State["lessons"], grammar: pick("grammar") as State["grammar"], listening: pick("listening") as State["listening"], stories: pick("stories") as State["stories"], pron: pick("pron") as State["pron"], tests: pick("tests") as State["tests"], mistakes: r.error_history.map((x) => x.data) as State["mistakes"], daily: obj(r.daily_sentence_log) as State["daily"], conversations: r.conversations.map((x) => x.data) as State["conversations"], writings: r.writings.map((x) => x.data) as State["writings"], badges: obj(r.user_badges) as State["badges"], custom: r.user_vocabulary.map((x) => x.data) as State["custom"], favSent: r.favorites.map((x) => x.key) };
}
/** Zusammenführen ohne Datenverlust: je Eintrag gewinnt der weiter fortgeschrittene oder neuere Stand. */
export function mergeStates(a: State, b: Partial<State>): State {
  const newer = Date.parse(b.updated ?? "0") > Date.parse(a.updated) ? { ...a, ...b } : a, O = <T,>(x: Record<string, T>, y: Record<string, T> | undefined, f: (p: T, q: T) => T) => { const o = { ...x }; for (const [k, v] of Object.entries(y ?? {})) o[k] = k in o ? f(o[k], v) : v; return o; }, L = <T extends { id: string }>(x: T[], y: T[] = []) => [...new Map([...y, ...x].map((i) => [i.id, i])).values()];
  const mx = (p: Record<string, number | boolean>, q: Record<string, number | boolean>) => Object.fromEntries(Object.keys({ ...p, ...q }).map((k) => [k, typeof (p[k] ?? q[k]) === "boolean" ? !!p[k] || !!q[k] : Math.max(Number(p[k] ?? 0), Number(q[k] ?? 0))]));
  const byAt = <T extends { at: string }>(xs: T[]) => xs.sort((p, q) => (p.at < q.at ? 1 : -1));
  return { ...newer, settings: { ...newer.settings, accessCode: a.settings.accessCode }, toast: null, cards: O(a.cards, b.cards, (p, q) => (p.updated >= q.updated ? p : q)), days: O(a.days, b.days, (p, q) => mx(p as never, q as never) as never), lessons: O(a.lessons, b.lessons, (p, q) => ({ best: Math.max(p.best, q.best), n: Math.max(p.n, q.n), at: p.at > q.at ? p.at : q.at, perfect: p.perfect || q.perfect })), grammar: O(a.grammar, b.grammar, (p, q) => (p.n >= q.n ? p : q)), listening: O(a.listening, b.listening, (p, q) => (p.score >= q.score ? p : q)), stories: O(a.stories, b.stories, (p, q) => [...new Set([...p, ...q])]), pron: O(a.pron, b.pron, (p, q) => (p > q ? p : q)), tests: O(a.tests, b.tests, (p, q) => (p.passed === q.passed ? (p.score >= q.score ? p : q) : p.passed ? p : q)), daily: O(a.daily, b.daily, (p, q) => (q.done && !p.done ? q : p)), badges: { ...b.badges, ...a.badges }, xp: Math.max(a.xp, b.xp ?? 0), mistakes: byAt(L(newer === a ? a.mistakes : (b.mistakes ?? []), [])).slice(0, 200), conversations: byAt(L(a.conversations, b.conversations)).slice(0, 100), writings: byAt(L(a.writings, b.writings)), custom: newer === a ? a.custom : (b.custom ?? []), designs: [...new Set([...a.designs, ...(b.designs ?? [])])] };
}
export const useSync = create<{ email: string; state: "aus" | "bereit" | "läuft" | "fehler"; last: string; error: string }>(() => ({ email: "", state: "aus", last: "", error: "" }));
let busy = false, sent: Record<string, string> = {}, uid = "";
async function pull(): Promise<Partial<State> | null> { const out = {} as Rows; await Promise.all(TABLES.map(async (t) => { const rows: Row[] = []; for (let i = 0; ; i += 1000) { const { data, error } = await supabase!.from(t).select("key,data,updated_at").order("key").range(i, i + 999); if (error) throw error; rows.push(...(data as Row[])); if (data.length < 1000) break; } out[t] = rows; rows.forEach((r) => (sent[`${t}/${r.key}`] = JSON.stringify(r.data))); })); return fromRows(out); }
async function push(s: State) {
  const rows = toRows(s), keep = new Set<string>(); for (const t of TABLES) { const ch = rows[t].filter((r) => { keep.add(`${t}/${r.key}`); return sent[`${t}/${r.key}`] !== JSON.stringify(r.data); }); for (let i = 0; i < ch.length; i += 500) { const { error } = await supabase!.from(t).upsert(ch.slice(i, i + 500).map((r) => ({ ...r, user_id: uid }))); if (error) throw error; } ch.forEach((r) => (sent[`${t}/${r.key}`] = JSON.stringify(r.data))); }
  for (const t of ["error_history", "user_vocabulary", "favorites", "review_cards"] as const) { const gone = Object.keys(sent).filter((k) => k.startsWith(t + "/") && !keep.has(k)); if (gone.length) { const { error } = await supabase!.from(t).delete().in("key", gone.slice(0, 200).map((k) => k.slice(t.length + 1))); if (error) throw error; gone.slice(0, 200).forEach((k) => delete sent[k]); } }
}
export async function syncNow(first = false) {
  if (!supabase || busy || !uid) return; busy = true; useSync.setState({ state: "läuft" });
  try { if (first) { sent = {}; const r = await pull(); if (r) act.replace(mergeStates(useStore.getState(), r)); } await push(useStore.getState()); useSync.setState({ state: "bereit", last: now(), error: "" }); } catch (e) { useSync.setState({ state: "fehler", error: (e as Error).message ?? "Unbekannter Fehler" }); } finally { busy = false; }
}
export function startSync() {
  if (!supabase) return () => {}; let t: ReturnType<typeof setTimeout>;
  const { data } = supabase.auth.onAuthStateChange((_e, ses) => { const n = ses?.user.id ?? "", fresh = n && n !== uid; uid = n; useSync.setState({ email: ses?.user.email ?? "", state: n ? "bereit" : "aus" }); if (fresh) setTimeout(() => void syncNow(true), 0); });
  const off = useStore.subscribe((s, p) => { if (s.rev !== p.rev && uid) { clearTimeout(t); t = setTimeout(() => void syncNow(), 4000); } }), on = () => void syncNow(true); window.addEventListener("online", on);
  return () => { data.subscription.unsubscribe(); off(); clearTimeout(t); window.removeEventListener("online", on); };
}
export const hasLocal = () => useStore.getState().updated !== initial().updated;
/** Löscht alle eigenen Zeilen in der Cloud. Gibt im Fehlerfall den Grund zurück. */
export async function wipeCloud(): Promise<string> { if (!supabase || !uid) return ""; for (const t of TABLES) { const { error } = await supabase.from(t).delete().eq("user_id", uid); if (error) return error.message; } sent = {}; return ""; }
