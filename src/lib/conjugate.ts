/** Regelbasierte Konjugation mit Tabelle für unregelmässige Verben. Geprüft gegen Lexique (scripts/check-content.ts). */
export const TENSES = { present: "Présent", imparfait: "Imparfait", pc: "Passé composé", futur: "Futur simple", cond: "Conditionnel", subj: "Subjonctif" } as const;
export type Tense = keyof typeof TENSES;
export const PERSONS = ["je", "tu", "il", "nous", "vous", "ils"] as const;
type Irr = { p: string; pp: string; fut?: string; sub?: string; etre?: boolean; imp?: string };
const TENIR = (x: string): Irr => ({ p: `${x}iens,${x}iens,${x}ient,${x}enons,${x}enez,${x}iennent`, pp: `${x}enu`, fut: `${x}iendr` });
const PRENDRE = (x: string): Irr => ({ p: `${x}prends,${x}prends,${x}prend,${x}prenons,${x}prenez,${x}prennent`, pp: `${x}pris` });
const IRR: Record<string, Irr> = {
  être: { p: "suis,es,est,sommes,êtes,sont", pp: "été", fut: "ser", sub: "sois,sois,soit,soyons,soyez,soient", imp: "ét" },
  avoir: { p: "ai,as,a,avons,avez,ont", pp: "eu", fut: "aur", sub: "aie,aies,ait,ayons,ayez,aient" },
  aller: { p: "vais,vas,va,allons,allez,vont", pp: "allé", fut: "ir", sub: "aille,ailles,aille,allions,alliez,aillent", etre: true },
  faire: { p: "fais,fais,fait,faisons,faites,font", pp: "fait", fut: "fer", sub: "fasse,fasses,fasse,fassions,fassiez,fassent" },
  pouvoir: { p: "peux,peux,peut,pouvons,pouvez,peuvent", pp: "pu", fut: "pourr", sub: "puisse,puisses,puisse,puissions,puissiez,puissent" },
  vouloir: { p: "veux,veux,veut,voulons,voulez,veulent", pp: "voulu", fut: "voudr", sub: "veuille,veuilles,veuille,voulions,vouliez,veuillent" },
  devoir: { p: "dois,dois,doit,devons,devez,doivent", pp: "dû", fut: "devr" },
  savoir: { p: "sais,sais,sait,savons,savez,savent", pp: "su", fut: "saur", sub: "sache,saches,sache,sachions,sachiez,sachent" },
  voir: { p: "vois,vois,voit,voyons,voyez,voient", pp: "vu", fut: "verr" },
  dire: { p: "dis,dis,dit,disons,dites,disent", pp: "dit" },
  lire: { p: "lis,lis,lit,lisons,lisez,lisent", pp: "lu" },
  rire: { p: "ris,ris,rit,rions,riez,rient", pp: "ri" },
  écrire: { p: "écris,écris,écrit,écrivons,écrivez,écrivent", pp: "écrit" },
  boire: { p: "bois,bois,boit,buvons,buvez,boivent", pp: "bu" },
  mettre: { p: "mets,mets,met,mettons,mettez,mettent", pp: "mis" },
  courir: { p: "cours,cours,court,courons,courez,courent", pp: "couru", fut: "courr" },
  dormir: { p: "dors,dors,dort,dormons,dormez,dorment", pp: "dormi" },
  partir: { p: "pars,pars,part,partons,partez,partent", pp: "parti", etre: true },
  sortir: { p: "sors,sors,sort,sortons,sortez,sortent", pp: "sorti", etre: true },
  sentir: { p: "sens,sens,sent,sentons,sentez,sentent", pp: "senti" },
  connaître: { p: "connais,connais,connaît,connaissons,connaissez,connaissent", pp: "connu" },
  réduire: { p: "réduis,réduis,réduit,réduisons,réduisez,réduisent", pp: "réduit" },
  convaincre: { p: "convaincs,convaincs,convainc,convainquons,convainquez,convainquent", pp: "convaincu" },
  concevoir: { p: "conçois,conçois,conçoit,concevons,concevez,conçoivent", pp: "conçu", fut: "concevr" },
  recevoir: { p: "reçois,reçois,reçoit,recevons,recevez,reçoivent", pp: "reçu", fut: "recevr" },
  envoyer: { p: "envoie,envoies,envoie,envoyons,envoyez,envoient", pp: "envoyé", fut: "enverr" },
  venir: { ...TENIR("v"), etre: true }, tenir: TENIR("t"), soutenir: TENIR("sout"),
  prendre: PRENDRE(""), apprendre: PRENDRE("ap"), comprendre: PRENDRE("com"),
  croire: { p: "crois,crois,croit,croyons,croyez,croient", pp: "cru" },
};
const ETRE = new Set(["arriver", "entrer", "rentrer", "rester", "tomber", "monter", "descendre", "retourner", "naître", "mourir", "devenir", "revenir"]);
const DOUBLE = /(appel|rappel|jet)er$/;
const vowel = (s: string) => /^[aeiouyâàéèêëîïôûùœæh]/i.test(s) && s !== "y";

