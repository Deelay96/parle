"use client";
/** Französische Sprachausgabe: Azure, wenn eingerichtet, sonst die französische Systemstimme. Nie eine andere Sprache. */
import { create } from "zustand"; import { useStore } from "./store"; import { authHeaders, useStatus } from "./status"; import { tokenize } from "./tokens";
export const RATES = [0.5, 0.75, 1, 1.25] as const;
interface Speaking { id: string; word: number; loading: boolean; noVoice: boolean; voices: { name: string; lang: string }[]; engine: "azure" | "system" | "none" }
export const useSpeaking = create<Speaking>(() => ({ id: "", word: -1, loading: false, noVoice: false, voices: [], engine: "system" }));
const FEMALE = /audrey|aur[ée]lie|am[ée]lie|marie|google|julie|hortense|denise|vivienne|c[ée]line|[ée]loise|flo\b|sandy|shelley|ariane/i, MALE = /thomas|jacques|paul|henri|nicolas|claude|eddy|reed|rocko|r[ée]my|fabrice|guillaume/i, NOVELTY = /eddy|reed|rocko|sandy|shelley|flo\b|grandma|grandpa/i;
export function rankVoice(v: { name: string; lang: string }, want: "f" | "m", variant: string) {
  const l = v.lang.replace("_", "-"); if (!/^fr(-|$)/i.test(l)) return -1;
  return (l === variant ? 40 : l === "fr-FR" ? 30 : 5) + (/premium|enhanced|erweitert|optimis|natural|neural|siri/i.test(v.name) ? 30 : 0) + (/google/i.test(v.name) ? 12 : 0) + (NOVELTY.test(v.name) ? -15 : 0) + ((want === "f" ? FEMALE : MALE).test(v.name) ? 8 : 0);
}
const synth = () => (typeof window !== "undefined" ? window.speechSynthesis : undefined);
let voicesReady: Promise<SpeechSynthesisVoice[]> | null = null;
export function loadVoices() {
  return (voicesReady ??= new Promise((res) => {
    const s = synth(); if (!s) { useSpeaking.setState({ noVoice: true }); return res([]); }
    const done = () => { const v = s.getVoices().filter((x) => /^fr([-_]|$)/i.test(x.lang)); useSpeaking.setState({ voices: v.map((x) => ({ name: x.name, lang: x.lang })), noVoice: !v.length }); return v; };
    let n = 0; const poll = () => { if (s.getVoices().length || n++ > 15) res(done()); else setTimeout(poll, 100); }; poll();
    s.addEventListener?.("voiceschanged", done);
  }));
}
async function systemVoice(want: "f" | "m") {
  await loadVoices(); const st = useStore.getState(), all = (synth()?.getVoices() ?? []).filter((x) => /^fr([-_]|$)/i.test(x.lang)), fixed = all.find((v) => v.name === st.settings.voiceName && want === st.settings.voice);
  return fixed ?? [...all].sort((a, b) => rankVoice(b, want, st.profile.variant) - rankVoice(a, want, st.profile.variant))[0];
}
const AZURE = { "fr-FR": { f: "fr-FR-DeniseNeural", m: "fr-FR-HenriNeural" }, "fr-CH": { f: "fr-CH-ArianeNeural", m: "fr-CH-FabriceNeural" } } as const;
let run = 0, audio: HTMLAudioElement | null = null, timer: ReturnType<typeof setInterval> | undefined, finish: (() => void) | null = null;
export function stop() { run++; clearInterval(timer); audio?.pause(); audio = null; synth()?.cancel(); useSpeaking.setState({ id: "", word: -1, loading: false }); const f = finish; finish = null; f?.(); }
/** Schätzt Wortzeiten über die Wortlänge, für Engines ohne Wortmarken. */
export function wordStarts(text: string) { const w = tokenize(text).filter((t) => t.word).map((t) => t.t.length + 1.5), total = w.reduce((a, b) => a + b, 0) || 1; let c = 0; return w.map((x) => { const s = c / total; c += x; return s; }); }
const at = (starts: number[], f: number) => { let i = 0; while (i + 1 < starts.length && starts[i + 1] <= f) i++; return i; };
const urls = new Map<string, string>();
async function azureUrl(text: string, voice: string, rate: number) {
  const q = `/api/tts?${new URLSearchParams({ text, voice, rate: String(rate) })}`, hit = urls.get(q); if (hit) return hit;
  const cache = "caches" in window ? await caches.open("parle-audio").catch(() => null) : null; let r = await cache?.match(q);
  if (!r) { r = await fetch(q, { headers: await authHeaders() }); if (!r.ok) throw new Error("tts " + r.status); await cache?.put(q, r.clone()).catch(() => {}); }
  const u = URL.createObjectURL(await r.blob()); urls.set(q, u); return u;
}
const clean = (t: string) => t.replace(/[«»]/g, "").replace(/…/g, ", ").replace(/\s+/g, " ").trim();
export interface SpeakOpts { id?: string; rate?: number; voice?: "f" | "m"; loop?: boolean }
/** Spielt Text ab. Das Versprechen löst sich nach dem Ende oder Abbruch; true heisst vollständig gespielt. */
export async function speak(raw: string, o: SpeakOpts = {}): Promise<boolean> {
  stop(); const me = ++run, st = useStore.getState(), rate = o.rate ?? st.settings.rate, want = o.voice ?? st.settings.voice, text = clean(raw), id = o.id ?? raw, starts = wordStarts(raw), alive = () => me === run;
  useSpeaking.setState({ id, word: -1, loading: true });
  do {
    let ok = false;
    if (useStatus.getState().azure) try {
      const url = await azureUrl(text, AZURE[st.profile.variant][want], rate); if (!alive()) return false;
      const a = (audio = new Audio(url)); useSpeaking.setState({ loading: false, engine: "azure" });
      await new Promise<void>((res, rej) => { finish = res; a.ontimeupdate = () => alive() && a.duration && useSpeaking.setState({ word: at(starts, a.currentTime / a.duration) }); a.onended = () => res(); a.onerror = () => rej(new Error("audio")); a.play().catch(rej); }); ok = true;
    } catch { if (!alive()) return false; }
    if (!alive()) return false;
    if (!ok) {
      const s = synth(), v = s && (await systemVoice(want)); if (!alive()) return false;
      if (!s || !v) { useSpeaking.setState({ id: "", loading: false, noVoice: true, engine: "none" }); const { toast } = await import("./store"); toast("Keine französische Stimme gefunden", "Im Profil unter «Stimme» steht, wie du eine installierst."); return false; }
      const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate; useSpeaking.setState({ loading: false, engine: "system" });
      const toks: number[] = []; { let p = 0; for (const t of tokenize(text)) { if (t.word) toks.push(p); p += t.t.length; } }
      await new Promise<void>((res) => {
        finish = res; let marks = false, t0 = 0; const est = (text.length * 68) / rate + 300;
        u.onstart = () => { t0 = Date.now(); timer = setInterval(() => { if (alive() && !marks && Date.now() - t0 > 350) useSpeaking.setState({ word: at(starts, Math.min(0.999, (Date.now() - t0) / est)) }); }, 80); };
        u.onboundary = (e) => { if (e.name && e.name !== "word") return; marks = true; if (alive()) useSpeaking.setState({ word: Math.max(0, toks.filter((x) => x <= e.charIndex).length - 1) }); };
        u.onend = u.onerror = () => res(); s.speak(u);
        // Manche Browser melden das Ende nicht. Dann gibt die Zeitschätzung die Wiedergabe frei.
        setTimeout(() => { if (alive() && !s.speaking && !s.pending) res(); }, est * 2 + 4000);
      }); clearInterval(timer);
    }
    finish = null; if (!alive()) return false; if (o.loop) await new Promise((r) => setTimeout(r, 700)); if (!alive()) return false;
  } while (o.loop);
  useSpeaking.setState({ id: "", word: -1, loading: false }); return true;
}
export function preload(text: string) { const st = useStore.getState(); if (useStatus.getState().azure) void azureUrl(clean(text), AZURE[st.profile.variant][st.settings.voice], st.settings.rate).catch(() => {}); }
const MEN = /hugo|marc|agent|karim|didier|youssef|animateur$|journaliste/i;
export const voiceFor = (speaker: string): "f" | "m" => (MEN.test(speaker) ? "m" : "f");
