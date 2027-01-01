import { readFileSync } from "node:fs"; import { PGlite } from "@electric-sql/pglite"; import { expect, it } from "vitest";
it("Schema, Inhalte und Zugriffsrechte funktionieren", async () => {
  const db = new PGlite(), A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b";
  await db.exec(`create role anon; create role authenticated; create schema auth; grant usage on schema auth, public to anon, authenticated; create table auth.users (id uuid primary key); create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true), '')::uuid $$; grant execute on function auth.uid to anon, authenticated; insert into auth.users values ('${A}'),('${B}');`);
  await db.exec(readFileSync("supabase/migrations/0001_parle.sql", "utf8")); await db.exec(readFileSync("supabase/seed.sql", "utf8")); await db.exec(readFileSync("supabase/seed.sql", "utf8"));
  const n = async (q: string) => Number((await db.query<{ n: number }>(q)).rows[0].n); expect(await n("select count(*) n from vocabulary")).toBeGreaterThanOrEqual(300); expect(await n("select count(*) n from example_sentences")).toBeGreaterThanOrEqual(600); expect(await n("select count(*) n from conjugations")).toBeGreaterThan(2000);
  const as = (r: string, u = "") => db.exec(`reset role; select set_config('request.uid','${u}',false); set role ${r};`);
  await as("authenticated", A); await db.exec(`insert into review_cards (key,data) values ('maison','{"due":"2020-01-01T00:00:00Z","state":2,"stability":3}')`); expect(await n("select count(*) n from due_reviews")).toBe(1);
  await as("authenticated", B); expect(await n("select count(*) n from review_cards")).toBe(0); expect(await n("select count(*) n from due_reviews")).toBe(0); await expect(db.exec(`insert into review_cards (user_id,key,data) values ('${A}','x','{}')`)).rejects.toThrow(); await expect(db.exec("delete from vocabulary")).rejects.toThrow();
  await as("anon"); await expect(db.query("select * from review_cards")).rejects.toThrow(); expect(await n("select count(*) n from lessons")).toBeGreaterThanOrEqual(30);
});
