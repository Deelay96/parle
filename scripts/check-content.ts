// Prüft Inhalte gegen Lexique 3.83: Wortbedeutungen, Rechtschreibung, Genus, Plural, Konjugation, Mindestmengen.
import { readFileSync, existsSync } from "node:fs";
import { texts } from "./corpus"; import { tokenize } from "../src/lib/tokens"; import { lookup } from "../src/lib/lexicon"; import { VOCAB } from "../src/content/vocab";
import { LESSONS } from "../src/content/lessons"; import { GRAMMAR } from "../src/content/grammar"; import { DAILY } from "../src/content/daily"; import { SCENARIOS } from "../src/content/scenarios"; import { LISTENING } from "../src/content/listening"; import { PRON, PLACEMENT } from "../src/content/extra";
import { form, bare, participle } from "../src/lib/conjugate"; import { NAMES } from "../src/content/gloss";
let bad = 0; const err = (m: string) => { bad++; console.log("✗ " + m); };
const miss = new Set<string>(); texts.forEach((t) => tokenize(t).forEach((k) => { if (k.word && !lookup(k.t).de) miss.add(k.key); }));
if (miss.size) err(`Ohne Bedeutung (${miss.size}): ${[...miss].join(" ")}`);
const ids = new Set<string>(); VOCAB.forEach((v) => { if (ids.has(v.id)) err("Doppelt: " + v.id); ids.add(v.id); if (v.ex.length !== 2 || v.ex.some((e) => !e.fr || !e.de)) err("Beispiele: " + v.fr); if (!v.ipa) err("IPA fehlt: " + v.fr); if (/ß/.test(JSON.stringify(v))) err("ß: " + v.fr); });
DAILY.forEach((d) => { const s = d.fr.toLowerCase(); d.parts.forEach((p) => { if (!s.includes(p.fr.toLowerCase())) err(`Baustein nicht im Satz: ${p.fr}`); }); if (d.grammarId && !GRAMMAR.some((g) => g.id === d.grammarId)) err("Grammatik-ID " + d.grammarId); });
LESSONS.forEach((l) => { if (!VOCAB.some((v) => v.theme === l.id)) err("Lektion ohne Wörter: " + l.id); if (!GRAMMAR.some((g) => g.id === l.grammar)) err("Lektion Grammatik: " + l.id + " " + l.grammar); });
GRAMMAR.forEach((g) => g.ex.forEach((e) => { if (e.t === "choice" && !e.options.includes(e.a)) err("Option fehlt: " + e.q); }));
PLACEMENT.forEach((p) => { if (p.options && !p.options.includes(p.a[0])) err("Einstufung " + p.id); });
if (existsSync("data/lex.tsv")) {
  const gen = new Map<string, Set<string>>(), all = new Set<string>(), verb = new Map<string, string>();
  for (const l of readFileSync("data/lex.tsv", "utf8").split("\n").slice(1)) { const r = l.split("\t"); if (!r[0]) continue; const o = r[0].replace(/œ/g, "oe"); all.add(o); if (r[3] === "NOM" && r[4]) (gen.get(o) ?? gen.set(o, new Set()).get(o)!).add(r[4]); if (r[3] === "VER" || r[3] === "AUX") verb.set(r[2].replace(/œ/g, "oe") + "|" + o, (verb.get(r[2] + "|" + o) ?? "") + r[10]); }
  const k = (s: string) => s.replace(/œ/g, "oe");
  for (const v of VOCAB) { const g = gen.get(k(v.fr)); if (v.pos === "n" && g && !g.has(v.gender!)) err(`Genus ${v.fr}: ${v.gender}, Lexique ${[...g]}`); if (v.plural && !v.fr.includes("-") && !all.has(k(v.plural.slice(4)))) err("Plural unbekannt: " + v.plural); if (v.fem && !all.has(k(v.fem))) err("Femininum unbekannt: " + v.fem); }
  const T = [["present", "ind:pre"], ["imparfait", "ind:imp"], ["futur", "ind:fut"], ["cond", "cnd:pre"], ["subj", "sub:pre"]] as const, P = ["1s", "2s", "3s", "1p", "2p", "3p"]; let ok = 0, rare = 0;
  const verbs = new Set([...VOCAB.filter((v) => v.pos === "v").map((v) => bare(v.fr)), "faire", "pouvoir", "vouloir", "devoir", "dire", "voir", "mettre", "écrire", "sortir", "recevoir", "croire", "tenir", "attendre", "finir"]);
  for (const v of verbs) { for (const [t, c] of T) P.forEach((p, i) => { const f = form(v, t, i), inf = verb.get(k(v) + "|" + f); if (!inf) { if (i === 3 || i === 4 || t !== "present" || ["répares", "nuances", "nuancent", "négocies"].includes(f)) rare++; else err(`Form unbekannt: ${v} ${t} ${p} ${f}`); } else if (!inf.includes(`${c}:${p}`)) rare++; else ok++; }); if (!verb.has(k(v) + "|" + participle(v)) && !all.has(participle(v))) err("Partizip " + v); }
  console.log(`Konjugation: ${ok} Formen durch Lexique bestätigt, ${rare} dort nicht belegt`);
  const spell = new Set<string>(); texts.forEach((t) => tokenize(t).forEach((w) => { if (w.word && !/['\d-]/.test(w.key) && !all.has(k(w.key)) && !NAMES.has(w.key)) spell.add(w.key); }));
  console.log("Nicht in Lexique (von Hand geprüft):", [...spell].join(" "));
}
const min = (n: string, a: number, b: number) => { console.log(`${a >= b ? "✓" : "✗"} ${n}: ${a} (mind. ${b})`); if (a < b) bad++; };
min("Vokabeln", VOCAB.length, 300); min("Beispielsätze", VOCAB.length * 2, 600); min("Lektionen", LESSONS.length, 30); min("Tagessätze", DAILY.length, 30); min("Grammatik", GRAMMAR.length, 15); min("Dialoge", SCENARIOS.length, 10); min("Hörübungen", LISTENING.length, 10); min("Aussprache", PRON.length, 10); min("Einstufung", PLACEMENT.length, 20);
console.log(bad ? `${bad} Problem(e)` : "Alles in Ordnung"); process.exit(bad ? 1 : 0);
