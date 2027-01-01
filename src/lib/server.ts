import { createClient } from "@supabase/supabase-js"; import { timingSafeEqual } from "node:crypto";
const env = process.env;
export const azure = () => (env.AZURE_SPEECH_KEY && env.AZURE_SPEECH_REGION ? { key: env.AZURE_SPEECH_KEY, tts: env.AZURE_TTS_URL || `https://${env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, stt: env.AZURE_STT_URL || `https://${env.AZURE_SPEECH_REGION}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1` } : null);
export const openai = () => (env.OPENAI_API_KEY ? { key: env.OPENAI_API_KEY, url: env.OPENAI_URL || "https://api.openai.com/v1/responses", model: env.OPENAI_MODEL || "gpt-6-luna" } : null);
const same = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };
/** Bezahlte Dienste nur für Berechtigte: lokaler Start, Zugangscode oder angemeldete, freigegebene Adresse. */
export async function allowed(req: Request): Promise<boolean> {
  if (env.PARLE_LOCAL === "1" && /^(127\.0\.0\.1|localhost|\[::1\])(:|$)/.test(req.headers.get("host") ?? "")) return true;
  const code = req.headers.get("x-parle-code"); if (env.APP_ACCESS_CODE && code && same(code, env.APP_ACCESS_CODE)) return true;
  const t = req.headers.get("authorization")?.replace(/^Bearer /, ""), list = (env.ALLOWED_EMAILS ?? "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean);
  if (t && list.length && env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) { const { data } = await createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false } }).auth.getUser(t); return !!data.user?.email_confirmed_at && list.includes(data.user.email!.toLowerCase()); }
  return false;
}
const hits = new Map<string, number[]>();
/** Einfache Bremse je Dienst und Minute, damit ein Fehler keine Kosten verursacht. */
export function limited(kind: string, max: number) { const now = Date.now(), h = (hits.get(kind) ?? []).filter((t) => now - t < 6e4); h.push(now); hits.set(kind, h); return h.length > max; }
export const fail = (status: number, error: string) => Response.json({ error }, { status });
export async function gate(req: Request, kind: string, max: number) { if (!(await allowed(req))) return fail(401, "Kein Zugriff. Hinterlege den Zugangscode im Profil oder melde dich an."); if (limited(kind, max)) return fail(429, "Zu viele Anfragen. Warte kurz."); return null; }
