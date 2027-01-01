import { allowed, azure, openai } from "@/lib/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) { const ok = await allowed(req), a = !!azure(), o = !!openai(); return Response.json({ azure: ok && a, ai: ok && o, locked: !ok && (a || o) }); }
