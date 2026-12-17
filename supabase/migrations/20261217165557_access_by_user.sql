-- Міграція 3: профілі користувачів, власники записів і політики доступу за роллю (практична робота 5).
-- Тема-01: «Турнірна платформа для кіберспорту».
-- Ролі: організатор (organizer), капітан (captain), гравець (player).

-- 1. Таблиця профілів користувачів, прив'язана до auth.users.
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete cascade,
  full_name text not null default '',
  role text not null default 'player' check (role in ('organizer', 'captain', 'player'))
);

alter table public.profiles enable row level security;

grant select, insert on public.profiles to authenticated;

-- 2. Автоматичне створення профілю під час реєстрації та для наявних тестових акаунтів.
create or replace function public.handle_new_user() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (user_id, full_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

insert into public.profiles (user_id, full_name)
select
  u.id,
  coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''), split_part(u.email, '@', 1))
from auth.users u
where not exists (select 1 from public.profiles p where p.user_id = u.id);

-- 3. Допоміжні функції «хто увійшов» (security definer розриває рекурсію політик).
create function public.my_profile_id() returns uuid
  language sql stable security definer set search_path = '' as $$
  select id from public.profiles where user_id = auth.uid()
$$;

create function public.my_role() returns text
  language sql stable security definer set search_path = '' as $$
  select role from public.profiles where user_id = auth.uid()
$$;

-- 4. Власники записів заповнюються базою автоматично; старі рядки ПР 4 лишаються з NULL.
alter table public.tournaments
  add column owner_id uuid default public.my_profile_id() references public.profiles (id) on delete cascade;

alter table public.teams
  add column owner_id uuid default public.my_profile_id() references public.profiles (id) on delete cascade;

alter table public.reports
  add column owner_id uuid default public.my_profile_id() references public.profiles (id) on delete cascade;

create function public.owns_tournament(p_tournament_id uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.tournaments
    where id = p_tournament_id and owner_id = public.my_profile_id()
  )
$$;

create function public.owns_team(p_team_id uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.teams
    where id = p_team_id and owner_id = public.my_profile_id()
  )
$$;

create function public.participates_in_tournament(p_tournament_id uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.tournament_applications ta
    join public.teams tm on tm.id = ta.team_id
    where ta.tournament_id = p_tournament_id
      and tm.owner_id = public.my_profile_id()
  )
$$;

create function public.can_see_tournament(p_tournament_id uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select public.owns_tournament(p_tournament_id)
      or public.participates_in_tournament(p_tournament_id)
$$;

-- 5. Видалення тимчасових політик ПР 4 на всіх 5 таблицях.
drop policy "pr4_temp_all" on public.tournaments;
drop policy "pr4_temp_all" on public.teams;
drop policy "pr4_temp_all" on public.tournament_applications;
drop policy "pr4_temp_all" on public.matches;
drop policy "pr4_temp_all" on public.reports;

-- 6. Неавторизовані запити без сеансу не можуть змінювати жодну таблицю.
revoke insert, update, delete on
  public.tournaments,
  public.teams,
  public.tournament_applications,
  public.matches,
  public.reports
from anon;

-- 7. Користувач може оновлювати у профілі лише ім'я, а не власну роль.
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

-- 8. Політики доступу за користувачем, участю у турнірі (В1) і роллю (В6).

-- Профілі
create policy "profiles_select" on public.profiles
  for select to authenticated using (true);

create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Турніри
create policy "tournaments_select" on public.tournaments
  for select to authenticated
  using (
    owner_id = public.my_profile_id()
    or public.participates_in_tournament(id)
  );

create policy "tournaments_insert_organizer" on public.tournaments
  for insert to authenticated
  with check (public.my_role() = 'organizer' and owner_id = public.my_profile_id());

create policy "tournaments_update_owner" on public.tournaments
  for update to authenticated
  using (owner_id = public.my_profile_id())
  with check (owner_id = public.my_profile_id());

create policy "tournaments_delete_owner" on public.tournaments
  for delete to authenticated
  using (owner_id = public.my_profile_id());

-- Команди
create policy "teams_select" on public.teams
  for select to authenticated
  using (
    owner_id = public.my_profile_id()
    or exists (
      select 1 from public.tournament_applications ta
      where ta.team_id = teams.id and public.owns_tournament(ta.tournament_id)
    )
  );

create policy "teams_insert_own" on public.teams
  for insert to authenticated
  with check (owner_id = public.my_profile_id());

create policy "teams_update_own" on public.teams
  for update to authenticated
  using (owner_id = public.my_profile_id())
  with check (owner_id = public.my_profile_id());

create policy "teams_delete_own" on public.teams
  for delete to authenticated
  using (owner_id = public.my_profile_id());

-- Заявки команд на турніри (M:N)
create policy "applications_select" on public.tournament_applications
  for select to authenticated
  using (public.owns_tournament(tournament_id) or public.owns_team(team_id));

create policy "applications_insert" on public.tournament_applications
  for insert to authenticated
  with check (public.owns_team(team_id) or public.owns_tournament(tournament_id));

create policy "applications_update_organizer" on public.tournament_applications
  for update to authenticated
  using (public.owns_tournament(tournament_id))
  with check (public.owns_tournament(tournament_id));

create policy "applications_delete" on public.tournament_applications
  for delete to authenticated
  using (public.owns_tournament(tournament_id) or public.owns_team(team_id));

-- Матчі
create policy "matches_select" on public.matches
  for select to authenticated
  using (public.can_see_tournament(tournament_id));

create policy "matches_insert_organizer" on public.matches
  for insert to authenticated
  with check (public.owns_tournament(tournament_id));

create policy "matches_update_participant" on public.matches
  for update to authenticated
  using (public.can_see_tournament(tournament_id))
  with check (public.can_see_tournament(tournament_id));

create policy "matches_delete_organizer" on public.matches
  for delete to authenticated
  using (public.owns_tournament(tournament_id));

-- Скарги та модерація (В6: змінювати статус скарги може лише організатор-власник турніру)
create policy "reports_select" on public.reports
  for select to authenticated
  using (owner_id = public.my_profile_id() or public.owns_tournament(tournament_id));

create policy "reports_insert_participant" on public.reports
  for insert to authenticated
  with check (owner_id = public.my_profile_id() and public.can_see_tournament(tournament_id));

create policy "reports_update_organizer" on public.reports
  for update to authenticated
  using (public.my_role() = 'organizer' and public.owns_tournament(tournament_id))
  with check (public.my_role() = 'organizer' and public.owns_tournament(tournament_id));

create policy "reports_delete_organizer" on public.reports
  for delete to authenticated
  using (public.my_role() = 'organizer' and public.owns_tournament(tournament_id));
