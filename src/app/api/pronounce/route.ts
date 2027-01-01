import { azure, fail, gate } from "@/lib/server"; import { parseAssessment } from "@/lib/pron";
/** Die Aufnahme wird nur an Azure weitergereicht und hier nie gespeichert. */
export async function POST(req: Request) {
  const a = azure(); if (!a) return fail(503, "Azure Speech ist nicht eingerichtet."); const no = await gate(req, "pron", 40); if (no) return no;
  const text = decodeURIComponent(req.headers.get("x-text") ?? ""), audio = await req.arrayBuffer(); if (!text || text.length > 300 || audio.byteLength < 2000 || audio.byteLength > 1_100_000) return fail(400, "Aufnahme zu kurz oder zu lang.");
  const cfg = Buffer.from(JSON.stringify({ ReferenceText: text, GradingSystem: "HundredMark", Granularity: "Phoneme", Dimension: "Comprehensive", EnableMiscue: "True" })).toString("base64");
  const r = await fetch(`${a.stt}?language=fr-FR&format=detailed`, { method: "POST", signal: AbortSignal.timeout(20000), headers: { "Ocp-Apim-Subscription-Key": a.key, "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000", Accept: "application/json", "Pronunciation-Assessment": cfg }, body: audio }).catch(() => null);
  if (!r?.ok) return fail(502, `Azure antwortet nicht (${r?.status ?? "Zeitüberschreitung"}).`);
  const out = parseAssessment(await r.json()); return out ? Response.json(out) : fail(422, "Ich habe dich nicht verstanden. Sprich etwas lauter und näher am Mikrofon.");
}
