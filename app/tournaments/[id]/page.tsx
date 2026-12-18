import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { LiveRefresh } from "@/components/live-refresh";
import {
  applicationStatusBadge,
  gameAccent,
  matchStatusBadge,
  tournamentStatusBadge,
} from "@/components/ui/badges";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CrownIcon,
  ShieldAlertIcon,
  SparklesIcon,
  SwordsIcon,
  TrashIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { modelConfigured } from "@/lib/ai/model";
import { getTournament, listApplications } from "@/lib/data/tournaments";
import { listMatchesByTournament } from "@/lib/data/matches";
import { deleteTournamentAction, updateApplicationAction } from "./actions";
import { generateRecapAction } from "./ai-actions";

export default async function TournamentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [tournament, applications, matches] = await Promise.all([
    getTournament(id),
    listApplications(id),
    listMatchesByTournament(id),
  ]);

  if (!tournament) {
    return (
      <div className="arena-card mx-auto max-w-xl rounded-3xl border-dashed border-white/15 p-10 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-[#ff3b5c]">
          <TrophyIcon className="h-7 w-7" />
        </div>
        <h1 className="font-display text-xl font-bold text-white">
          Турнір із цим ідентифікатором не знайдено або його видалено
        </h1>
        <p className="text-sm text-zinc-400">
          Заявок і матчів у цьому турнірі поки немає. Перейдіть до списку
          турнірів, щоб обрати активне змагання.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="btn-crimson inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>До списку турнірів</span>
          </Link>
        </div>
      </div>
    );
  }

  const accent = gameAccent(tournament.game);
  const statusStyle = tournamentStatusBadge(tournament.status);
  const semifinals = matches.filter((m) => m.round.startsWith("Півфінал"));
  const finalMatch = matches.find((m) => m.round === "Фінал");
  const canGenerateBracket =
    tournament.status === "Реєстрація" &&
    tournament.confirmedTeams === tournament.maxTeams;
  const fillPercent = Math.min(
    100,
    Math.round(
      (tournament.confirmedTeams / Math.max(1, tournament.maxTeams)) * 100
    )
  );

  return (
    <div className="space-y-8">
      <LiveRefresh table="matches" />
      <LiveRefresh table="tournaments" />

      {/* Broadcast Tournament Header */}
      <section className="arena-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent.strip}`}
        />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold ${accent.badge}`}
              >
                {tournament.game}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${statusStyle.classes}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
                {tournament.status}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff3b5c]/30 bg-[#ff3b5c]/10 px-3 py-1 text-xs font-medium text-rose-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff3b5c] animate-live-dot" />
                Realtime-канал активний
              </span>
            </div>

            <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {tournament.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <SwordsIcon className="h-3.5 w-3.5 text-zinc-500" />
                <span>{tournament.format}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-3.5 w-3.5 text-zinc-500" />
                <span className="font-mono text-zinc-200">
                  {tournament.startDate}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UsersIcon className="h-3.5 w-3.5 text-zinc-500" />
                <span>
                  Організатор:{" "}
                  <strong className="font-medium text-zinc-200">
                    {tournament.organizer}
                  </strong>
                </span>
              </span>
            </div>

            <div className="max-w-sm space-y-1.5 pt-1">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Підтверджено команд</span>
                <span className="font-mono font-semibold tabular-nums text-white">
                  {tournament.confirmedTeams} / {tournament.maxTeams}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full ${accent.bar}`}
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="btn-secondary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Усі турніри</span>
            </Link>
            <Link
              href="/teams/my"
              className="btn-secondary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <UsersIcon className="h-3.5 w-3.5 text-sky-400" />
              <span>Моя команда</span>
            </Link>
            <Link
              href="/moderation"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
            >
              <ShieldAlertIcon className="h-3.5 w-3.5 text-amber-400" />
              <span>Скарги</span>
            </Link>
            <ActionForm action={deleteTournamentAction}>
              <input type="hidden" name="id" value={tournament.id} />
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
              >
                <TrashIcon className="h-3.5 w-3.5" />
                <span>Видалити</span>
              </button>
            </ActionForm>
          </div>
        </div>
      </section>

      {/* Single Elimination Bracket */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
              Ф4 · Ф6 · Турнірна сітка
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Сітка Single Elimination
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Оберіть будь-який матч, щоб відкрити табло, подати рахунок або
              оскаржити результат.
            </p>
          </div>
          {tournament.status === "Реєстрація" && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                Готовність: {tournament.confirmedTeams} / {tournament.maxTeams}
              </span>
              <button
                type="button"
                disabled={!canGenerateBracket}
                className="btn-gold min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Згенерувати сітку
              </button>
            </div>
          )}
        </div>

        {matches.length === 0 ? (
          <div className="arena-card rounded-3xl border-dashed border-white/15 p-10 text-center space-y-2">
            <SwordsIcon className="mx-auto h-8 w-8 text-zinc-500" />
            <p className="text-sm font-medium text-zinc-200">
              Сітку цього турніру ще не згенеровано
            </p>
            <p className="text-xs text-zinc-400">
              Дочекайтеся підтвердження {tournament.maxTeams} команд для
              формування матчів першого раунду.
            </p>
          </div>
        ) : (
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_40px_1fr]">
            {/* Round 1: Semifinals */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  Раунд 1 · Півфінали
                </h3>
                <span className="font-mono text-[11px] text-zinc-500">
                  {semifinals.length} матчі
                </span>
              </div>

              {semifinals.map((match) => {
                const aWon =
                  match.status === "Завершено" && match.scoreA > match.scoreB;
                const bWon =
                  match.status === "Завершено" && match.scoreB > match.scoreA;

                return (
                  <Link
                    key={match.id}
                    href={`/matches/${match.id}`}
                    className="arena-card-interactive block rounded-2xl p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-zinc-400">
                        {match.round} · {match.scheduledAt}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${matchStatusBadge(
                          match.status
                        )}`}
                      >
                        {match.status}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                          aWon
                            ? "border-amber-500/40 bg-amber-500/10"
                            : "border-white/6 bg-[#0d0e15]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[11px] font-bold text-zinc-300">
                            {match.teamATag}
                          </span>
                          <span
                            className={`truncate font-semibold ${
                              aWon ? "text-amber-200" : "text-white"
                            }`}
                          >
                            {match.teamA}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-lg font-extrabold tabular-nums ${
                            aWon ? "text-amber-300" : "text-zinc-200"
                          }`}
                        >
                          {match.scoreA}
                        </span>
                      </div>

                      <div
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                          bWon
                            ? "border-amber-500/40 bg-amber-500/10"
                            : "border-white/6 bg-[#0d0e15]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[11px] font-bold text-zinc-300">
                            {match.teamBTag}
                          </span>
                          <span
                            className={`truncate font-semibold ${
                              bWon ? "text-amber-200" : "text-zinc-200"
                            }`}
                          >
                            {match.teamB}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-lg font-extrabold tabular-nums ${
                            bWon ? "text-amber-300" : "text-zinc-400"
                          }`}
                        >
                          {match.scoreB}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Bracket visual connector on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:flex h-48 items-center justify-center"
            >
              <div className="relative h-full w-full">
                <div className="absolute left-0 top-6 bottom-6 w-1/2 rounded-r-xl border-y-2 border-r-2 border-white/15" />
                <div className="absolute right-0 top-1/2 h-[2px] w-1/2 -translate-y-1/2 bg-gradient-to-r from-white/15 to-amber-400/60" />
              </div>
            </div>

            {/* Round 2: Grand Final */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CrownIcon className="h-4 w-4 text-amber-400" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  Раунд 2 · Гранд-Фінал
                </h3>
              </div>

              {finalMatch ? (
                <Link
                  href={`/matches/${finalMatch.id}`}
                  className="arena-card-interactive relative block overflow-hidden rounded-2xl border-amber-500/35 p-5"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-amber-400 via-[#ff3b5c] to-amber-400"
                  />
                  <div className="mb-4 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-amber-300">
                      {finalMatch.round} · {finalMatch.scheduledAt}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${matchStatusBadge(
                        finalMatch.status
                      )}`}
                    >
                      {finalMatch.status}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0d0e15] px-4 py-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                          {finalMatch.teamATag}
                        </span>
                        <span className="truncate font-bold text-white">
                          {finalMatch.teamA}
                        </span>
                      </div>
                      <span className="font-mono text-xl font-extrabold tabular-nums text-amber-300">
                        {finalMatch.scoreA}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0d0e15] px-4 py-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {finalMatch.teamBTag ? (
                          <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[11px] font-bold text-zinc-300">
                            {finalMatch.teamBTag}
                          </span>
                        ) : null}
                        <span className="truncate font-medium text-zinc-300">
                          {finalMatch.teamB}
                        </span>
                      </div>
                      <span className="font-mono text-xl font-extrabold tabular-nums text-zinc-400">
                        {finalMatch.scoreB}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-zinc-400">
                    Переможець Півфіналу автоматично оновлюється у фіналі після
                    затвердження результату організатором.
                  </p>
                </Link>
              ) : null}
            </div>
          </div>
        )}
      </section>

      {/* AI Recap Module (Cyber Violet) */}
      <section className="arena-card relative overflow-hidden rounded-3xl border-violet-500/25 p-6 sm:p-8 space-y-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl"
        />

        <div className="relative flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/35">
              <SparklesIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300">
                Ф8 · Gemini AI · Кешована аналітика
              </p>
              <h2 className="font-display text-xl font-bold text-white">
                ШІ-підсумок турніру
              </h2>
            </div>
          </div>
          <span className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] text-violet-200">
            ai_recap
          </span>
        </div>

        {tournament.aiRecap ? (
          <div className="relative rounded-2xl border border-violet-500/30 bg-[#0d0e15] p-5 text-sm leading-relaxed text-zinc-200 whitespace-pre-line">
            {tournament.aiRecap}
          </div>
        ) : (
          <p className="relative text-sm text-zinc-400">
            Підсумок ще не згенеровано. Додайте коротку нотатку про перебіг
            матчів, щоб ШІ сформував структурований огляд турніру.
          </p>
        )}

        {modelConfigured() ? (
          <ActionForm action={generateRecapAction} className="relative space-y-3">
            <input type="hidden" name="tournament_id" value={tournament.id} />
            <label
              htmlFor="recap-note"
              className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
            >
              Нотатка організатора (до 1000 символів)
            </label>
            <textarea
              id="recap-note"
              name="note"
              rows={3}
              required
              maxLength={1000}
              placeholder="Наприклад: Команда Cyber Wolves 1П виграла півфінал 2:1 у напруженій боротьбі, попереду фінал."
              className="arena-input w-full rounded-xl px-4 py-3 text-sm"
            />
            <button
              type="submit"
              className="btn-violet inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold"
            >
              <SparklesIcon className="h-4 w-4" />
              <span>Згенерувати ШІ-підсумок</span>
            </button>
          </ActionForm>
        ) : (
          <p className="relative rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3.5 text-sm text-amber-200">
            Генерація ШІ-підсумку тимчасово недоступна (ключ моделі не
            налаштовано). Решта функцій сторінки турніру працює у звичайному
            режимі.
          </p>
        )}
      </section>

      {/* Team Applications Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
              Ф3 · Реєстрація команд
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              Заявки команд на участь
            </h2>
          </div>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300 tabular-nums">
            Усього заявок: {applications.length}
          </span>
        </div>

        {applications.length === 0 ? (
          <div className="arena-card rounded-3xl border-dashed border-white/15 p-8 text-center text-sm text-zinc-400">
            Заявок на цей турнір поки немає.
          </div>
        ) : (
          <div className="arena-card overflow-x-auto rounded-2xl">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#0d0e15] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">Команда</th>
                  <th className="px-5 py-3.5">Капітан</th>
                  <th className="px-5 py-3.5">Склад</th>
                  <th className="px-5 py-3.5">Статус</th>
                  <th className="px-5 py-3.5 text-right">Дія організатора</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {applications.map((app) => (
                  <tr
                    key={app.id}
                    className="transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-5 py-4 font-semibold text-white">
                      <span className="mr-2 rounded bg-white/8 px-1.5 py-0.5 font-mono text-xs text-amber-300">
                        {app.teamTag}
                      </span>
                      {app.teamName}
                    </td>
                    <td className="px-5 py-4 text-zinc-300">
                      {app.captainNickname}
                    </td>
                    <td className="px-5 py-4 font-mono tabular-nums text-zinc-300">
                      {app.playersCount} / 5
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${applicationStatusBadge(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex gap-2">
                        <ActionForm action={updateApplicationAction}>
                          <input
                            type="hidden"
                            name="applicationId"
                            value={app.id}
                          />
                          <input
                            type="hidden"
                            name="tournamentId"
                            value={tournament.id}
                          />
                          <input
                            type="hidden"
                            name="status"
                            value="Підтверджено"
                          />
                          <button
                            type="submit"
                            className="min-h-[36px] rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/20"
                          >
                            Підтвердити
                          </button>
                        </ActionForm>
                        <ActionForm action={updateApplicationAction}>
                          <input
                            type="hidden"
                            name="applicationId"
                            value={app.id}
                          />
                          <input
                            type="hidden"
                            name="tournamentId"
                            value={tournament.id}
                          />
                          <input
                            type="hidden"
                            name="status"
                            value="Відхилено"
                          />
                          <button
                            type="submit"
                            className="min-h-[36px] rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
                          >
                            Відхилити
                          </button>
                        </ActionForm>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
