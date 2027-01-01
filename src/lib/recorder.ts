"use client";
export interface Recording { blob: Blob; url: string; sec: number }
export const canRecord = () => typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && "MediaRecorder" in window;
export async function startRecording(maxSec = 30): Promise<{ stop: () => void; done: Promise<Recording>; level: () => number }> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find((t) => MediaRecorder.isTypeSupported(t)), rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined), chunks: Blob[] = [], t0 = Date.now();
  const ctx = new AudioContext(), an = ctx.createAnalyser(); an.fftSize = 256; ctx.createMediaStreamSource(stream).connect(an); const buf = new Uint8Array(an.frequencyBinCount);
  const done = new Promise<Recording>((res) => { rec.ondataavailable = (e) => e.data.size && chunks.push(e.data); rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); void ctx.close(); const blob = new Blob(chunks, { type: rec.mimeType }); res({ blob, url: URL.createObjectURL(blob), sec: (Date.now() - t0) / 1000 }); }; });
  rec.start(); const stop = () => { clearTimeout(t); if (rec.state !== "inactive") rec.stop(); }; const t = setTimeout(stop, maxSec * 1000);
  return { stop, done, level: () => { an.getByteTimeDomainData(buf); return Math.min(1, Math.max(...buf.map((x) => Math.abs(x - 128))) / 64); } };
}
/** Wandelt jede Aufnahme in WAV, 16 kHz, mono. Das verlangt die Azure-Schnittstelle. */
export async function toWav(blob: Blob): Promise<Blob> {
  const ctx = new AudioContext(), src = await ctx.decodeAudioData(await blob.arrayBuffer()); void ctx.close();
  const off = new OfflineAudioContext(1, Math.ceil(src.duration * 16000), 16000), n = off.createBufferSource(); n.buffer = src; n.connect(off.destination); n.start(); return encodeWav((await off.startRendering()).getChannelData(0));
}
export function encodeWav(d: Float32Array, hz = 16000): Blob {
  const v = new DataView(new ArrayBuffer(44 + d.length * 2)), w = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF"); v.setUint32(4, 36 + d.length * 2, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, hz, true); v.setUint32(28, hz * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, d.length * 2, true);
  d.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true)); return new Blob([v.buffer as ArrayBuffer], { type: "audio/wav" });
}
// Freiwillig gespeicherte Aufnahmen, nur auf diesem Gerät.
const db = () => new Promise<IDBDatabase>((res, rej) => { const r = indexedDB.open("parle-rec", 1); r.onupgradeneeded = () => r.result.createObjectStore("rec", { keyPath: "id" }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
export interface Saved { id: string; text: string; at: string; blob: Blob }
const tx = async <T,>(m: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) => { const d = await db(); return new Promise<T>((res, rej) => { const r = f(d.transaction("rec", m).objectStore("rec")); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); };
export const saveRec = (text: string, blob: Blob) => tx("readwrite", (s) => s.put({ id: crypto.randomUUID(), text, at: new Date().toISOString(), blob }));
export const listRecs = () => tx<Saved[]>("readonly", (s) => s.getAll());
export const delRec = (id: string) => tx("readwrite", (s) => s.delete(id));
interface SR { lang: string; interimResults: boolean; onresult: (e: { results: { transcript: string }[][] }) => void; onerror: (e: { error: string }) => void; onend: () => void; start(): void; stop(): void }
/** Spracherkennung des Browsers, nur zum Diktieren im Gespräch. Sie liefert Text, keine Aussprachewertung. */
export const recognizer = (): SR | null => { if (typeof window === "undefined") return null; const W = window as unknown as Record<string, new () => SR>, C = W.SpeechRecognition ?? W.webkitSpeechRecognition; if (!C) return null; const r = new C(); r.lang = "fr-FR"; r.interimResults = false; return r; };
