import { LEXICON, VOCAB, POS, withArticle, ipaOf } from "@/content/vocab";
import { FORM_GLOSS, GLOSS, NAMES } from "@/content/gloss";
import { allForms, bare } from "./conjugate";
import type { Vocab } from "./types";
export interface WordInfo { word: string; lemma: string; de: string; pos: string; gender?: string; ipa?: string; vocab?: Vocab; isVerb: boolean }
const byForm = new Map<string, Vocab>();
const put = (k: string, v: Vocab) => { if (!byForm.has(k)) byForm.set(k, v); };
for (const v of VOCAB) { put(v.fr.toLowerCase(), v); if (v.plural) put(v.plural.replace(/^les /, ""), v); if (v.fem) { put(v.fem, v); put(v.fem + "s", v); } if (v.pos === "adj") put(v.fr + "s", v); }
for (const v of VOCAB) if (v.pos === "v") for (const f of allForms(v.fr)) put(f, v);
export function lookup(raw: string): WordInfo {
  const key = raw.toLowerCase().replace(/’/g, "'"), e = LEXICON[key];
  const lemma = (e?.[0] ?? key).replace(/oe/g, "œ").replace(/^parir$|^pari$/, "paris");
  if (/^\d/.test(key)) return { word: raw, lemma: raw, de: "Zahl", pos: "num", isVerb: false };
  const fg = FORM_GLOSS[key], vocab = fg ? VOCAB.find((v) => bare(v.fr) === fg[0]) : byForm.get(key) ?? VOCAB.find((v) => bare(v.fr) === lemma);
  const pos = vocab?.pos ?? e?.[1] ?? "";
  const base = { word: raw, ipa: e?.[3] ? `/${e[3].replace("ʼ", "")}/` : ipaOf(key), isVerb: pos === "v" };
  if (fg) return { ...base, lemma: fg[0], de: fg[1], pos: vocab?.pos ?? e?.[1] ?? "", gender: vocab?.gender ?? e?.[2], vocab };
  if (vocab) return { ...base, lemma: vocab.fr, de: vocab.de, pos: vocab.pos, gender: vocab.gender, vocab };
  const de = GLOSS[key] ?? GLOSS[lemma];
  if (de) return { ...base, lemma, de, pos: e?.[1] ?? "", gender: e?.[2] };
  if (NAMES.has(key)) return { ...base, lemma: raw, de: "Eigenname", pos: "name" };
  return { ...base, lemma, de: "", pos: e?.[1] ?? "" };
}
export const isKnownWord = (w: string) => w in LEXICON;
export { withArticle };
