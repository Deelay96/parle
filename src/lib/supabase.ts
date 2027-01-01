import { createClient, type SupabaseClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
/** Ohne Zugangsdaten bleibt die App im lokalen Gastmodus. */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;
