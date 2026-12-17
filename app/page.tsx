import Link from "next/link";
import { LiveRefresh } from "@/components/live-refresh";
import { listTournaments, type TournamentStatus } from "@/lib/data/tournaments";
import { listReports } from "@/lib/data/reports";

function statusBadge(status: TournamentStatus): string {
  switch (status) {
    case "Триває":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    case "Реєстрація":
      return "bg-sky-500/15 text-sky-300 border-sky-500/30";
    case "Завершено":
      return "bg-slate-700/40 text-slate-300 border-slate-600/40";
  }
}

export default async function HomePage() {
  const [tournaments, reports] = await Promise.all([
    listTournaments(),
    listReports(),
  ]);
  const openReportsCount = reports.filter((r) => r.status === "Нова").length;

  return (
    <div className="space-y-8">
      <LiveRefresh table="tournaments" />
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Supabase Realtime · Оновлення сітки в реальному часі (Ф6)
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Кіберспортивні турніри коледжу
            </h1>
            <p className="text-sm leading-6 text-slate-300 sm:text-base">
              Обирайте відкритий турнір, реєструйте студентську команду та стежте
              за ходом матчів і турнірною сіткою з будь-якого пристрою.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/tournaments/new"
              className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              + Створити турнір
            </Link>
            <Link
              href="/teams/my"
              className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-100 hover:bg-slate-800 transition-colors"
            >
              Моя команда
            </Link>
            <Link
              href="/moderation"
              className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-200 hover:bg-amber-500/20 transition-colors"
            >
              Панель модерації ({openReportsCount} нові)
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-white">
            Актуальні та завершені турніри (Ф1, Ф6)
          </h2>
          <span className="text-xs text-slate-400">
            Усього турнірів: {tournaments.length}
          </span>
        </div>

        {tournaments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-10 text-center space-y-4">
            <p className="text-base font-medium text-slate-200">
              Турнірів поки що немає. Створіть перший турнір коледжу
            </p>
            <p className="text-xs text-slate-400">
              Організатор може запустити турнір з CS2, Valorant або Dota 2 для 4 чи 8 команд.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link
                href="/tournaments/new"
                className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
              >
                + Створити турнір
              </Link>
              <Link
                href="/teams/my"
                className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors"
              >
                Моя команда
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {tournaments.map((tournament) => (
              <article
                key={tournament.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5 hover:border-slate-700 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-mono font-semibold text-indigo-300">
                      {tournament.game}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusBadge(
                        tournament.status
                      )}`}
                    >
                      {tournament.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {tournament.name}
                  </h3>

                  <dl className="space-y-1.5 text-xs text-slate-400">
                    <div className="flex justify-between">
                      <dt>Формат:</dt>
                      <dd className="text-slate-200">{tournament.format}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Підтверджено команд:</dt>
                      <dd className="font-mono text-slate-200">
                        {tournament.confirmedTeams} / {tournament.maxTeams}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Дата початку:</dt>
                      <dd className="text-slate-200">{tournament.startDate}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Організатор:</dt>
                      <dd className="text-slate-200">{tournament.organizer}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800">
                  <Link
                    href={`/tournaments/${tournament.id}`}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-slate-800 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-500 hover:text-slate-950 transition-colors"
                  >
                    Відкрити сітку та заявки →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