function presentEr(inf: string): { p: string[]; fut: string } {
  const st = inf.slice(0, -2);
  let strong = st, futSt = st;
  if (DOUBLE.test(inf) || inf === "épeler") { strong = st + st.at(-1); futSt = strong; }
  else if (/oy$|uy$/.test(st)) { strong = st.slice(0, -1) + "i"; futSt = strong; }
  else if (/ay$/.test(st)) { strong = st.slice(0, -1) + "i"; futSt = strong; }
  else if (/e[bcdfglmnprstv]$/.test(st)) { strong = st.replace(/e(.)$/, "è$1"); futSt = strong; }
  else if (/é[bcdfglmnprstv]{1,2}$/.test(st)) strong = st.replace(/é([^é]+)$/, "è$1");
  const nous = /g$/.test(st) ? st + "eons" : /c$/.test(st) ? st.slice(0, -1) + "çons" : st + "ons";
  return { p: [strong + "e", strong + "es", strong + "e", nous, st + "ez", strong + "ent"], fut: futSt + "er" };
}
export const isReflexive = (inf: string) => /^(se |s')/.test(inf);
export const bare = (inf: string) => inf.replace(/^(se |s')/, "");
export const isIrregular = (inf: string) => bare(inf) in IRR;
export function auxiliary(inf: string) { return isReflexive(inf) || IRR[bare(inf)]?.etre || ETRE.has(bare(inf)) ? "être" : "avoir"; }

function core(inf: string) {
  const irr = IRR[inf];
  let p: string[], pp: string, fut: string;
  if (irr) { p = irr.p.split(","); pp = irr.pp; fut = irr.fut ?? inf.replace(/re$/, "r"); }
  else if (inf.endsWith("er")) { const e = presentEr(inf); p = e.p; fut = e.fut; pp = inf.slice(0, -2) + "é"; }
  else if (inf.endsWith("ir")) { const s = inf.slice(0, -2); p = ["is", "is", "it", "issons", "issez", "issent"].map((x) => s + x); pp = s + "i"; fut = inf; }
  else if (inf.endsWith("re")) { const s = inf.slice(0, -2); p = ["s", "s", "", "ons", "ez", "ent"].map((x) => s + x); pp = s + "u"; fut = s + "r"; }
  else throw new Error(`Unbekanntes Verb: ${inf}`);
  const st = irr?.imp ?? p[3].replace(/ons$/, "");
  const soft = (e: string) => (/^i/.test(e) ? st.replace(/ge$/, /g$/.test(inf.slice(0, -2)) ? "g" : "ge").replace(/ç$/, "c") : st) + e;
  const imparfait = ["ais", "ais", "ait", "ions", "iez", "aient"].map(soft);
  const ils = p[5].replace(/ent$/, "");
  const subj = irr?.sub?.split(",") ?? [ils + "e", ils + "es", ils + "e", imparfait[3], imparfait[4], ils + "ent"];
  return { present: p, pp, imparfait, futur: ["ai", "as", "a", "ons", "ez", "ont"].map((e) => fut + e), cond: ["ais", "ais", "ait", "ions", "iez", "aient"].map((e) => fut + e), subj };
}
export const participle = (inf: string) => core(bare(inf)).pp;
/** Nur die reine Verbform ohne Pronomen. */
export function form(inf: string, tense: Exclude<Tense, "pc">, person: number) { return core(bare(inf))[tense][person]; }

export function conjugate(inf: string, tense: Tense): string[] {
  const refl = isReflexive(inf), v = bare(inf), c = core(v);
  return PERSONS.map((per, i) => {
    let pre: string = per, verb: string, rp = refl ? ["me", "te", "se", "nous", "vous", "se"][i] : "";
    if (tense === "pc") {
      const etre = auxiliary(inf) === "être";
      verb = `${core(etre ? "être" : "avoir").present[i]} ${c.pp}${etre && i > 2 ? "s" : ""}`;
    } else verb = c[tense][i];
    const H = v === "habiter" || !/^h/.test(v);
    if (rp && /e$/.test(rp) && vowel(verb) && H) rp = rp[0] + "'"; else if (rp) rp += " ";
    if (pre === "je" && !rp && vowel(verb) && H) pre = "j'"; else pre += " ";
    const que = tense === "subj" ? (/^i/.test(pre) ? "qu'" : "que ") : "";
    return `${que}${pre}${rp}${verb}`;
  });
}
/** Alle einfachen Formen eines Verbs, für das Wörterbuch. */
export function allForms(inf: string): string[] {
  const c = core(bare(inf));
  const pp = [c.pp, c.pp + "e", c.pp.endsWith("s") ? c.pp : c.pp + "s", c.pp + "es"];
  return [...c.present, ...c.imparfait, ...c.futur, ...c.cond, ...c.subj, ...pp, c.present[3].replace(/ons$/, "ant"), bare(inf)];
}
