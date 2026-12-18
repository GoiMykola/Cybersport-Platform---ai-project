# ArenaCollege — Турнірна платформа для кіберспорту

## 1. Що це

**ArenaCollege** (тема-01) — вебзастосунок для організації та проведення кіберспортивних турнірів між студентськими командами коледжу (CS2, Dota 2, Valorant). Організатор створює турніри, підтверджує заявки, генерує сітку Single Elimination, розглядає скарги й формує ШІ-підсумок турніру, а капітани та гравці керують складами команд і стежать за оновленнями рахунків у реальному часі (Supabase Realtime).

Публічна версія: https://cybersport-platform-ai-project.vercel.app

## 2. Стек і версії

- **Node.js**: `>=24 <25` (перевірено на v24)
- **Фреймворк**: Next.js `16.3.6` (App Router), React `19.2.8`, TypeScript `^5`, Tailwind CSS `^4`
- **База даних, автентифікація та Realtime**: хмарний Supabase (`@supabase/supabase-js` `^2.117.3`, `@supabase/ssr` `^0.12.7`, Supabase CLI `^2.120.0`)
- **ШІ-провайдер**: Google Gemini API (серверна функція Ф8 — ШІ-підсумок турніру)
- **Тестування й перевірка коду**: Vitest `^3`, ESLint `^9` (`eslint-config-next` `16.3.6`)
- **Хостинг і CI**: Vercel (Production і Preview), GitHub Actions + CodeQL

Доступні скрипти з `package.json`: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm test`.

## 3. Необхідні акаунти

Для повного запуску проєкту з нуля потрібні безкоштовні акаунти:
1. **GitHub** (репозиторій, Codespaces, GitHub Actions, CodeQL).
2. **Supabase** (хмарна база PostgreSQL, Auth, Realtime).
3. **Vercel** (бойове та попереднє розгортання).
4. **Google AI Studio** (отримання `GEMINI_API_KEY` для ШІ-функції).

## 4. Створення Codespace

1. Відкрийте сторінку репозиторію на GitHub → натисніть **`Code`** → вкладка **`Codespaces`** → **`Create codespace on main`**.
2. Середовище автоматично підніме контейнер із Node.js 24 і встановить залежності з `package-lock.json` (за потреби запустіть `npm ci` вручну).
3. Увесь подальший запуск, міграції та тести виконуються в терміналі Codespace — локальне встановлення бази або Docker не потрібні.

## 5. Змінні середовища

| Назва змінної | Де взяти значення | `.env.local` | Vercel Production | Vercel Preview | GitHub Actions Secrets |
|---|---|---:|---:|---:|---:|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → `Project Settings` → `Data API` (Project URL) | так | так (Config) | так (Config) | так |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → `Project Settings` → `API Keys` (Publishable / anon key) | так | так (Config) | так (Config) | так |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → `Project Settings` → `API Keys` (Secret key; кодом застосунку не використовується) | опційно | ні | ні | ні |
| `TEST_USER_A_EMAIL` | Пошта тестового акаунта А (організатор), створеного в п. 8 | так | ні | ні | так |
| `TEST_USER_B_EMAIL` | Пошта тестового акаунта Б (гравець), створеного в п. 8 | так | ні | ні | так |
| `TEST_USER_PASSWORD` | Спільний пароль тестових акаунтів А і Б (від 6 символів) | так | ні | ні | так |
| `GEMINI_API_KEY` | Google AI Studio → `API keys` → `Create API key` (окремі ключі для Prod і Preview) | так | так (Secret, ключ 1) | так (Secret, ключ 2) | ні |

## 6. Файл `.env.example`

У корені репозиторію є шаблон `.env.example` із назвами всіх змінних без значень:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
TEST_USER_A_EMAIL=
TEST_USER_B_EMAIL=
TEST_USER_PASSWORD=
GEMINI_API_KEY=
```

Створіть локальний файл змінних (він ігнорується через `.gitignore`) і заповніть значення без пробілів та лапок:

```bash
cp .env.example .env.local
```

Перевірте, що файл не відстежується Git:

```bash
git check-ignore -v .env.local
```

## 7. Налаштування хмарної бази даних (Supabase)

1. На https://supabase.com/dashboard натисніть **`New project`**, задайте назву, пароль бази та регіон, дочекайтесь активації.
2. У панелі Supabase вимкніть підтвердження пошти для реєстрації без листів: **`Authentication` → `Sign In / Providers` → `Email` → `Confirm email` → вимкнути (Save)**.
3. Скопіюйте 20-символьний `project-ref` із URL проєкту та застосуйте всі 6 міграцій із `supabase/migrations/`:

```bash
npx supabase login
npx supabase link --project-ref <ваш-project-ref>
npx supabase db push
```

