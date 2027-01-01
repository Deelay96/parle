import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chrome" }), p = await b.newPage();
const svg = (r, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%"><rect width="512" height="512" rx="${r}" fill="#183F35"/><g transform="translate(256 256) scale(${s}) translate(-256 -256)"><path d="M150 396V208a106 106 0 1 1 106 106h-34" fill="none" stroke="#F7F7F2" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/><path d="M322 84l62-46" stroke="#D6F36B" stroke-width="46" stroke-linecap="round"/></g></svg>`;
for (const [f, n, r, s] of [["icon-192", 192, 116, 0.82], ["icon-512", 512, 116, 0.82], ["icon-maskable", 512, 0, 0.66], ["apple-icon", 180, 0, 0.78]]) { await p.setViewportSize({ width: n, height: n }); await p.setContent(`<body style="margin:0;width:${n}px;height:${n}px">${svg(r, s)}</body>`); await p.screenshot({ path: `public/${f}.png`, omitBackground: true }); }
await b.close();
