import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { createTournamentAction } from "./actions";

export default function NewTournamentPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
            Ф1 · Панель організатора
          </p>
          <h1 className="text-2xl font-bold text-white">Створення турніру</h1>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          ← На головну
        </Link>
      </div>

      <ActionForm
        action={createTournamentAction}
        className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5"
      >
        <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
          Форма працює через серверну дію з валідацією на сервері та збереженням
          у базі даних.
        </p>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="tournament-name"
              className="block text-sm font-medium text-slate-200"
            >
              Назва турніру *
            </label>
            <input
              id="tournament-name"
              name="name"
              type="text"
              required
              placeholder="Наприклад, Зимовий кубок коледжу з CS2"
              defaultValue="Зимовий кубок коледжу з CS2"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="tournament-game"
                className="block text-sm font-medium text-slate-200"
              >
                Відеогра (дисципліна) *
              </label>
              <select
                id="tournament-game"
                name="game"
                defaultValue="CS2"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
              >
                <option value="CS2">CS2</option>
                <option value="Valorant">Valorant</option>
                <option value="Dota 2">Dota 2</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="tournament-limit"
                className="block text-sm font-medium text-slate-200"
              >
                Ліміт команд (Single Elimination) *
              </label>
              <select
                id="tournament-limit"
                name="maxTeams"
                defaultValue="4"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
              >
                <option value="4">4 команди (півфінали + фінал)</option>
                <option value="8">8 команд (чвертьфінали + фінал)</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="tournament-date"
                className="block text-sm font-medium text-slate-200"
              >
                Дата початку *
              </label>
              <input
                id="tournament-date"
                name="startDate"
                type="text"
                required
                defaultValue="15.10.2026"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-sm font-medium text-slate-200">
                Початковий статус
              </span>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm text-sky-300">
                Реєстрація
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              Створити турнір
            </button>
            <Link
              href="/tournaments/1"
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
            >
              Переглянути приклад турніру →
            </Link>
          </div>
          <Link
            href="/"
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            Скасувати
          </Link>
        </div>
      </ActionForm>
    </div>
  );
}
