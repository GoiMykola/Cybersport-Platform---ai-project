# Аудит безпеки ПР 7

**Тема:** тема-01 · Турнірна платформа для кіберспорту  
**Виконавець:** Мізін Владислав Володимирович, група 1П-24(А)

## 5.1. Таблиця знахідок

| № | Джерело | Назва знахідки | Критичність | Файл і рядок або об'єкт бази | Що зроблено | Доказ |
|---|---|---|---|---|---|---|
| З1 | npm audit | `sharp <0.35.5` (вразливість у librsvg CVE-2026-96889) | висока | `package-lock.json` (`node_modules/sharp`) | Виправлено: безпечне оновлення `npm audit fix` (без `--force`) | `dc3d995`; `npm audit --omit=dev` без `sharp` |
| З2 | npm audit | `source-map-js 1.0.0–1.2.1` (event-loop DoS) | висока | `package-lock.json` (`node_modules/source-map-js`) | Виправлено: безпечне оновлення `npm audit fix` (без `--force`) | `dc3d995`; `npm audit --omit=dev` без `source-map-js` |
| З3 | npm audit | `semver 7.0.0–7.8.5` (ReDoS у `sharp/semver`) та dev-пакети (`cross-spawn`, `vite`, `zod`, `minimatch`) | середня | `package-lock.json` | Виправлено: безпечне оновлення `npm audit fix` (без `--force`) | `dc3d995`; 13 із 17 вразливостей усунуто |
| З4 | npm audit | `next 16.0.0–16.4.4` (оновлення до `16.5.3` потребує `--force`) | середня (невиправна без `--force` за обмеженнями курсу) | `package.json` (`next@16.3.6`) | Обґрунтовано в 5.2 і 5.3: `npm audit fix --force` заборонено правилами курсу; застосунок на Vercel не використовує `use cache`, Image Optimization із SVG та Edge runtime routes | `npm audit --omit=dev` |
| З5 | npm audit | `vitest` (`@vitest/mocker`, `tinypool`, devDependencies; оновлення до `5.1.2` потребує `--force`) | середня (знижено на 1 рівень як `devDependencies`) | `package.json` (`vitest@^3`) | Обґрунтовано в 5.2 і 5.3: тестовий раннер лише для розробки, не потрапляє у продакшн-збірку на Vercel; `--force` заборонено | `npm audit` |
| З6 | аудит політик / Advisor | 7 функцій `security definer` із `anon_викликає = true` (`can_see_tournament`, `handle_new_user`, `my_profile_id`, `my_role`, `owns_team`, `owns_tournament`, `participates_in_tournament`) | середня | `public.*` (міграція ПР 5) | Виправлено: міграція `policy_fixes` (`revoke execute ... from public, anon`, `grant execute ... to authenticated`); кількість попереджень Advisor зменшилася з 16 до 8 | `ea3abc1`, `20261217230342_policy_fixes.sql`; Запит 3: `anon_викликає = false` |
| З7 | аудит політик | Політика `profiles_select` має умову `using (true)` (позначка «ДОЗВОЛЯЄ ВСЕ») | середня | `public.profiles` (`profiles_select`) | Виправлено: міграція `policy_fixes` замінила `using (true)` на `using (user_id = auth.uid())` | `ea3abc1`, `20261217230342_policy_fixes.sql`; Запит 2: 0 позначок ризику |
| З8 | аудит політик | Роль `anon` має привілей `SELECT` на 5 таблицях ПР 4 (`anon_читає = true`, хоча політик для `anon` немає) | низька | `public.tournaments`, `teams`, `tournament_applications`, `matches`, `reports` | Виправлено: міграція `policy_fixes` (`revoke select ... from anon`) | `ea3abc1`, `20261217230342_policy_fixes.sql`; Запит 1: `anon_читає = false` |
| З9 | Advisor | `WARN: Leaked Password Protection Disabled` | середня | `Auth` (налаштування проєкту Supabase) | Обґрунтовано в 5.2: перевірка паролів за базою витоків доступна лише на платному тарифі Supabase Pro; застосунок не зберігає платіжних чи чутливих персональних даних | Скріншот С2 |
| З10 | Advisor | `WARN: Signed-In Users Can Execute SECURITY DEFINER Function` (7 функцій після `policy_fixes`) | середня | `public.ai_app_calls_today`, `can_see_tournament`, `my_profile_id`, `my_role`, `owns_team`, `owns_tournament`, `participates_in_tournament` | Обґрунтовано в 5.2: це read-only допоміжні функції RLS і лічильника ШІ з `set search_path = ''`, що повертають лише прапор/UUID/число для поточного `auth.uid()`, а `anon` заблоковано | Скріншот С2; `20261217230342_policy_fixes.sql` |

## 5.6. Аудит політик доступу (стан після кроку 9)

