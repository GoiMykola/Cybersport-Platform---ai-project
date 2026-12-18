import { ActionForm } from "@/components/action-form";
import { LogInIcon, ShieldAlertIcon, TrophyIcon } from "@/components/ui/icons";
import { db } from "@/lib/data/db/client";
import { signInAction, signOutAction, signUpAction } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next = "/" } = await searchParams;
  const { data } = await db().auth.getUser();

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-4">
      <div className="text-center space-y-2">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#ff3b5c]/35 bg-[#ff3b5c]/10 px-3.5 py-1 text-xs font-semibold text-rose-200">
          <TrophyIcon className="h-3.5 w-3.5 text-[#ff3b5c]" />
          <span>ArenaCollege · Авторизація учасників</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          Увійдіть на кіберспортивну арену
        </h1>
        <p className="mx-auto max-w-lg text-sm text-zinc-400">
          Керуйте турнірами, ростерами та матчами в реальному часі з захищеним
          доступом на рівні рядків бази даних.
        </p>
      </div>

      {data.user ? (
        <section className="arena-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border-amber-500/35 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
              <ShieldAlertIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-amber-300">
                Активний сеанс
              </p>
              <p className="text-sm text-zinc-200">
                Ви увійшли як{" "}
                <strong className="font-semibold text-white">
                  {data.user.email}
                </strong>
              </p>
            </div>
          </div>
          <form action={signOutAction}>
            <button
              type="submit"
              className="btn-secondary min-h-[42px] rounded-xl px-4 py-2 text-sm font-semibold"
            >
              Вийти
            </button>
          </form>
        </section>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Sign In */}
        <section className="arena-card relative overflow-hidden rounded-3xl p-6 sm:p-7 space-y-5">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ff3b5c] to-amber-400"
          />
          <div className="flex items-center gap-2.5">
            <LogInIcon className="h-5 w-5 text-[#ff3b5c]" />
            <h2 className="font-display text-xl font-bold text-white">Вхід</h2>
          </div>

          <ActionForm action={signInAction} className="space-y-4">
            <input type="hidden" name="next" value={next} />
            <div className="space-y-1.5">
              <label
                htmlFor="signin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Електронна пошта
              </label>
              <input
                id="signin-email"
                name="email"
                type="email"
                required
                placeholder="Пошта"
                className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="signin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Пароль
              </label>
              <input
                id="signin-password"
                name="password"
                type="password"
                required
                placeholder="Пароль"
                className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="btn-crimson min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              Увійти
            </button>
          </ActionForm>
        </section>

        {/* Sign Up */}
        <section className="arena-card relative overflow-hidden rounded-3xl p-6 sm:p-7 space-y-5">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 to-violet-500"
          />
          <div className="flex items-center gap-2.5">
            <TrophyIcon className="h-5 w-5 text-sky-400" />
            <h2 className="font-display text-xl font-bold text-white">
              Реєстрація
            </h2>
          </div>

          <ActionForm action={signUpAction} className="space-y-4">
            <input type="hidden" name="next" value={next} />
            <div className="space-y-1.5">
              <label
                htmlFor="signup-name"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Ім&apos;я та прізвище
              </label>
              <input
                id="signup-name"
                name="full_name"
                required
                placeholder="Ім'я та прізвище"
                className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="signup-email"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Електронна пошта
              </label>
              <input
                id="signup-email"
                name="email"
                type="email"
                required
                placeholder="Пошта"
                className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="signup-password"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Пароль (від 6 символів)
              </label>
              <input
                id="signup-password"
                name="password"
                type="password"
                required
                minLength={6}
                placeholder="Пароль (від 6 символів)"
                className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl border border-sky-500/45 bg-sky-500/15 px-4 py-2.5 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
            >
              Зареєструватися
            </button>
          </ActionForm>
        </section>
      </div>
    </div>
  );
}
