"use client";
import { useSyncExternalStore, type AnchorHTMLAttributes } from "react"; import { stop } from "@/lib/tts"; import { BASE } from "@/lib/base";
const subs = new Set<() => void>(); const ping = () => subs.forEach((f) => f());
if (typeof window !== "undefined") window.addEventListener("popstate", () => { stop(); ping(); });
export function go(to: string, replace = false) { stop(); window.history[replace ? "replaceState" : "pushState"](null, "", BASE + to); window.scrollTo(0, 0); ping(); setTimeout(() => document.querySelector<HTMLElement>("[data-main]")?.focus({ preventScroll: true }), 0); }
export const usePath = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => decodeURIComponent(window.location.pathname).slice(BASE.length) || "/", () => "/");
export function A({ to, children, ...p }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) { return <a href={BASE + to} {...p} onClick={(e) => { p.onClick?.(e); if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); go(to); }}>{children}</a>; }