| Таблиця | Політика | Дія | Кому | Умова своїми словами | Позначка запиту 2 | Що змінилося з ПР 5 |
|---|---|---|---|---|---|---|
| `ai_cache` | `ai_cache_insert_own` | INSERT | `{authenticated}` | Додавати кеш ШІ-відповідей може лише власник (`user_id = auth.uid()`) | — | додано в ПР 6 |
| `ai_cache` | `ai_cache_select_own` | SELECT | `{authenticated}` | Читати кеш ШІ-відповідей може лише власник (`user_id = auth.uid()`) | — | додано в ПР 6 |
| `ai_cache` | `ai_cache_update_own` | UPDATE | `{authenticated}` | Оновлювати кеш ШІ-відповідей може лише власник (`user_id = auth.uid()`) | — | додано в ПР 6 |
| `ai_calls` | `ai_calls_insert_own` | INSERT | `{authenticated}` | Фіксувати власні виклики ШІ може лише власник (`user_id = auth.uid()`) | — | додано в ПР 6 |
| `ai_calls` | `ai_calls_select_own` | SELECT | `{authenticated}` | Читати журнал своїх викликів ШІ може лише власник (`user_id = auth.uid()`) | — | додано в ПР 6 |
| `matches` | `matches_delete_organizer` | DELETE | `{authenticated}` | Видаляти матч може лише організатор-власник турніру | — | без змін |
| `matches` | `matches_insert_organizer` | INSERT | `{authenticated}` | Створювати матч може лише організатор-власник турніру | — | без змін |
| `matches` | `matches_select` | SELECT | `{authenticated}` | Читати матчі може організатор або учасник турніру (`can_see_tournament`) | — | без змін |
| `matches` | `matches_update_participant` | UPDATE | `{authenticated}` | Оновлювати матч (рахунок/статус) може організатор або учасник турніру | — | без змін |
| `profiles` | `profiles_select` | SELECT | `{authenticated}` | Користувач читає лише власний профіль (`user_id = auth.uid()`) | — | змінено в ПР 7 (`20261217230342_policy_fixes.sql`) |
| `profiles` | `profiles_update_own` | UPDATE | `{authenticated}` | Оновлювати лише власний профіль (`user_id = auth.uid()`, тільки `full_name`) | — | без змін |
| `reports` | `reports_delete_organizer` | DELETE | `{authenticated}` | Видаляти скаргу може лише організатор-власник турніру | — | без змін |
| `reports` | `reports_insert_participant` | INSERT | `{authenticated}` | Подавати скаргу може лише учасник або організатор від свого імені | — | без змін |
| `reports` | `reports_select` | SELECT | `{authenticated}` | Читати скаргу може її автор або організатор-власник турніру | — | без змін |
| `reports` | `reports_update_organizer` | UPDATE | `{authenticated}` | Змінювати статус скарги може лише організатор-власник турніру (В6) | — | без змін |
| `teams` | `teams_delete_own` | DELETE | `{authenticated}` | Видаляти команду може лише її капітан-власник | — | без змін |
| `teams` | `teams_insert_own` | INSERT | `{authenticated}` | Створювати команду може лише власник від свого профілю | — | без змін |
| `teams` | `teams_select` | SELECT | `{authenticated}` | Читати команду може її власник або організатор турніру, куди подано заявку | — | без змін |
| `teams` | `teams_update_own` | UPDATE | `{authenticated}` | Оновлювати команду може лише її капітан-власник | — | без змін |
| `tournament_applications` | `applications_delete` | DELETE | `{authenticated}` | Видаляти заявку може власник турніру або власник команди | — | без змін |
| `tournament_applications` | `applications_insert` | INSERT | `{authenticated}` | Подавати заявку може власник команди або власник турніру | — | без змін |
| `tournament_applications` | `applications_select` | SELECT | `{authenticated}` | Читати заявку може власник турніру або власник команди | — | без змін |
| `tournament_applications` | `applications_update_organizer` | UPDATE | `{authenticated}` | Підтверджувати або відхиляти заявку може лише організатор-власник | — | без змін |
| `tournaments` | `tournaments_delete_owner` | DELETE | `{authenticated}` | Видаляти турнір може лише його організатор-власник | — | без змін |
| `tournaments` | `tournaments_insert_organizer` | INSERT | `{authenticated}` | Створювати турнір може лише користувач із роллю `organizer` від свого імені | — | без змін |
| `tournaments` | `tournaments_select` | SELECT | `{authenticated}` | Читати турнір може його власник або учасник команди в цьому турнірі | — | без змін |
| `tournaments` | `tournaments_update_owner` | UPDATE | `{authenticated}` | Оновлювати турнір може лише його організатор-власник | — | без змін |

- Тимчасових політик ПР 4 (`pr4_temp%`): **0**.
- Позначок «ДОЗВОЛЯЄ ВСЕ» після кроку 9: **0**.
- Позначок «ДЛЯ НЕЗАЛОГІНЕНИХ»: **0**.
- Кошики Storage (запит 4): не застосовно (складна складова проєкту — Supabase Realtime, не Storage).
- Службовий ключ (`SUPABASE_SERVICE_ROLE_KEY`): не використовується ніде в коді застосунку (`app/`, `lib/`, `components/`, `proxy.ts`), оскільки всі операції виконуються через публічний ключ із сеансом користувача й RLS-політиками бази.
