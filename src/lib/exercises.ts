import { GRAMMAR } from "@/content/grammar"; import { LESSONS } from "@/content/lessons"; import { LISTENING } from "@/content/listening";
import { VOCAB, withArticle, startsVowel } from "@/content/vocab";
import { conjugate, PERSONS, TENSES, type Tense } from "./conjugate"; import { shuffle } from "./dates"; import { tokenize } from "./tokens";
import type { DailySentence, GrammarTopic, Level, Pair, Skill, Vocab } from "./types";
export type Kind = "mc" | "pairs" | "order" | "cloze" | "dictation" | "listen" | "toFr" | "toDe" | "image" | "article" | "conj" | "speak" | "detective" | "synonym" | "transform" | "grammar" | "reading";
export const KIND_LABEL: Record<Kind, string> = { mc: "Bedeutung wählen", pairs: "Paare verbinden", order: "Satzpuzzle", cloze: "Lückentext", dictation: "Diktat", listen: "Hörverständnis", toFr: "Auf Französisch", toDe: "Auf Deutsch", image: "Bild und Wort", article: "Artikeltraining", conj: "Konjugation", speak: "Nachsprechen", detective: "Fehlerdetektiv", synonym: "Synonyme", transform: "Satzumformung", grammar: "Grammatik", reading: "Leseverständnis" };
export interface Exercise {
  id: string; kind: Kind; skill: Skill; prompt: string; fr: string; de: string; level: Level;
  show?: string; showFr?: boolean; audio?: string; options?: string[]; optionsFr?: boolean; answers: string[]; lang: "fr" | "de"; why: string; rule: string; tag?: string;
  vocab?: string; icon?: string; pairs?: Pair[]; words?: string[]; text?: string; repeat?: boolean;
}
const uid = (() => { let n = 0; return (p: string) => `${p}-${Date.now().toString(36)}-${n++}`; })();
const others = (v: Vocab, pool: Vocab[], n: number, ok: (x: Vocab) => boolean = () => true) => {
  const c = shuffle(pool.filter((x) => x.id !== v.id && x.de !== v.de && x.fr !== v.fr && ok(x)));
  return [...c.filter((x) => x.pos === v.pos), ...c.filter((x) => x.pos !== v.pos)].slice(0, n);
};
const wordRule = (v: Vocab) => v.pos === "n" ? `Merk dir das Paar: ${withArticle(v)}${v.plural ? `, ${v.plural}` : ""}.` : v.pos === "v" && v.coll[0] ? `Typisch: ${v.coll[0]}.` : v.ant[0] ? `Gegenteil: ${v.ant[0]}.` : `Im Satz: ${v.ex[0].fr}`;
const V = (v: Vocab) => ({ level: v.level, vocab: v.id, fr: withArticle(v), de: v.de, rule: wordRule(v) });
const E = (v: Vocab, e: Pair) => ({ level: v.level, vocab: v.id, fr: e.fr, de: e.de, rule: wordRule(v) });
export const mk = {
  mc: (v: Vocab, pool = VOCAB): Exercise => ({ id: uid("mc"), kind: "mc", skill: "vocabPassive", prompt: "Was bedeutet das?", ...V(v), show: withArticle(v), showFr: true, options: shuffle([v.de, ...others(v, pool, 3).map((x) => x.de)]), answers: [v.de], lang: "de", why: `«${withArticle(v)}» heisst «${v.de}».` }),
  mcFr: (v: Vocab, pool = VOCAB): Exercise => ({ id: uid("mc"), kind: "mc", skill: "vocabPassive", prompt: "Wie heisst das auf Französisch?", ...V(v), show: v.de, options: shuffle([withArticle(v), ...others(v, pool, 3).map(withArticle)]), optionsFr: true, answers: [withArticle(v)], lang: "fr", why: `«${v.de}» heisst «${withArticle(v)}».` }),
  image: (v: Vocab, pool = VOCAB): Exercise => ({ id: uid("im"), kind: "image", skill: "vocabPassive", prompt: "Was siehst du?", ...V(v), icon: v.icon, options: shuffle([withArticle(v), ...others(v, pool, 3, (x) => !!x.icon && x.icon !== v.icon).map(withArticle)]), optionsFr: true, answers: [withArticle(v)], lang: "fr", why: `Das Bild zeigt «${withArticle(v)}», ${v.de}.` }),
  listen: (v: Vocab, pool = VOCAB): Exercise => { const e = v.ex[Math.floor(Math.random() * 2)]; return { id: uid("li"), kind: "listen", skill: "listening", prompt: "Hör zu. Was bedeutet der Satz?", ...E(v, e), audio: e.fr, options: shuffle([e.de, ...others(v, pool, 2).map((x) => x.ex[0].de)]), answers: [e.de], lang: "de", why: "Hör den Satz noch einmal und lies mit." }; },
  dictation: (v: Vocab): Exercise => { const e = [...v.ex].sort((a, b) => a.fr.length - b.fr.length)[0]; return { id: uid("di"), kind: "dictation", skill: "listening", prompt: "Schreib, was du hörst", ...E(v, e), audio: e.fr, answers: [e.fr], lang: "fr", why: `Bedeutung: ${e.de}`, tag: "Diktat" }; },
  toFrWord: (v: Vocab): Exercise => ({ id: uid("fr"), kind: "toFr", skill: "vocabActive", prompt: v.pos === "n" ? "Auf Französisch, mit Artikel" : "Auf Französisch", ...V(v), show: v.de, answers: [withArticle(v), ...(v.pos === "n" ? [`${v.gender === "f" ? "une" : "un"} ${v.fr}`] : []), ...(v.fr === "bonjour" ? [] : v.syn.filter((s) => VOCAB.some((x) => x.fr === s && x.de === v.de)))], lang: "fr", why: `«${v.de}» heisst «${withArticle(v)}».` }),
  toFr: (v: Vocab): Exercise => { const e = [...v.ex].sort((a, b) => a.fr.length - b.fr.length)[0]; return { id: uid("fr"), kind: "toFr", skill: "writing", prompt: "Übersetze ins Französische", ...E(v, e), show: e.de, answers: [e.fr], lang: "fr", why: `Achte auf «${v.fr}».` }; },
  toDe: (v: Vocab): Exercise => { const e = v.ex[1]; return { id: uid("de"), kind: "toDe", skill: "reading", prompt: "Übersetze ins Deutsche", ...E(v, e), show: e.fr, showFr: true, answers: [e.de], lang: "de", why: `«${v.fr}» heisst hier «${v.de}».` }; },
  order: (p: Pair, level: Level, vocab?: string): Exercise => ({ id: uid("or"), kind: "order", skill: "writing", prompt: "Bring die Wörter in die richtige Reihenfolge", fr: p.fr, de: p.de, level, vocab, show: p.de, words: shuffle(p.fr.replace(/\s+([?!:;»])/g, "$1").replace(/[.!?,;:«»]/g, "").trim().split(/\s+/)), answers: [p.fr], lang: "fr", why: "Im Aussagesatz gilt: Subjekt, Verb, Ergänzung.", rule: "Pronomen und «ne» stehen vor dem Verb.", tag: "Wortstellung" }),
  cloze: (v: Vocab, pool = VOCAB, typed = false): Exercise | null => {
    for (const e of shuffle(v.ex)) {
      const t = tokenize(e.fr), i = t.findIndex((x) => x.word && x.key === v.fr.toLowerCase());
      if (i < 0) continue;
      const q = t.map((x, j) => (j === i ? "___" : x.t)).join("");
      const ans = t[i].t;
      return { id: uid("cl"), kind: "cloze", skill: typed ? "vocabActive" : "vocabPassive", prompt: "Ergänze das fehlende Wort", ...E(v, e), show: q, showFr: true, answers: [ans], lang: "fr", why: `«${v.fr}» heisst «${v.de}».`, ...(typed ? {} : { options: shuffle([ans, ...others(v, pool, 2, (x) => !x.fr.includes(" ")).map((x) => x.fr)]), optionsFr: true }) };
    }
    return null;
  },
  article: (v: Vocab, def = Math.random() < 0.5): Exercise => { const a = def ? v.article! : v.gender === "f" ? "une" : "un"; const shown = def && a !== "l'" ? `${a} ${v.fr}` : def ? `l'${v.fr}` : `${a} ${v.fr}`; return { id: uid("ar"), kind: "article", skill: "grammar", prompt: def ? "Welcher bestimmte Artikel passt?" : "Welcher unbestimmte Artikel passt?", ...V(v), fr: shown, show: `___ ${v.fr}`, showFr: true, options: def ? ["le", "la", "l'"] : ["un", "une"], optionsFr: true, answers: [a], lang: "fr", why: a === "l'" ? "Vor Vokal oder stummem h steht «l'»." : `«${v.fr}» ist ${v.gender === "f" ? "weiblich" : "männlich"}.`, tag: "Artikel" }; },
  conj: (inf: string, tense: Tense, person: number, level: Level = "A1", de = ""): Exercise => { const full = conjugate(inf, tense)[person]; const pre = tense === "subj" ? "que " : ""; const m = full.match(/^(?:que |qu')?(j'|je |tu |il |nous |vous |ils )(.*)$/)!; return { id: uid("co"), kind: "conj", skill: "grammar", prompt: TENSES[tense], fr: full, de, level, show: `${pre}${PERSONS[person]} ___ (${inf})`, showFr: true, answers: [full, m[2]], lang: "fr", why: `${TENSES[tense]} von «${inf}»: ${full}.`, rule: tense === "present" ? "Nous endet auf -ons, vous meist auf -ez." : tense === "imparfait" ? "Stamm der Wir-Form und -ais, -ais, -ait, -ions, -iez, -aient." : tense === "pc" ? "Hilfsverb und Partizip. Bewegung und Reflexives mit «être»." : tense === "futur" ? "Infinitiv und -ai, -as, -a, -ons, -ez, -ont." : tense === "cond" ? "Futurstamm und Endungen des Imparfait." : "Stamm der Sie-Form (ils) und -e, -es, -e, -ions, -iez, -ent.", tag: TENSES[tense] }; },
  speak: (p: Pair, level: Level, vocab?: string): Exercise => ({ id: uid("sp"), kind: "speak", skill: "pronunciation", prompt: "Hör zu und sprich nach", fr: p.fr, de: p.de, level, vocab, audio: p.fr, show: p.fr, showFr: true, answers: [p.fr], lang: "fr", why: "", rule: "" }),
  synonym: (v: Vocab): Exercise => ({ id: uid("sy"), kind: "synonym", skill: "vocabPassive", prompt: "Welches Wort bedeutet etwas Ähnliches?", ...V(v), fr: v.syn[0], show: v.fr, showFr: true, options: shuffle([v.syn[0], ...v.ant.slice(0, 1), ...others(v, VOCAB, 3, (x) => !v.syn.includes(x.fr) && !v.ant.includes(x.fr)).map((x) => x.fr)].slice(0, 4)), optionsFr: true, answers: v.syn, lang: "fr", why: `«${v.fr}» und «${v.syn[0]}» bedeuten beide etwa «${v.de}».` }),
  pairs: (vs: Vocab[]): Exercise => ({ id: uid("pa"), kind: "pairs", skill: "vocabPassive", prompt: "Verbinde die Paare", fr: "", de: "", level: vs[0].level, pairs: vs.map((v) => ({ fr: withArticle(v), de: v.de })), answers: [], lang: "fr", why: "", rule: "" }),
  detective: (l: (typeof LESSONS)[number]): Exercise => ({ id: uid("fe"), kind: "detective", skill: "grammar", prompt: "Ein Fehler steckt im Satz. Schreib ihn richtig.", fr: l.fix.right[0], de: l.fix.de, level: l.level, show: l.fix.wrong, answers: l.fix.right, lang: "fr", why: l.fix.why, rule: l.tip, tag: GRAMMAR.find((g) => g.id === l.grammar)?.tag }),
  transform: (l: (typeof LESSONS)[number]): Exercise => ({ id: uid("tr"), kind: "transform", skill: "grammar", prompt: l.transform.task, fr: l.transform.to[0], de: l.transform.de, level: l.level, show: l.transform.from, showFr: true, answers: l.transform.to, lang: "fr", why: l.transform.why, rule: l.tip, tag: GRAMMAR.find((g) => g.id === l.grammar)?.tag }),
  grammar: (g: GrammarTopic, i: number): Exercise => { const e = g.ex[i], a = e.t === "choice" ? [e.a] : e.a; const clean = e.q.replace(/\s*\([^)]*\)/g, ""); return { id: uid("gr"), kind: "grammar", skill: "grammar", prompt: e.t === "choice" ? "Was passt?" : "Ergänze die Lücke", fr: clean.replace(/\s*___\s*/, (m, o: number) => `${o ? " " : ""}${a[0]}${/'$/.test(a[0]) ? "" : " "}`).replace(/' /g, "'").replace(/\s+\./g, ".").replace(/^J' /, "J'").trim(), de: e.de, level: g.level, show: e.q, showFr: true, options: e.t === "choice" ? shuffle(e.options) : undefined, optionsFr: true, answers: a, lang: "fr", why: e.why, rule: g.mnemonic, tag: g.tag }; },
};
const notNull = <T,>(x: T | null): x is T => x !== null;
/** Lektion: erst erkennen, dann hören, dann selbst produzieren. */
export function lessonExercises(id: string, minutes: number, mic: boolean): Exercise[] {
  const l = LESSONS.find((x) => x.id === id)!, vs = VOCAB.filter((v) => v.theme === id), pool = VOCAB.filter((v) => v.level === l.level), s = shuffle(vs), at = (i: number) => s[i % s.length];
  const nouns = s.filter((v) => v.pos === "n" && v.article !== "les"), icon = s.find((v) => v.icon), verbs = s.filter((v) => v.pos === "v"), g = GRAMMAR.find((x) => x.id === l.grammar);
  const tense: Tense = l.level === "A1" ? "present" : l.level === "A2" ? "pc" : l.level === "B1" ? "cond" : "subj";
  const core: (Exercise | null)[] = [mk.mc(at(0), pool), icon ? mk.image(icon) : mk.mcFr(at(1), pool), mk.pairs(s.slice(0, 5)), mk.listen(at(2), pool), mk.cloze(at(3), pool), nouns[0] ? mk.article(nouns[0]) : null, mk.order([...at(4).ex].sort((a, b) => a.fr.length - b.fr.length)[0], l.level, at(4).id), mk.toFrWord(at(5)), mk.detective(l), verbs[0] ? mk.conj(verbs[0].fr, tense, Math.floor(Math.random() * 6), l.level, verbs[0].de) : null, mk.dictation(at(6)), mic ? mk.speak(at(7).ex[0], l.level, at(7).id) : null, mk.transform(l), mk.toFr(at(0))];
  const more: (Exercise | null)[] = minutes >= 15 ? [mk.cloze(at(1), pool, true), mk.toDe(at(2)), mk.toFrWord(at(3)), g ? mk.grammar(g, Math.floor(Math.random() * g.ex.length)) : null, nouns[1] ? mk.article(nouns[1], false) : null] : [];
  return [...core, ...more].filter(notNull);
}
export function dailyExercises(d: DailySentence, mic: boolean): Exercise[] {
  const t = tokenize(d.fr), long = t.map((x, i) => ({ ...x, i })).filter((x) => x.word && x.key.length > 3), pick = shuffle(long)[0] ?? { ...t[0], i: 0 };
  const base = { fr: d.fr, de: d.de, level: d.level, rule: d.grammar };
  const wrong = shuffle(VOCAB.filter((v) => v.level === d.level)).slice(0, 2).map((v) => v.ex[0].de);
  return [
    { id: uid("d1"), kind: "listen", skill: "listening", prompt: "Hör den Satz. Was bedeutet er?", ...base, audio: d.fr, options: shuffle([d.de, ...wrong]), answers: [d.de], lang: "de", why: d.grammar },
    { id: uid("d2"), kind: "cloze", skill: "vocabActive", prompt: "Ergänze das fehlende Wort", ...base, show: t.map((x, i) => (i === pick.i ? "___" : x.t)).join(""), showFr: true, answers: [pick.t], lang: "fr", why: d.grammar },
    { ...mk.order(d, d.level), rule: d.grammar },
    { id: uid("d4"), kind: "toFr", skill: "writing", prompt: "Übersetze selbstständig", ...base, show: d.de, answers: [d.fr], lang: "fr", why: d.grammar },
    ...(mic ? [mk.speak(d, d.level)] : []),
  ];
}
/** Gemischtes Training nach Schwächen. weight: Fehlerhäufigkeit je Thema. */
export function adaptiveExercises(opts: { level: Level; learned: Vocab[]; weakTags: string[]; weakSkill?: Skill; n: number; mic: boolean; strongTags?: string[] }): Exercise[] {
  const { level, learned, weakTags, weakSkill, n, strongTags = [] } = opts, out: Exercise[] = [];
  const pool = learned.length >= 8 ? learned : VOCAB.filter((v) => v.level === level), s = shuffle(pool), next = () => s[out.length % s.length], nouns = shuffle(pool.filter((v) => v.pos === "n" && v.article !== "les"));
  const levelIdx = ["A1", "A2", "B1", "B2"].indexOf(level), gs = shuffle(GRAMMAR.filter((g) => ["A1", "A2", "B1", "B2"].indexOf(g.level) <= levelIdx));
  for (const tag of weakTags) {
    if (tag === "Artikel" && nouns.length) out.push(...nouns.slice(0, 3).map((v) => mk.article(v)));
    else { const g = gs.find((x) => x.tag === tag); if (g) out.push(...shuffle(g.ex.map((_, i) => i)).slice(0, 2).map((i) => mk.grammar(g, i))); else if (tag === "Wortstellung") out.push(mk.order(next().ex[0], level)); }
  }
  // Mehr Produktion als Auswahl, damit reines Wiedererkennen nicht reicht.
  const makers: (() => Exercise | null)[] = [() => mk.toFrWord(next()), () => mk.cloze(next(), pool, true), () => mk.listen(next()), () => mk.toFr(next()), () => mk.order(next().ex[0], level), () => mk.dictation(next()), () => { const g = gs.find((x) => !strongTags.includes(x.tag)) ?? gs[0]; return mk.grammar(g, Math.floor(Math.random() * g.ex.length)); }, () => mk.toDe(next()), () => mk.mc(next())];
  if (weakSkill === "listening") makers.unshift(() => mk.dictation(next()), () => mk.listen(next()));
  if (weakSkill === "vocabActive" || weakSkill === "writing") makers.unshift(() => mk.toFrWord(next()), () => mk.toFr(next()));
  for (let i = 0; out.length < n && i < n * 4; i++) { const e = makers[i % makers.length](); if (e) out.push(e); }
  return out.slice(0, n);
}
export type TestKind = "chapter" | "mid" | "final";
/** Tests mischen alle Kompetenzen, überwiegend ohne Auswahlantworten. */
export function buildTest(kind: TestKind, level: Level, chapter?: string): Exercise[] {
  const ls = shuffle(LESSONS.filter((l) => l.level === level && (!chapter || l.chapter === chapter))), ids = new Set(ls.map((l) => l.id)), vs = shuffle(VOCAB.filter((v) => ids.has(v.theme)));
  const gs = shuffle(GRAMMAR.filter((g) => kind === "chapter" ? ls.some((l) => l.grammar === g.id) : g.level === level)), at = (i: number) => vs[i % vs.length], q = kind === "chapter" ? 2 : kind === "mid" ? 4 : 6;
  const out: (Exercise | null)[] = []; let i = 0;
  for (let k = 0; k < q; k++) {
    out.push(mk.listen(at(i++)), mk.toFrWord(at(i++)), gs.length ? mk.grammar(gs[k % gs.length], Math.floor(Math.random() * 6)) : null);
    if (k < q - 1 || kind !== "chapter") out.push(mk.toFr(at(i++)));
    if (k % 2 === 0) out.push(mk.dictation(at(i++)), ls[k % ls.length] ? mk.transform(ls[k % ls.length]) : null, mk.toDe(at(i++)));
  }
  if (kind !== "chapter") for (const l of LISTENING.filter((x) => x.level === level).slice(0, kind === "mid" ? 1 : 2)) { const qn = l.questions[0]; out.push({ id: uid("rd"), kind: "reading", skill: "reading", prompt: qn.q, fr: l.lines.map((x) => x.fr).join(" "), de: qn.options[qn.a], level, text: l.lines.map((x) => `${x.s}: ${x.fr}`).join("\n"), options: shuffle(qn.options), answers: [qn.options[qn.a]], lang: "de", why: qn.why, rule: "Such zuerst die Schlüsselwörter der Frage im Text." }); }
  return out.filter(notNull);
}
export function timedExercises(level: Level, learned: Vocab[]): Exercise[] {
  const pool = learned.length >= 12 ? learned : VOCAB.filter((v) => v.level === level);
  return shuffle(pool).flatMap((v, i) => i % 3 === 2 && v.pos === "n" && v.article !== "les" ? [mk.article(v)] : [i % 2 ? mk.mc(v, pool) : mk.mcFr(v, pool)]).slice(0, 60);
}
export { startsVowel };
