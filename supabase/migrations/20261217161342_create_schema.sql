-- Міграція 1: схема даних від екранів (практична робота 4).
-- Тема-01: «Турнірна платформа для кіберспорту».

-- 1. Турніри (екрани «Головна», «Створення турніру», «Сторінка турніру»).
create table public.tournaments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  game text not null check (length(trim(game)) > 0),
  format text not null default 'Single Elimination' check (length(trim(format)) > 0),
  max_teams integer not null default 4 check (max_teams in (4, 8)),
  confirmed_teams integer not null default 0 check (confirmed_teams >= 0),
  start_date text not null check (length(trim(start_date)) > 0),
  status text not null default 'Реєстрація' check (status in ('Реєстрація', 'Триває', 'Завершено')),
  organizer_name text not null default 'Олексій Бондар (Студрада)' check (length(trim(organizer_name)) > 0)
);

-- 2. Команди (екрани «Моя команда», «Сторінка турніру», «Сторінка матчу»).
create table public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  tag text not null check (length(trim(tag)) > 0 and length(trim(tag)) <= 5),
  game text not null check (length(trim(game)) > 0),
  captain_nickname text not null check (length(trim(captain_nickname)) > 0),
  active_tournament_id uuid references public.tournaments (id) on delete set null,
  members jsonb not null default '[]'::jsonb
);

-- 3. Заявки команд на турніри: зв'язок «багато до багатьох» між турнірами й командами.
create table public.tournament_applications (
  tournament_id uuid not null references public.tournaments (id) on delete cascade,
  team_id uuid not null references public.teams (id) on delete cascade,
  status text not null default 'Очікує' check (status in ('Очікує', 'Підтверджено', 'Відхилено')),
  primary key (tournament_id, team_id)
);

-- 4. Матчі турнірної сітки (екрани «Сторінка турніру», «Сторінка матчу»; В4 Realtime).
create table public.matches (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments (id) on delete cascade,
  round text not null check (length(trim(round)) > 0),
  team_a_name text not null check (length(trim(team_a_name)) > 0),
  team_a_tag text not null check (length(trim(team_a_tag)) > 0),
  team_b_name text not null check (length(trim(team_b_name)) > 0),
  team_b_tag text not null check (length(trim(team_b_tag)) > 0),
  score_a integer not null default 0 check (score_a >= 0),
  score_b integer not null default 0 check (score_b >= 0),
  status text not null default 'Очікує' check (status in ('Очікує', 'Триває', 'Очікує підтвердження', 'Завершено', 'Оскаржено')),
  winner text,
  scheduled_at text not null check (length(trim(scheduled_at)) > 0),
  submitted_by text
);

-- 5. Скарги та модерація (екрани «Панель модерації», «Сторінка матчу»; В6).
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.matches (id) on delete cascade,
  tournament_id uuid not null references public.tournaments (id) on delete cascade,
  match_title text not null check (length(trim(match_title)) > 0),
  author text not null check (length(trim(author)) > 0),
  reason text not null check (length(trim(reason)) > 0),
  description text not null check (length(trim(description)) > 0),
  status text not null default 'Нова' check (status in ('Нова', 'Розглянуто', 'Відхилено')),
  organizer_note text not null default ''
);

-- Політики доступу на рівні рядка вмикаються одразу, тією самою міграцією.
alter table public.tournaments enable row level security;
alter table public.teams enable row level security;
alter table public.tournament_applications enable row level security;
alter table public.matches enable row level security;
alter table public.reports enable row level security;

-- ТИМЧАСОВО, замінюється в ПР 5: доступ для всіх, хто має публічний ключ.
create policy "pr4_temp_all" on public.tournaments
  for all to anon, authenticated using (true) with check (true);
create policy "pr4_temp_all" on public.teams
  for all to anon, authenticated using (true) with check (true);
create policy "pr4_temp_all" on public.tournament_applications
  for all to anon, authenticated using (true) with check (true);
create policy "pr4_temp_all" on public.matches
  for all to anon, authenticated using (true) with check (true);
create policy "pr4_temp_all" on public.reports
  for all to anon, authenticated using (true) with check (true);

-- Права ролей на таблиці: без них сервіс даних Supabase відповідає «permission denied for table ...».
-- ТИМЧАСОВО, замінюється в ПР 5: роль anon (без входу) має право на запис лише до появи входу.
grant select, insert, update, delete on public.tournaments to anon, authenticated, service_role;
grant select, insert, update, delete on public.teams to anon, authenticated, service_role;
grant select, insert, update, delete on public.tournament_applications to anon, authenticated, service_role;
grant select, insert, update, delete on public.matches to anon, authenticated, service_role;
grant select, insert, update, delete on public.reports to anon, authenticated, service_role;
