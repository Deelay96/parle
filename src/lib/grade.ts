/** Bewertung getippter Antworten: unterscheidet richtig, Akzentfehler, Tippfehler und echte Fehler. */
export type Verdict = "correct" | "accent" | "typo" | "wrong";
export interface Grade { verdict: Verdict; best: string; hint: string; tag?: string }
export const stripAccents = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");
export const normalize = (s: string) => s.normalize("NFC").toLowerCase().replace(/[’`´]/g, "'").replace(/ß/g, "ss").replace(/[.,;:!?«»"„“()…]/g, " ").replace(/[-–]/g, " ").replace(/\s*'\s*/g, "'").replace(/\s+/g, " ").trim();
export function lev(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
const ARTICLES = new Set(["le", "la", "les", "un", "une", "des", "du", "de", "au", "aux", "à", "ce", "cet", "cette", "mon", "ma", "ton", "ta", "son", "sa"]);
/** Gleichwertige französische Varianten, die ohne eigene Pflege akzeptiert werden. */
export function variants(fr: string): string[] {
  const out = new Set([fr]);
  const add = (re: RegExp, to: string) => { for (const s of [...out]) if (re.test(s)) out.add(s.replace(re, to)); };
  add(/^est-ce que (.+)/i, "$1"); add(/^est-ce qu'(.+)/i, "$1");
  add(/\bcela\b/i, "ça"); add(/\bça\b/i, "cela");
  // Du und Sie nur tauschen, wenn der übrige Satz keine Anrede festlegt.
  if (!/(^|[^\p{L}])(tu|te|toi|ton|ta|tes|vous|votre|vos|t')(?=[^\p{L}]|$)|[^\p{L}]t'/iu.test(fr.replace(/s'il (vous|te) plaît/i, ""))) for (const x of [...out]) { const m = x.match(/s'il (vous|te) plaît/i); if (m) out.add(x.replace(m[0], m[0].replace(/vous|te/i, m[1].toLowerCase() === "vous" ? "te" : "vous"))); }
  return [...out];
}
/** Umgangssprache ohne «ne»: im Gespräch in Ordnung, geschrieben ein Fehler. */
export const withoutNe = (fr: string) => { const neg = /(?:^|\s)(pas|jamais|rien|plus|personne)(?=[\s.,!?]|$)/i.test(fr); return neg ? fr.replace(/\bje n'/i, (m) => (m[0] === "J" ? "J'" : "j'")).replace(/\bn'|\bne /i, "") : fr; };
/** `spoken` erlaubt gesprochene Kurzformen. Als Lösung erscheint bei Fehlern immer eine gepflegte Antwort, nie eine erzeugte Variante. */
export function gradeFrench(input: string, answers: string[], known?: (w: string) => boolean, spoken = false): Grade {
  const g = compare(input, answers, answers.flatMap(variants), known); if (isOk(g.verdict)) return g;
  const loose = answers.find((a) => withoutNe(a) !== a && variants(withoutNe(a)).some((v) => normalize(v) === normalize(input)));
  if (loose) return spoken ? { verdict: "correct", best: loose, hint: "So hört man es oft. Geschrieben gehört «ne» dazu." } : { verdict: "wrong", best: loose, hint: "Gesprochen hört man das oft. Geschrieben braucht die Verneinung «ne» oder «n'».", tag: "Verneinung" };
  return answers.includes(g.best) ? g : compare(input, answers, answers, known);
}
function compare(input: string, answers: string[], all: string[], known?: (w: string) => boolean): Grade {
  const given = normalize(input);
  const best = [...all].sort((a, b) => lev(given, normalize(a)) - lev(given, normalize(b)))[0] ?? "";
  const target = normalize(best);
  if (!given) return { verdict: "wrong", best: answers[0], hint: "Du hast noch nichts geschrieben." };
  if (all.some((a) => normalize(a) === given)) return { verdict: "correct", best: answers.find((a) => normalize(a) === given) ?? best, hint: "" };
  const gw = given.split(" "), tw = target.split(" ");
  if (gw.length === tw.length) {
    const diff = gw.map((w, i) => [w, tw[i]] as const).filter(([a, b]) => a !== b);
    if (diff.every(([a, b]) => stripAccents(a) === stripAccents(b))) {
      // Zwei verschiedene Wörter, die sich nur im Akzent unterscheiden, sind mehr als ein Schreibfehler.
      const real = diff.find(([a, b]) => ["ou/où", "où/ou", "a/à", "à/a", "du/dû", "dû/du", "sur/sûr", "la/là"].includes(`${a}/${b}`));
      return { verdict: "accent", best, hint: real ? `«${real[1]}» mit anderem Akzent: «${real[0]}» ist ein eigenes Wort.` : `Achte auf die Akzente: ${diff.map(([, b]) => `«${b}»`).join(", ")}.`, tag: "Akzente" };
    }
    if (diff.length === 1) {
      const [a, b] = diff[0];
      const a1 = a.split("'").pop()!, b1 = b.split("'").pop()!;
      if (ARTICLES.has(a) && ARTICLES.has(b)) return { verdict: "wrong", best, hint: `Hier braucht es «${b}» statt «${a}».`, tag: "Artikel" };
      const swapped = a.length === b.length && a.length > 3 && [...a].sort().join() === [...b].sort().join();
      const d = swapped ? 1 : lev(stripAccents(a), stripAccents(b));
      const isWord = known?.(a1) || ARTICLES.has(a);
      if (d <= (b.length > 7 ? 2 : 1) && b.length > 3 && !isWord) {
        const ending = a1.slice(0, -2) === b1.slice(0, -2) || a1.slice(0, b1.length - 1) === b1.slice(0, -1) || a1 === b1.slice(0, -1);
        if (!ending || swapped || b.length > 9) return { verdict: "typo", best, hint: `Kleiner Tippfehler: «${b}», nicht «${a}».` };
        return { verdict: "wrong", best, hint: `Achte auf die Endung: «${b}» statt «${a}».`, tag: "Endungen" };
      }
      return { verdict: "wrong", best, hint: d <= 2 ? `Achte auf die Form: «${b}» statt «${a}».` : `Hier passt «${b}», nicht «${a}».`, tag: d <= 2 ? "Endungen" : "Wortwahl" };
    }
    if ([...gw].sort().join() === [...tw].sort().join()) return { verdict: "wrong", best, hint: "Alle Wörter stimmen, nur die Reihenfolge nicht.", tag: "Wortstellung" };
  }
  const missing = tw.filter((w) => !gw.includes(w)), extra = gw.filter((w) => !tw.includes(w));
  const hint = missing.length && !extra.length ? `Es fehlt: ${missing.map((w) => `«${w}»`).join(", ")}.` : extra.length && !missing.length ? `Zu viel: ${extra.map((w) => `«${w}»`).join(", ")}.` : "Vergleiche deine Antwort mit der Lösung.";
  return { verdict: "wrong", best, hint, tag: "Satzbau" };
}
const DE_STOP = new Set(["ein", "eine", "einen", "einem", "einer", "der", "die", "das", "den", "dem", "des", "zu", "es", "bitte", "sehr", "gerade", "ja", "so"]);
export const deAlternatives = (de: string) => [de, ...de.split(/,|\//).map((x) => x.trim())].flatMap((x) => [x, x.replace(/\(.*?\)/g, "").trim()]).filter(Boolean);
/** Deutsch wird grosszügig geprüft, denn es gibt viele gute Übersetzungen. */
export function gradeGerman(input: string, de: string): Grade {
  const given = normalize(input);
  if (!given) return { verdict: "wrong", best: de, hint: "Du hast noch nichts geschrieben." };
  const swap = (s: string) => normalize(s).replace(/\bfahrrad\b/g, "velo").replace(/\bsie\b/g, "ihr").replace(/\b(man|wir)\b/g, "wir").replace(/\bmochte\b|\bmöchte\b/g, "hätte gern");
  const bare = (s: string) => swap(s).split(" ").filter((w) => !DE_STOP.has(w)).join(" ");
  const alts = deAlternatives(de);
  if (alts.some((a) => normalize(a) === given || (bare(a) && bare(a) === bare(given)))) return { verdict: "correct", best: de, hint: "" };
  const a = bare(de).split(" "), g = bare(given).split(" ");
  const neg = (x: string[]) => x.some((w) => /^(nicht|nie|kein|keine|keinen|keinem|nichts|niemand|nein)$/.test(w));
  const hit = a.filter((w) => g.some((x) => x === w || (w.length > 4 && lev(x, w) <= 2 && x.slice(0, 2) === w.slice(0, 2)))).length;
  if (a.length > 2 && hit / a.length >= 0.75 && g.length <= a.length + 3 && neg(a) === neg(g)) return { verdict: "correct", best: de, hint: "Sinngemäss richtig." };
  if (alts.some((x) => bare(x).length > 4 && lev(bare(x), bare(given)) <= 1)) return { verdict: "typo", best: de, hint: "Kleiner Tippfehler." };
  return { verdict: "wrong", best: de, hint: "Vergleiche mit der Lösung. Deine Übersetzung kann trotzdem passen.", tag: "Übersetzung" };
}
export const isOk = (v: Verdict) => v !== "wrong";
