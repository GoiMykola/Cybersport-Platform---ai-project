import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import {
  ArrowLeftIcon,
  CalendarIcon,
  PlusIcon,
  SwordsIcon,
  TrophyIcon,
} from "@/components/ui/icons";
import { createTournamentAction } from "./actions";

export default function NewTournamentPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff3b5c]">
            Ф1 · Панель організатора
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">
            Створення турніру
          </h1>
        </div>
        <Link
          href="/"
          className="btn-secondary inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>На головну</span>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ActionForm
          action={createTournamentAction}
          className="arena-card lg:col-span-2 rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-start gap-3 rounded-2xl border border-sky-500/25 bg-sky-500/10 px-4 py-3.5 text-xs text-sky-200">
            <TrophyIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <p className="leading-relaxed">
              Новий турнір публікується зі статусом <strong>Реєстрація</strong>{" "}
              та проходить серверну валідацію і перевірку ролі організатора через
              RLS.
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="tournament-name"
                className="block text-sm font-semibold text-zinc-200"
              >
                Назва турніру <span className="text-[#ff3b5c]">*</span>
              </label>
              <input
                id="tournament-name"
                name="name"
                type="text"
                required
                placeholder="Наприклад, Зимовий кубок коледжу з CS2"
                defaultValue="Зимовий кубок коледжу з CS2"
                className="arena-input min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="tournament-game"
                  className="block text-sm font-semibold text-zinc-200"
                >
                  Дисципліна <span className="text-[#ff3b5c]">*</span>
                </label>
                <select
                  id="tournament-game"
                  name="game"
                  defaultValue="CS2"
                  className="arena-input min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm"
                >
                  <option value="CS2">CS2</option>
                  <option value="Valorant">Valorant</option>
                  <option value="Dota 2">Dota 2</option>
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="tournament-limit"
                  className="block text-sm font-semibold text-zinc-200"
                >
                  Ліміт команд <span className="text-[#ff3b5c]">*</span>
                </label>
                <select
                  id="tournament-limit"
                  name="maxTeams"
                  defaultValue="4"
                  className="arena-input min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm"
                >
                  <option value="4">4 команди (півфінали + фінал)</option>
                  <option value="8">8 команд (чвертьфінали + фінал)</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="tournament-date"
                  className="block text-sm font-semibold text-zinc-200"
                >
                  Дата початку <span className="text-[#ff3b5c]">*</span>
                </label>
                <input
                  id="tournament-date"
                  name="startDate"
                  type="text"
                  required
                  defaultValue="15.10.2026"
                  className="arena-input min-h-[44px] w-full rounded-xl px-4 py-2.5 font-mono text-sm"
                />
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-semibold text-zinc-200">
                  Стартовий статус
                </span>
                <div className="flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-500/25 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span>Реєстрація</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <button
              type="submit"
              className="btn-crimson inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Створити турнір</span>
            </button>
            <Link
              href="/"
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              Скасувати
            </Link>
          </div>
        </ActionForm>

        {/* Side briefing card */}
        <aside className="arena-card rounded-3xl p-6 space-y-5 self-start">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <SwordsIcon className="h-5 w-5" />
            </span>
            <h2 className="font-display text-base font-bold text-white">
              Регламент арени
            </h2>
          </div>

          <ul className="space-y-3.5 text-xs leading-relaxed text-zinc-300">
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff3b5c]" />
              <span>
                <strong>Single Elimination:</strong> після підтвердження рівно 4
                або 8 команд формується турнірна сітка на вибування.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
              <span>
                <strong>Доступ за ролями:</strong> створювати й модерувати
                турніри може лише користувач із роллю організатора.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>
                <strong>Безкоштовний формат:</strong> студентські турніри без
                внесків, ставок і грошових призів.
              </span>
            </li>
          </ul>

          <div className="rounded-2xl border border-white/8 bg-[#0d0e15] p-4 text-xs text-zinc-400">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
              <CalendarIcon className="h-3.5 w-3.5 text-[#ff3b5c]" />
              <span>Після створення</span>
            </div>
            <p className="mt-1.5 leading-relaxed">
              Ви одразу потрапите на сторінку турніру для підтвердження заявок,
              керування сіткою та ШІ-підсумків.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
