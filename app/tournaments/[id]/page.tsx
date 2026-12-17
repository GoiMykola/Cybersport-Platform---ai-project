import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { LiveRefresh } from "@/components/live-refresh";
import { modelConfigured } from "@/lib/ai/model";
import { getTournament, listApplications } from "@/lib/data/tournaments";
import { listMatchesByTournament, type MatchStatus } from "@/lib/data/matches";
import { deleteTournamentAction, updateApplicationAction } from "./actions";
import { generateRecapAction } from "./ai-actions";

function matchBadge(status: MatchStatus): string {
  switch (status) {
    case "Завершено":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    case "Оскаржено":
      return "bg-rose-500/15 text-rose-300 border-rose-500/30";
    case "Очікує підтвердження":
      return "bg-amber-500/15 text-amber-300 border-amber-500/30";
    case "Триває":
      return "bg-sky-500/15 text-sky-300 border-sky-500/30";
    case "Очікує":
      return "bg-slate-700/40 text-slate-300 border-slate-600/40";
  }
}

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
      <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-10 text-center space-y-4">
        <h1 className="text-xl font-bold text-white">
          Турнір із цим ідентифікатором не знайдено або його видалено
        </h1>
        <p className="text-sm text-slate-400">
          Заявок і матчів у цьому турнірі поки немає. Перейдіть до списку
          турнірів, щоб обрати активне змагання.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            ← До списку турнірів
          </Link>
        </div>
      </div>
    );
  }

  const semifinals = matches.filter((m) => m.round.startsWith("Півфінал"));
  const finalMatch = matches.find((m) => m.round === "Фінал");
  const canGenerateBracket =
    tournament.status === "Реєстрація" &&
    tournament.confirmedTeams === tournament.maxTeams;

  return (
    <div className="space-y-8">
      <LiveRefresh table="matches" />
      <LiveRefresh table="tournaments" />
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 text-xs font-mono text-indigo-300">
              {tournament.game}
            </span>
            <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
              Статус: {tournament.status}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-slate-950 px-2.5 py-0.5 text-xs text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Realtime-канал активний (Ф6)
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white">{tournament.name}</h1>
          <p className="text-sm text-slate-400">
            Формат: {tournament.format} · Підтверджено команд:{" "}
            <span className="font-mono text-slate-200">
              {tournament.confirmedTeams}/{tournament.maxTeams}
            </span>{" "}
            · Старт: {tournament.startDate} · Організатор: {tournament.organizer}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="rounded-xl border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            ← До списку турнірів
          </Link>
          <Link
            href="/teams/my"
            className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
          >
            Моя команда
          </Link>
          <Link
            href="/moderation"
            className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-200 hover:bg-amber-500/20 transition-colors"
          >
            Скарги турніру
          </Link>
          <ActionForm action={deleteTournamentAction}>
            <input type="hidden" name="id" value={tournament.id} />
            <button
              type="submit"
              className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors"
            >
              Видалити турнір
            </button>
          </ActionForm>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Турнірна сітка Single Elimination (Ф4, Ф6)
            </h2>
            <p className="text-xs text-slate-400">
              Натисніть на будь-який матч, щоб переглянути деталі, подати
              рахунок або скаргу.
            </p>
          </div>
          {tournament.status === "Реєстрація" && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">
                Підтверджено {tournament.confirmedTeams} з {tournament.maxTeams}{" "}
                команд
              </span>
              <button
                type="button"
                disabled={!canGenerateBracket}
                className="rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2 text-xs font-medium text-slate-300 disabled:opacity-50"
              >
                Згенерувати сітку
              </button>
            </div>
          )}
        </div>

        {matches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-8 text-center text-sm text-slate-300">
            Сітку цього турніру ще не згенеровано — дочекайтеся підтвердження{" "}
            {tournament.maxTeams} команд.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Раунд 1 · Півфінали
              </h3>
              {semifinals.map((match) => (
                <Link
                  key={match.id}
                  href={`/matches/${match.id}`}
                  className="block rounded-2xl border border-slate-800 bg-slate-900/90 p-4 hover:border-emerald-500/50 transition-colors"
                >
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-400">
                      {match.round} · {match.scheduledAt}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-medium ${matchBadge(
                        match.status
                      )}`}
                    >
                      {match.status}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2">
                      <span className="font-medium text-white">
                        [{match.teamATag}] {match.teamA}
                      </span>
                      <span className="font-mono text-base font-bold text-emerald-400">
                        {match.scoreA}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2">
                      <span className="font-medium text-slate-200">
                        [{match.teamBTag}] {match.teamB}
                      </span>
                      <span className="font-mono text-base font-bold text-slate-300">
                        {match.scoreB}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Раунд 2 · Фінал
              </h3>
              {finalMatch && (
                <Link
                  href={`/matches/${finalMatch.id}`}
                  className="block rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-5 hover:border-emerald-400 transition-colors"
                >
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-medium text-emerald-300">
                      {finalMatch.round} · {finalMatch.scheduledAt}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-medium ${matchBadge(
                        finalMatch.status
                      )}`}
                    >
                      {finalMatch.status}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2.5">
                      <span className="font-medium text-white">
                        [{finalMatch.teamATag}] {finalMatch.teamA}
                      </span>
                      <span className="font-mono text-base font-bold text-slate-300">
                        {finalMatch.scoreA}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2.5">
                      <span className="italic text-slate-400">
                        {finalMatch.teamB}
                      </span>
                      <span className="font-mono text-base font-bold text-slate-500">
                        {finalMatch.scoreB}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-400">
                    Переможець Півфіналу 2 автоматично з&apos;явиться тут після
                    затвердження результату організатором.
                  </p>
                </Link>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-indigo-300">
              Ф8 · Вимога В5 · Мовна модель
            </p>
            <h2 className="text-xl font-semibold text-white">
              ШІ-підсумок турніру
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Зберігається у записі турніру (ai_recap)
          </span>
        </div>

        {tournament.aiRecap ? (
          <div className="rounded-xl border border-emerald-500/30 bg-slate-950 p-4 text-sm text-slate-200 whitespace-pre-line">
            {tournament.aiRecap}
          </div>
        ) : (
          <p className="text-xs text-slate-400">
            Підсумок ще не згенеровано. Введіть коротку нотатку про перебіг
            турніру, щоб модель сформувала структурований огляд.
          </p>
        )}

        {modelConfigured() ? (
          <ActionForm action={generateRecapAction} className="space-y-3">
            <input type="hidden" name="tournament_id" value={tournament.id} />
            <label
              htmlFor="recap-note"
              className="block text-xs font-medium text-slate-300"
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
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-400 transition-colors"
            >
              Згенерувати ШІ-підсумок
            </button>
          </ActionForm>
        ) : (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            Генерація ШІ-підсумку тимчасово недоступна (ключ моделі не
            налаштовано). Решта функцій сторінки турніру працює у звичайному
            режимі.
          </p>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-white">
            Заявки команд на участь (Ф3)
          </h2>
          <span className="text-xs text-slate-400">
            Усього заявок: {applications.length}
          </span>
        </div>

        {applications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-8 text-center text-sm text-slate-300">
            Заявок на цей турнір поки немає.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">Команда</th>
                  <th className="px-4 py-3">Капітан</th>
                  <th className="px-4 py-3">Гравців</th>
                  <th className="px-4 py-3">Статус</th>
                  <th className="px-4 py-3 text-right">Дія організатора</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td className="px-4 py-3 font-medium text-white">
                      [{app.teamTag}] {app.teamName}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {app.captainNickname}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-300">
                      {app.playersCount} / 5
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-300">
                        {app.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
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
                            className="rounded-lg border border-emerald-500/40 px-2.5 py-1 text-xs text-emerald-300 hover:bg-emerald-500/15 transition-colors"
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
                            className="rounded-lg border border-rose-500/40 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/15 transition-colors"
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
