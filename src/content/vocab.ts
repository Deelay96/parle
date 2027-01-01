import type { Level, Vocab } from "@/lib/types";
import { A1 } from "./vocab-a1";
import { A2, B1, B2 } from "./vocab-a2b2";
import LEX from "./lexicon.json";
export const LEXICON = LEX as unknown as Record<string, [lemma: string, pos: string, gender: string, ipa: string]>;
const H_ASPIRE = /^(héros|haricot|hasard|haut|huit|honte|hors)/;
export const startsVowel = (w: string) => /^[aeiouyâàéèêëîïôûùœæh]/i.test(w) && !H_ASPIRE.test(w);
export function ipaOf(text: string): string | undefined {
  const parts = text.toLowerCase().replace(/[’]/g, "'").replace(/[?!.,;«»]/g, " ").trim().split(/\s+/).flatMap((w) => LEXICON[w] ? [w] : w.split(/(?<=')|-/));
  const ipa = parts.map((w) => LEXICON[w]?.[3]);
  return ipa.every(Boolean) ? `/${ipa.join(" ")}/`.replace(/ʼ /g, "") : undefined;
}
export const articleOf = (fr: string, g?: string) => (startsVowel(fr) ? "l'" : g === "f" ? "la" : "le");
export const pluralOf = (fr: string) => /[sxz]$/.test(fr) ? fr : /eau$|eu$/.test(fr) ? fr + "x" : /al$/.test(fr) ? fr.slice(0, -2) + "aux" : fr + "s";
const slug = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
function parse(level: Level, src: Record<string, string>): Vocab[] {
  return Object.entries(src).flatMap(([theme, block]) => block.trim().split("\n").map((line): Vocab => {
    const [fr, de, posRaw, extra, e1, e2, meta = ""] = line.split("|");
    const [pos, g] = posRaw.split(" ");
    const pick = (k: string) => { const m = meta.match(new RegExp(`(?:^| )${k}:(.*?)(?= [acis]:|$)`)); return m ? m[1].split(", ").map((x) => x.trim()) : []; };
    const ex = [e1, e2].map((e) => { const i = e.indexOf(" = "); return { fr: e.slice(0, i), de: e.slice(i + 3) }; });
    const pl = extra.match(/pl:([^;]+)/)?.[1], gender = g as "m" | "f" | undefined;
    const plonly = extra.includes("plonly");
    return { id: `${theme}-${slug(fr)}`, fr, de, pos, gender, level, theme, ex,
      article: pos === "n" ? (plonly ? "les" : articleOf(fr, gender)) : undefined,
      plural: pos === "n" ? (pl === "-" ? undefined : `les ${pl ?? pluralOf(fr)}`) : undefined,
      fem: pos === "adj" ? extra.match(/f:([^;]+)/)?.[1] : undefined,
      ipa: ipaOf(fr), syn: pick("s"), ant: pick("a"), coll: pick("c"), icon: pick("i")[0] };
  }));
}
export const VOCAB: Vocab[] = [...parse("A1", A1), ...parse("A2", A2), ...parse("B1", B1), ...parse("B2", B2)];
export const POS: Record<string, string> = { n: "Substantiv", v: "Verb", adj: "Adjektiv", adv: "Adverb", phr: "Wendung", interj: "Ausruf", num: "Zahl", pron: "Pronomen", prep: "Präposition", conj: "Konjunktion", det: "Begleiter", aux: "Hilfsverb", name: "Eigenname" };
export const withArticle = (v: Vocab) => v.article ? (v.article === "l'" ? `l'${v.fr}` : `${v.article} ${v.fr}`) : v.fr;
