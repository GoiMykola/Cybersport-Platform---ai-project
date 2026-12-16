import Link from "next/link";
import {
  APPLICATIONS,
  MATCHES,
  getTournamentById,
  type MatchStatus,
} from "../../data/mock";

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
  const tournament = getTournamentById(id);
  const applications = APPLICATIONS.filter(
    (app) => app.tournamentId === tournament.id
  );
  const displayApplications =
    applications.length > 0 ? applications : APPLICATIONS.slice(0, 4);
  const semifinals = MATCHES.filter((m) => m.round.startsWith("Півфінал"));
  const finalMatch = MATCHES.find((m) => m.round === "Фінал");

  return (
    <div className="space-y-8">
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
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Турнірна сітка Single Elimination (Ф4, Ф6)
            </h2>
            <p className="text-xs text-slate-400">
              Натисніть на будь-який матч, щоб переглянути деталі, подати рахунок або скаргу.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled
              className="rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2 text-xs font-medium text-slate-400 cursor-not-allowed"
            >
              Згенерувати сітку ({tournament.confirmedTeams}/{tournament.maxTeams})
            </button>
            <button
              type="button"
              disabled
              className="rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2 text-xs font-medium text-slate-400 cursor-not-allowed"
            >
              Завершити турнір (Ф1)
            </button>
          </div>
        </div>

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
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-white">
            Заявки команд на участь (Ф3)
          </h2>
          <button
            type="button"
            disabled
            className="rounded-xl bg-emerald-500/30 px-3.5 py-2 text-xs font-semibold text-emerald-200 cursor-not-allowed"
          >
            Подати заявку (доступно капітану під час реєстрації)
          </button>
        </div>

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
              {displayApplications.map((app) => (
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
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      type="button"
                      disabled
                      className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-400 cursor-not-allowed"
                    >
                      Підтвердити
                    </button>
                    <button
                      type="button"
                      disabled
                      className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-400 cursor-not-allowed"
                    >
                      Відхилити
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
