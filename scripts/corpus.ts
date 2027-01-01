// Sammelt jeden französischen Text der App (Grundlage für Wörterbuch und Prüfung).
import { VOCAB, withArticle } from "../src/content/vocab"; import { LESSONS } from "../src/content/lessons"; import { GRAMMAR } from "../src/content/grammar";
import { DAILY } from "../src/content/daily"; import { SCENARIOS } from "../src/content/scenarios"; import { LISTENING, STORIES } from "../src/content/listening"; import { PRON, PLACEMENT, WRITING, DELF } from "../src/content/extra";
export const texts: string[] = [
  ...VOCAB.flatMap((v) => [withArticle(v), v.plural ?? "", v.fem ?? "", ...v.ex.map((e) => e.fr), ...v.syn, ...v.ant, ...v.coll]),
  ...LESSONS.flatMap((l) => [l.fr, ...l.fix.right, l.transform.from, ...l.transform.to]),
  ...GRAMMAR.flatMap((g) => [...g.examples.map((e) => e.fr), ...g.mistakes.map((m) => m.good), ...(g.table ? g.table.rows.flatMap((r) => g.table!.frCols.map((c) => r[c])) : []), ...g.ex.map((e) => e.q.replace(/\(.*?\)/g, "").replace(/\s*___\s*/, ` ${e.t === "choice" ? e.a : e.a[0]} `))]),
  ...DAILY.map((d) => d.fr), ...SCENARIOS.flatMap((s) => [s.end.fr, ...s.turns.flatMap((t) => [t.c.fr, ...t.options.filter((o) => o.ok).map((o) => o.fr)])]),
  ...LISTENING.flatMap((l) => [l.title, ...l.lines.map((x) => x.fr), ...l.key]), ...STORIES.flatMap((s) => [s.title, ...Object.values(s.nodes).flatMap((n) => [...n.text.map((t) => t.fr), ...(n.choices ?? []).map((c) => c.fr)])]),
  ...PRON.flatMap((p) => [p.sentence.fr, ...p.words.map((w) => w.fr), ...p.minimal.flatMap((m) => [m[0].fr, m[1].fr])]),
  ...PLACEMENT.flatMap((p) => [p.audio ?? "", p.text ?? "", ...(p.skill === "order" || p.skill === "writing" ? p.a : [])]),
  ...WRITING.flatMap((w) => w.phrases.map((p) => p.fr)), ...DELF.article.paras.map((p) => p.fr), ...DELF.article.questions.flatMap((q) => [q.q, ...q.options]), ...DELF.oral.flatMap((o) => [o.title, o.text, ...o.follow.map((f) => f.fr)]),
];
