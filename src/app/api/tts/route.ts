import { azure, fail, gate } from "@/lib/server";
const VOICES = new Set(["fr-FR-DeniseNeural", "fr-FR-HenriNeural", "fr-CH-ArianeNeural", "fr-CH-FabriceNeural"]), RATES = new Set(["0.5", "0.75", "1", "1.25"]);
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
export async function GET(req: Request) {
  const a = azure(); if (!a) return fail(503, "Azure Speech ist nicht eingerichtet."); const no = await gate(req, "tts", 120); if (no) return no;
  const p = new URL(req.url).searchParams, text = p.get("text")?.trim() ?? "", voice = p.get("voice") ?? "", rate = p.get("rate") ?? "1";
  if (!text || text.length > 600 || !VOICES.has(voice) || !RATES.has(rate)) return fail(400, "Ungültige Anfrage.");
  const lang = voice.slice(0, 5), r = await fetch(a.tts, { method: "POST", signal: AbortSignal.timeout(15000), headers: { "Ocp-Apim-Subscription-Key": a.key, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3", "User-Agent": "parle" }, body: `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${lang}'><voice name='${voice}'><prosody rate='${Number(rate)}'>${esc(text)}</prosody></voice></speak>` }).catch(() => null);
  if (!r?.ok) return fail(502, `Azure antwortet nicht (${r?.status ?? "Zeitüberschreitung"}).`);
  return new Response(r.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=31536000, immutable" } });
}
