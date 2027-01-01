export interface PronWord { word: string; acc: number; error: string; phonemes: { p: string; acc: number }[] }
export interface PronResult { acc: number; flu: number; comp: number; words: PronWord[]; heard: string }
/* eslint-disable @typescript-eslint/no-explicit-any */
/** Liest die Azure-Antwort. Fehlt eine Wertung, gibt es null und nie eine erfundene Zahl. */
export function parseAssessment(j: any): PronResult | null {
  const b = j?.NBest?.[0]; if (j?.RecognitionStatus !== "Success" || !b) return null; const s = b.PronunciationAssessment ?? b;
  if (![s.AccuracyScore, s.FluencyScore, s.CompletenessScore].every((x) => typeof x === "number")) return null;
  return { acc: Math.round(s.AccuracyScore), flu: Math.round(s.FluencyScore), comp: Math.round(s.CompletenessScore), heard: b.Display ?? j.DisplayText ?? "", words: (b.Words ?? []).map((w: any) => { const q = w.PronunciationAssessment ?? w; return { word: w.Word, acc: Math.round(q.AccuracyScore ?? 0), error: q.ErrorType ?? "None", phonemes: (w.Phonemes ?? []).filter((p: any) => p.Phoneme).map((p: any) => ({ p: p.Phoneme, acc: Math.round((p.PronunciationAssessment ?? p).AccuracyScore ?? 0) })) }; }) };
}
const TIPS: [RegExp, string][] = [[/(^|[^aeoq])u(?![inm]($|[^aeiouyéè]))/i, "U: Lippen wie beim deutschen U, aber ein I sprechen."], [/ou/i, "OU klingt wie das deutsche U, mit runden Lippen."], [/on|om/i, "ON: durch die Nase, Lippen klein und rund. Das n bleibt stumm."], [/an|en|am|em/i, "AN/EN: Mund weit offen, Luft durch die Nase."], [/in|ain|ein|im/i, "IN: Lippen breit, Luft durch die Nase."], [/eu|œu/i, "EU: wie ö, die Lippen bleiben rund."], [/r/i, "R: weit hinten im Rachen, sanft, die Zungenspitze bleibt unten."], [/j|ge|gi/i, "J/G: wie sch, aber mit Stimme."], [/é/i, "É: wie das e in «See», Mund fast geschlossen."], [/è|ê|ai/i, "È: offen wie ä in «Bär»."], [/ch/i, "CH: wie deutsches sch, ohne Stimme."]];
export const tipFor = (w: string) => TIPS.find(([r]) => r.test(w))?.[1] ?? "Hör das Wort langsam an und sprich es Silbe für Silbe nach.";
