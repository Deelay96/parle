// Baut src/content/lexicon.json aus Lexique 3.83 (CC BY-SA 4.0, lexique.org), nur für Wörter, die in der App vorkommen.
import { readFileSync, writeFileSync } from "node:fs";
import { texts } from "./corpus"; import { tokenize } from "../src/lib/tokens"; import { VOCAB } from "../src/content/vocab"; import { allForms } from "../src/lib/conjugate";
const IPA: Record<string, string> = { "°": "ə", 2: "ø", 9: "œ", 5: "ɛ̃", 1: "œ̃", "@": "ɑ̃", "§": "ɔ̃", 3: "ə", 8: "ɥ", O: "ɔ", E: "ɛ", S: "ʃ", Z: "ʒ", N: "ɲ", R: "ʁ", G: "ŋ", g: "ɡ", "-": "." };
const need = new Set<string>(); texts.forEach((t) => tokenize(t).forEach((k) => k.word && need.add(k.key)));
VOCAB.forEach((v) => { need.add(v.fr); if (v.pos === "v") allForms(v.fr).forEach((f) => need.add(f)); });
const rows = readFileSync("data/lex.tsv", "utf8").split("\n").slice(1).map((l) => l.split("\t"));
const MAP: Record<string, string> = { NOM: "n", VER: "v", AUX: "v", ADV: "adv", PRE: "prep", CON: "conj", ONO: "interj", "ADJ:num": "num", "ART:def": "det", "ART:ind": "det" };
const best = new Map<string, { f: number; v: string[] }>();
for (const r of rows) { const [o0, , lemma, cg, g] = r; const o = need.has(o0) ? o0 : o0.replace(/oe/g, "œ"); if (!need.has(o)) continue; const f = Number(r[8]) + Number(r[9]);
  if (!best.has(o) || f > best.get(o)!.f) best.set(o, { f, v: [lemma, MAP[cg] ?? (cg.startsWith("ADJ") ? (cg === "ADJ" ? "adj" : "det") : cg.startsWith("PRO") ? "pron" : "n"), cg === "NOM" ? g : "", [...r[22]].map((c) => IPA[c] ?? c).join("")] }); }
const out: Record<string, string[]> = {}; for (const k of [...best.keys()].sort()) out[k] = best.get(k)!.v;
const extra: Record<string, string[]> = { "c'": ["ce", "pron", "", "sʼ"], "d'": ["de", "prep", "", "dʼ"], "j'": ["je", "pron", "", "ʒʼ"], "l'": ["le", "det", "", "lʼ"], "m'": ["me", "pron", "", "mʼ"], "n'": ["ne", "adv", "", "nʼ"], "s'": ["se", "pron", "", "sʼ"], "t'": ["te", "pron", "", "tʼ"], "qu'": ["que", "conj", "", "kʼ"], "jusqu'": ["jusque", "prep", "", "ʒys.kʼ"] };
Object.assign(out, extra);
writeFileSync("src/content/lexicon.json", "{\n" + Object.entries(out).map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`).join(",\n") + "\n}\n");
console.log(Object.keys(out).length, "Formen;", [...need].filter((k) => !out[k] && !/^\d/.test(k)).join(" "));
