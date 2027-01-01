"use client";
import { create } from "zustand"; import { useStore } from "./store"; import { supabase } from "./supabase"; import { STATIC } from "./base";
export interface ServerStatus { azure: boolean; ai: boolean; locked: boolean; checked: boolean }
export const useStatus = create<ServerStatus>(() => ({ azure: false, ai: false, locked: false, checked: false }));
export async function authHeaders(): Promise<Record<string, string>> {
  const h: Record<string, string> = {}, code = useStore.getState().settings.accessCode; if (code) h["x-parle-code"] = code;
  const t = supabase ? (await supabase.auth.getSession()).data.session?.access_token : undefined; if (t) h.authorization = `Bearer ${t}`; return h;
}
export async function loadStatus() {
  if (STATIC) return useStatus.setState({ azure: false, ai: false, checked: true });
  try { const r = await fetch("/api/status", { headers: await authHeaders(), cache: "no-store" }); if (!r.ok) throw 0; useStatus.setState({ ...(await r.json()), checked: true }); }
  catch { useStatus.setState({ azure: false, ai: false, checked: true }); }
}
