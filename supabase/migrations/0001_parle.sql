-- Parlé: Inhalte (für alle lesbar) und persönliche Lerndaten (nur für die eigene Person).
create type public.cefr as enum ('A1','A2','B1','B2');
create table public.chapters (id text primary key, level public.cefr not null, title text not null, position int not null);
create table public.grammar_topics (id text primary key, level public.cefr not null, title text not null, content jsonb not null);
create table public.lessons (id text primary key, chapter_id text not null references public.chapters on delete cascade, level public.cefr not null, title text not null, goal text not null, position int not null, grammar_id text references public.grammar_topics, content jsonb not null);
create table public.exercises (id text primary key, lesson_id text references public.lessons on delete cascade, grammar_id text references public.grammar_topics on delete cascade, kind text not null, content jsonb not null, check (lesson_id is not null or grammar_id is not null));
create table public.vocabulary (id text primary key, lesson_id text references public.lessons, fr text not null, de text not null, pos text not null, article text, gender text check (gender in ('m','f')), plural text, feminine text, ipa text, level public.cefr not null, synonyms text[] not null default '{}', antonyms text[] not null default '{}', collocations text[] not null default '{}', icon text);
create table public.example_sentences (vocabulary_id text references public.vocabulary on delete cascade, position int, fr text not null, de text not null, primary key (vocabulary_id, position));
create table public.conjugations (vocabulary_id text references public.vocabulary on delete cascade, tense text, person int check (person between 0 and 5), form text not null, primary key (vocabulary_id, tense, person));
create table public.daily_sentences (id text primary key, level public.cefr not null, fr text not null, de text not null, content jsonb not null);
create table public.audio_contents (id text primary key, kind text not null check (kind in ('listening','dialogue','story','pronunciation')), level public.cefr, title text not null, content jsonb not null);
create index on public.vocabulary (level); create index on public.vocabulary (lesson_id);

do $$ declare t text; begin
  foreach t in array array['chapters','grammar_topics','lessons','exercises','vocabulary','example_sentences','conjugations','daily_sentences','audio_contents'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "Inhalte lesen" on public.%I for select to anon, authenticated using (true)', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
  end loop;
  -- Je Lernbereich eine Tabelle; «data» enthält den Eintrag in der Form der App.
  foreach t in array array['profiles','learner_settings','review_cards','daily_stats','learning_results','error_history','daily_sentence_log','conversations','writings','user_badges','user_vocabulary','favorites'] loop
    execute format('create table public.%I (user_id uuid not null default auth.uid() references auth.users on delete cascade, key text not null check (length(key) <= 200), data jsonb not null check (pg_column_size(data) < 400000), updated_at timestamptz not null default now(), primary key (user_id, key))', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "Nur eigene Daten" on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
-- Auswertungen, ebenfalls nur für eigene Daten.
create view public.due_reviews with (security_invoker = true) as select user_id, key as vocabulary_id, (data->>'due')::timestamptz as due, (data->>'stability')::float as stability from public.review_cards where (data->>'state')::int > 0 and (data->>'due')::timestamptz <= now();
create view public.daily_overview with (security_invoker = true) as select user_id, key::date as day, (data->>'xp')::int as xp, round((data->>'sec')::numeric / 60, 1) as minutes, (data->>'ok')::int as correct, (data->>'n')::int as answers from public.daily_stats;
revoke all on public.due_reviews, public.daily_overview from anon, authenticated;
grant select on public.due_reviews, public.daily_overview to authenticated;
