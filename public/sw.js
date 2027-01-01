// Offline-Betrieb: Die App-Hülle und ihre Dateien liegen im Cache. Lerninhalte sind Teil der App.
const BASE = new URL("./", self.location).pathname.slice(0, -1), HOME = BASE + "/";
const SHELL = "parle-shell-v1", FILES = ["/manifest.webmanifest", "/icon-192.png", "/icon-512.png"].map((f) => BASE + f);
async function store(res) {
  const c = await caches.open(SHELL), html = await res.clone().text(), urls = [...new Set(html.match(/\/_next\/static\/[^"'\\\s)]+/g) || [])].map((u) => BASE + u);
  await Promise.all(urls.map(async (u) => { if (!(await c.match(u))) { const r = await fetch(u); if (r.ok) await c.put(u, r); } }));
  await c.put(HOME, new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } }));
}
self.addEventListener("install", (e) => e.waitUntil((async () => { const c = await caches.open(SHELL); await c.addAll(FILES); const r = await fetch(HOME, { cache: "no-store" }); if (!r.ok) throw new Error("shell"); await store(r); await self.skipWaiting(); })()));
self.addEventListener("activate", (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith("parle-shell") && k !== SHELL) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith(BASE + "/api/")) return;
  if (e.request.mode === "navigate") { e.respondWith((async () => { try { const r = await fetch(e.request, { signal: AbortSignal.timeout(4000) }); if (!r.ok) throw 0; e.waitUntil(store(r.clone()).catch(() => {})); return r; } catch { return (await caches.match(HOME)) || Response.error(); } })()); return; }
  if (u.pathname.startsWith(BASE + "/_next/static/") || FILES.includes(u.pathname)) e.respondWith((async () => { const hit = await caches.match(e.request); if (hit) return hit; const r = await fetch(e.request); if (r.ok) { const c = await caches.open(SHELL); void c.put(e.request, r.clone()); } return r; })());
});
