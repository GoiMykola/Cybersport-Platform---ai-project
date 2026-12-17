-- Міграція 5: лічильники викликів мовної моделі та кеш відповідей (практична робота 6).
-- Тема-01: «Турнірна платформа для кіберспорту» (Ф8 · ШІ-підсумок турніру).
-- Лічильники й кеш зберігаються лише в базі: на Vercel пам'ять між викликами не зберігається.

-- 1. Таблиця викликів моделі: один рядок на кожен виклик; cached = true — відповідь із кешу.
create table public.ai_calls (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  cached boolean not null default false,
  created_at timestamptz not null default now()
);

create index ai_calls_user_time on public.ai_calls (user_id, created_at);

-- 2. Таблиця кешу відповідей: окремий кеш для кожного користувача (user_id у первинному ключі).
create table public.ai_cache (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key text not null,
  output text not null check (length(output) <= 20000),
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- 3. Увімкнення RLS на обох таблицях тією самою міграцією.
alter table public.ai_calls enable row level security;
alter table public.ai_cache enable row level security;

-- Без входу (anon) — жодних прав.
revoke all on public.ai_calls, public.ai_cache from anon;

-- Лічильник: авторизований користувач додає й читає лише свої виклики; змінити чи видалити не може.
grant select, insert on public.ai_calls to authenticated;
revoke update, delete on public.ai_calls from authenticated;

create policy "ai_calls_insert_own" on public.ai_calls
  for insert to authenticated with check (user_id = auth.uid());

create policy "ai_calls_select_own" on public.ai_calls
  for select to authenticated using (user_id = auth.uid());

-- Кеш: лише власні записи користувача.
grant select, insert, update on public.ai_cache to authenticated;
revoke delete on public.ai_cache from authenticated;

create policy "ai_cache_select_own" on public.ai_cache
  for select to authenticated using (user_id = auth.uid());

create policy "ai_cache_insert_own" on public.ai_cache
  for insert to authenticated with check (user_id = auth.uid());

create policy "ai_cache_update_own" on public.ai_cache
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- 4. Загальний добовий бюджет застосунку (UTC): повертає лише ціле число платних викликів.
create function public.ai_app_calls_today() returns integer
  language sql stable security definer set search_path = '' as $fn$
  select count(*)::integer from public.ai_calls
  where cached = false
    and created_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'
$fn$;

revoke execute on function public.ai_app_calls_today() from public, anon;
grant execute on function public.ai_app_calls_today() to authenticated;
