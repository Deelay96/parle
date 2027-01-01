/** Zerlegt Französisch in anklickbare Wörter. Apostroph trennt, ausser in festen Wörtern. */
const FIXED = /^(aujourd'hui|quelqu'un|quelqu'une|presqu'île|d'accord|d'ailleurs)$/i;
const HYPH = /^(petit-déjeuner|petits-déjeuners|week-end|week-ends|rendez-vous|centre-ville|aller-retour|après-midi|lave-vaisselle|au-dessus|dix-huit|dix-neuf|trente-huit|trente-quatre|nonante-cinq|vélo-cargo|vélos-cargos|grand-mère|grand-père|peut-être|là-bas|vingt-cinq)$/i;
export interface Token { t: string; word: boolean; key: string }
export function tokenize(text: string): Token[] {
  const out: Token[] = [];
  for (const chunk of text.replace(/’/g, "'").split(/([\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*'?)/u)) {
    if (!chunk) continue;
    if (!/[\p{L}\p{N}]/u.test(chunk)) { out.push({ t: chunk, word: false, key: "" }); continue; }
    const push = (w: string) => out.push({ t: w, word: true, key: w.toLowerCase() });
    if (FIXED.test(chunk) || HYPH.test(chunk)) { push(chunk); continue; }
    for (const a of chunk.split(/(?<=^[cdjlmnstCDJLMNST]'|[qQ]u'|[lL]orsqu'|[jJ]usqu'|[pP]uisqu')/)) {
      if (FIXED.test(a) || HYPH.test(a)) { push(a); continue; }
      a.split(/(-)/).forEach((x) => { if (x === "-") out.push({ t: x, word: false, key: "" }); else if (x) push(x); });
    }
  }
  return out;
}