Міграції, які застосовуються послідовно:
- `20261217161342_create_schema.sql` — 5 основних таблиць (`tournaments`, `teams`, `tournament_applications`, `matches`, `reports`)
- `20261217163027_add_tournaments_ai_recap.sql` — поле `ai_recap` для ШІ-підсумку
- `20261217165557_access_by_user.sql` — таблиця `profiles`, тригер створення профілю, RLS-політики за ролями й участю
- `20261217165943_add_realtime_matches.sql` — публікація `matches` і `tournaments` для Supabase Realtime
- `20261217182147_ai_guard.sql` — таблиці `ai_calls`, `ai_cache` і функція добового бюджету `ai_app_calls_today()`
- `20261217230342_policy_fixes.sql` — посилення політик за аудитом ПР 7 (`revoke execute` для `anon`, звуження `profiles_select`, `revoke select` для `anon`)

Перевірка синхронізації міграцій (усі 6 мають бути в колонках `Local` і `Remote`):

```bash
npx supabase migration list
```

Кошики Supabase Storage не потрібні, оскільки складна складова проєкту — Supabase Realtime.

## 8. Тестові акаунти й ролі

Тести перевіряють роботу організатора (акаунт А) та ізоляцію чужих даних для звичайного гравця (акаунт Б):

1. Створіть два акаунти в **`Authentication` → `Users` → `Add user` → `Create new user`** (або через сторінку `/login` застосунку) з адресами `TEST_USER_A_EMAIL` і `TEST_USER_B_EMAIL` та спільним паролем `TEST_USER_PASSWORD`. Позначте **Auto Confirm User**, якщо створюєте з панелі.
2. Тригер `on_auth_user_created` автоматично створить рядки в `public.profiles` із роллю `player` за замовчуванням.
3. Призначте акаунту А роль `organizer` у **`SQL Editor` → `New query`** (замість `<email-акаунта-А>` підставте пошту акаунта А):

```sql
update public.profiles
set role = 'organizer'
where user_id = (select id from auth.users where email = '<email-акаунта-А>');
```

Акаунт Б лишається з роллю `player`. Тести самі створюють і прибирають власні тестові турніри й заявки.

## 9. Запуск тестів

```bash
npm test
```

Очікуваний підсумок (усі 5 файлів і 22 тести проходять без помилок):

```text
 Test Files  5 passed (5)
      Tests  22 passed (22)
```

Перевірка лінтера та збірки:

```bash
npm run lint
npm run build
```

## 10. Запуск застосунку в режимі розробки

```bash
npm run dev
```

Дочекайтеся рядка `Ready`, відкрийте вкладку **`Ports`** у Codespace → рядок `3000` → значок глобуса **`Open in Browser`** (або http://localhost:3000). Незалогіненого відвідувача автоматично перенаправить на `/login` — увійдіть акаунтом А або зареєструйте новий акаунт.

## 11. Розгортання на Vercel

1. На https://vercel.com натисніть **`Add New…` → `Project`** та імпортуйте цей репозиторій GitHub.
2. У **`Settings` → `Environment Variables`** додайте змінні відповідно до таблиці з розділу 5:
   - `NEXT_PUBLIC_SUPABASE_URL` і `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Type: **Config**, Environments: **Production** і **Preview**).
   - `GEMINI_API_KEY` (Type: **Secret**, окремий ключ для **Production** та окремий для **Preview**).
   - `SUPABASE_SERVICE_ROLE_KEY` і `TEST_USER_*` на Vercel **не додаються**. Задачі за розкладом (Cron / `vercel.json`) у проєкті не використовуються.
3. Кожне злиття pull request у гілку `main` автоматично запускає бойове розгортання (**Production**), а відкритий pull request отримує попереднє розгортання (**Preview**).

## 12. Конвеєр перевірок (CI) і правило захисту гілки `main`

1. У GitHub відкрийте **`Settings` → `Secrets and variables` → `Actions`** і додайте 5 секретів репозиторію:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `TEST_USER_A_EMAIL`
   - `TEST_USER_B_EMAIL`
   - `TEST_USER_PASSWORD`
2. Конвеєр `.github/workflows/ci.yml` автоматично запускає 3 перевірки (`lint`, `test`, `secrets`) на кожен push і pull request у `main`; додатково в **`Settings` → `Advanced Security`** увімкнено **CodeQL**, **Secret scanning** і **Push protection**.
3. У **`Settings` → `Rules` → `Rulesets`** діє активне правило **`main-protection`** (Target: default branch `main`, Bypass list порожній):
   - заборонено видалення гілки та `force push`;
   - обов'язковий pull request перед злиттям (`Required approvals: 0`);
   - обов'язкові зелені перевірки статусу `lint`, `test`, `secrets` та `CodeQL` (Security alerts: `High or higher`, Alerts: `None`).

Пряме надсилання `git push` у `main` відхиляється сервером; будь-яка зміна потрапляє в `main` лише через окрему гілку та pull request із зеленими перевірками.
