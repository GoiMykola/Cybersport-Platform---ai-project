import Link from "next/link";
import { APPLICATIONS, MY_TEAM, TOURNAMENTS } from "../../data/mock";

export default function MyTeamPage() {
  const myApps = APPLICATIONS.filter((a) => a.teamTag === MY_TEAM.tag);
  const activeTournament = TOURNAMENTS.find(
    (t) => t.id === MY_TEAM.activeTournamentId
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
            Ф2, Ф3 · Керування командою
          </p>
          <h1 className="text-2xl font-bold text-white">Моя команда</h1>
        </div>
        <div className="flex gap-2">
          <Link
            href="/"
            className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            ← На головну
          </Link>
          {activeTournament && (
            <Link
              href={`/tournaments/${activeTournament.id}`}
              className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              Перейти до активного турніру →
            </Link>
          )}
        </div>
      </div>

      {activeTournament && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          Склад заблоковано під час активного турніру «{activeTournament.name}»
          (статус: {activeTournament.status}). Кнопки редагування складу та
          видалення команди неактивні до завершення турніру.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 text-xs font-mono text-indigo-300">
              {MY_TEAM.game}
            </span>
            <span className="font-mono text-xs text-slate-400">
              Тег: [{MY_TEAM.tag}]
            </span>
          </div>
          <h2 className="text-xl font-bold text-white">{MY_TEAM.name}</h2>
          <p className="text-xs text-slate-400">
            Гравців у складі: {MY_TEAM.members.length} / 5
          </p>

          <div className="space-y-2 pt-3 border-t border-slate-800">
            <label
              htmlFor="add-player"
              className="block text-xs font-medium text-slate-300"
            >
              Додати гравця за нікнеймом
            </label>
            <input
              id="add-player"
              type="text"
              placeholder="Нікнейм гравця"
              disabled
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-400 cursor-not-allowed"
            />
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled
                className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-medium text-slate-500 cursor-not-allowed"
              >
                Додати гравця
              </button>
              <button
                type="button"
                disabled
                className="rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300/50 cursor-not-allowed"
              >
                Видалити команду
              </button>
            </div>
          </div>
        </section>

        <section className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">
            Склад команди (Ф2)
          </h2>
          <div className="divide-y divide-slate-800">
            {MY_TEAM.members.map((member) => (
              <div
                key={member.nickname}
                className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
              >
                <div>
                  <span className="font-mono font-semibold text-emerald-300">
                    {member.nickname}
                  </span>{" "}
                  <span className="text-slate-300">· {member.fullName}</span>
                  <span className="ml-2 text-xs text-slate-500">
                    ({member.group})
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                    {member.role}
                  </span>
                  <button
                    type="button"
                    disabled
                    className="text-xs text-slate-600 cursor-not-allowed"
                  >
                    Видалити зі складу
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-white">
            Подані заявки на турніри (Ф3)
          </h2>
          <Link
            href="/tournaments/2"
            className="text-xs font-medium text-emerald-400 hover:underline"
          >
            Переглянути відкритий турнір Valorant Open →
          </Link>
        </div>

        <div className="space-y-3">
          {myApps.map((app) => (
            <div
              key={app.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm"
            >
              <div>
                <p className="font-semibold text-white">
                  Осінній кубок коледжу з CS2
                </p>
                <p className="text-xs text-slate-400">
                  Команда: [{app.teamTag}] {app.teamName} · Статус заявки:{" "}
                  <span className="text-emerald-300">{app.status}</span>
                </p>
              </div>
              <Link
                href={`/tournaments/${app.tournamentId}`}
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
              >
                Відкрити турнір →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
