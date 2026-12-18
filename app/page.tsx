import Link from "next/link";
import { LiveRefresh } from "@/components/live-refresh";
import { gameAccent, tournamentStatusBadge } from "@/components/ui/badges";
import {
  ArrowRightIcon,
  CalendarIcon,
  PlusIcon,
  ShieldAlertIcon,
  SwordsIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { listTournaments } from "@/lib/data/tournaments";
import { listReports } from "@/lib/data/reports";

export default async function HomePage() {
  const [tournaments, reports] = await Promise.all([
    listTournaments(),
    listReports(),
  ]);

  let liveCount = 0;
  let openRegCount = 0;
  for (const t of tournaments) {
    if (t.status === "Триває") liveCount += 1;
    else if (t.status === "Реєстрація") openRegCount += 1;
  }

  let openReportsCount = 0;
  for (const r of reports) {
    if (r.status === "Нова") openReportsCount += 1;
  }

  return (
    <div className="space-y-10">
      <LiveRefresh table="tournaments" />

      {/* Broadcast Hero */}
      <section className="arena-card relative overflow-hidden rounded-3xl p-6 sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ff3b5c]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-amber-500/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff3b5c]/35 bg-[#ff3b5c]/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-rose-200">
              <span className="h-2 w-2 rounded-full bg-[#ff3b5c] animate-live-dot" />
              <span>LIVE · Supabase Realtime · Оновлення сітки в реальному часі</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              Кіберспортивні турніри{" "}
              <span className="bg-gradient-to-r from-[#ff3b5c] via-rose-400 to-amber-300 bg-clip-text text-transparent">
                коледжу
              </span>
            </h1>

            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              Запускайте змагання з CS2, Valorant і Dota 2, збирайте студентські
              ростери, стежте за сіткою Single Elimination наживо та генеруйте
              аналітичні ШІ-підсумки після кожного раунду.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/tournaments/new"
              className="btn-crimson inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Створити турнір</span>
            </Link>
            <Link
              href="/teams/my"
              className="btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <UsersIcon className="h-4 w-4 text-sky-400" />
              <span>Моя команда</span>
            </Link>
            <Link
              href="/moderation"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
            >
              <ShieldAlertIcon className="h-4 w-4 text-amber-400" />
              <span>Модерація</span>
              <span className="ml-0.5 rounded-md bg-amber-500/20 px-1.5 py-0.5 font-mono text-xs tabular-nums text-amber-200">
                {openReportsCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Live Telemetry Strip */}
        <div className="relative mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-[#0d0e15]/80 px-4 py-3.5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Активні зараз
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                {liveCount}
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-[#ff3b5c]">
              <SwordsIcon className="h-5 w-5" />
            </span>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-[#0d0e15]/80 px-4 py-3.5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Відкрита реєстрація
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                {openRegCount}
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
              <TrophyIcon className="h-5 w-5" />
            </span>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-[#0d0e15]/80 px-4 py-3.5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Відкриті скарги
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                {openReportsCount}
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <ShieldAlertIcon className="h-5 w-5" />
            </span>
          </div>
        </div>
      </section>

      {/* Tournaments Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff3b5c]">
              Арена змагань
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Актуальні та завершені турніри
            </h2>
          </div>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-300 tabular-nums">
            Усього турнірів: {tournaments.length}
          </span>
        </div>

        {tournaments.length === 0 ? (
          <div className="arena-card rounded-3xl border-dashed border-white/15 p-10 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff3b5c]/15 text-[#ff3b5c]">
              <TrophyIcon className="h-7 w-7" />
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-lg font-bold text-white">
                Турнірів поки що немає
              </p>
              <p className="mx-auto max-w-md text-sm text-zinc-400">
                Організатор може запустити перший турнір коледжу з CS2, Valorant
                або Dota 2 на 4 чи 8 команд.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/tournaments/new"
                className="btn-crimson inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <PlusIcon className="h-4 w-4" />
                <span>Створити турнір</span>
              </Link>
              <Link
                href="/teams/my"
                className="btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <UsersIcon className="h-4 w-4 text-sky-400" />
                <span>Моя команда</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tournaments.map((tournament) => {
              const accent = gameAccent(tournament.game);
              const statusStyle = tournamentStatusBadge(tournament.status);
              const fillPercent = Math.min(
                100,
                Math.round(
                  (tournament.confirmedTeams / Math.max(1, tournament.maxTeams)) *
                    100
                )
              );

              return (
                <article
                  key={tournament.id}
                  className="arena-card-interactive relative flex flex-col justify-between overflow-hidden rounded-2xl p-5"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent.strip}`}
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold whitespace-nowrap ${accent.badge}`}
                      >
                        {tournament.game}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${statusStyle.classes}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                        />
                        {tournament.status}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {tournament.name}
                    </h3>

                    {/* Roster capacity bar */}
                    <div className="space-y-1.5 rounded-xl border border-white/8 bg-[#0d0e15] p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-400">Команди у сітці</span>
                        <span className="font-mono font-semibold tabular-nums text-white">
                          {tournament.confirmedTeams} / {tournament.maxTeams}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${accent.bar}`}
                          style={{ width: `${fillPercent}%` }}
                        />
                      </div>
                    </div>

                    <dl className="space-y-2 text-xs text-zinc-400">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="inline-flex items-center gap-1.5">
                          <SwordsIcon className="h-3.5 w-3.5 text-zinc-500" />
                          <span>Формат</span>
                        </dt>
                        <dd className="font-medium text-zinc-200">
                          {tournament.format}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="inline-flex items-center gap-1.5">
                          <CalendarIcon className="h-3.5 w-3.5 text-zinc-500" />
                          <span>Старт</span>
                        </dt>
                        <dd className="font-mono text-zinc-200">
                          {tournament.startDate}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="inline-flex items-center gap-1.5">
                          <UsersIcon className="h-3.5 w-3.5 text-zinc-500" />
                          <span>Організатор</span>
                        </dt>
                        <dd className="truncate font-medium text-zinc-200">
                          {tournament.organizer}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/8">
                    <Link
                      href={`/tournaments/${tournament.id}`}
                      className="group inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all hover:border-[#ff3b5c]/60 hover:bg-[#ff3b5c] hover:text-white"
                    >
                      <span>Відкрити сітку та заявки</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
