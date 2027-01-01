import { authHeaders } from "./status";
export interface Err { bad: string; good: string; why: string }
export interface ChatReply { fr: string; de: string; ok: boolean; errors: Err[]; better: string }
export interface Summary { words: { fr: string; de: string }[]; errors: Err[]; better: string[]; tips: string[] }
export interface Writing { corrected: string; errors: Err[]; strengths: string[]; next: string[]; criteria: { name: string; met: boolean; note: string }[] }
export async function ai<T>(kind: "chat" | "summary" | "writing" | "check", data: unknown): Promise<T> { const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json", ...(await authHeaders()) }, body: JSON.stringify({ kind, data }) }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error ?? "Keine Verbindung."); return j; }
