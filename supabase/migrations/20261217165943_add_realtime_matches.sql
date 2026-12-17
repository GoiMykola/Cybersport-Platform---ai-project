-- Складна складова «оновлення в реальному часі» (Supabase Realtime), тема-01.
-- Зміни в таблицях matches і tournaments надходять у браузер; хто що отримує, вирішують політики select.
alter publication supabase_realtime add table public.matches;
alter publication supabase_realtime add table public.tournaments;
