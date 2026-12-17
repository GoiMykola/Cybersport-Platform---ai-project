-- Міграція 6: виправлення за результатами аудиту політик безпеки (практична робота 7, крок 9).
-- 1. Забороняємо ролям public і anon викликати функції security definer із ПР 5.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.my_profile_id() from public, anon;
revoke execute on function public.my_role() from public, anon;
revoke execute on function public.owns_tournament(uuid) from public, anon;
revoke execute on function public.owns_team(uuid) from public, anon;
revoke execute on function public.participates_in_tournament(uuid) from public, anon;
revoke execute on function public.can_see_tournament(uuid) from public, anon;

grant execute on function public.my_profile_id() to authenticated;
grant execute on function public.my_role() to authenticated;
grant execute on function public.owns_tournament(uuid) to authenticated;
grant execute on function public.owns_team(uuid) to authenticated;
grant execute on function public.participates_in_tournament(uuid) to authenticated;
grant execute on function public.can_see_tournament(uuid) to authenticated;

-- 2. Звужуємо політику profiles_select з using (true) до лише власного профілю користувача.
drop policy "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles
  for select to authenticated
  using (user_id = auth.uid());

-- 3. Забираємо зайвий привілей SELECT у ролі anon на 5 таблицях ПР 4.
revoke select on
  public.tournaments,
  public.teams,
  public.tournament_applications,
  public.matches,
  public.reports
from anon;
