import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { getMyTeam } from "@/lib/data/teams";
import { getTournament } from "@/lib/data/tournaments";
import { addMemberAction, removeMemberAction } from "./actions";

export default async function MyTeamPage() {
  const team = await getMyTeam();

  if (!team) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-10 text-center space-y-4">
        <h1 className="text-xl font-bold text-white">
          Ви ще не створили команду
        </h1>
        <p className="text-sm text-slate-400">
          Ви ще не створили команду. Створіть команду або попросіть капітана
          додати вас за нікнеймом.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            ← На головну
          </Link>
        </div>
      </div>
    );
  }

  const activeTournament = team.activeTournamentId
    ? await getTournament(team.activeTournamentId)
    : null;
  const isLocked = activeTournament?.status === "Триває";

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

      {isLocked && activeTournament && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          Склад заблоковано під час активного турніру «{activeTournament.name}»
          (статус: {activeTournament.status}).
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 text-xs font-mono text-indigo-300">
              {team.game}
            </span>
            <span className="font-mono text-xs text-slate-400">
              Тег: [{team.tag}]
            </span>
          </div>
          <h2 className="text-xl font-bold text-white">{team.name}</h2>
          <p className="text-xs text-slate-400">
            Гравців у складі: {team.members.length} / 5
          </p>

          <ActionForm
            action={addMemberAction}
            className="space-y-2.5 pt-3 border-t border-slate-800"
          >
            <label
              htmlFor="add-player"
              className="block text-xs font-medium text-slate-300"
            >
              Додати гравця за нікнеймом
            </label>
            <input
              id="add-player"
              name="nickname"
              type="text"
              required
              disabled={team.members.length >= 5}
              placeholder="Нікнейм гравця"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 disabled:opacity-50"
            />
            <input
              name="fullName"
              type="text"
              disabled={team.members.length >= 5}
              placeholder="Ім'я та прізвище"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={team.members.length >= 5}
              className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 transition-colors"
            >
              {team.members.length >= 5
                ? "Максимум 5 гравців у складі"
                : "Додати гравця"}
            </button>
          </ActionForm>
        </section>

        <section className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">
            Склад команди (Ф2)
          </h2>
          <div className="divide-y divide-slate-800">
            {team.members.map((member) => (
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
                  {member.role !== "Капітан" && (
                    <ActionForm action={removeMemberAction}>
                      <input
                        type="hidden"
                        name="nickname"
                        value={member.nickname}
                      />
                      <button
                        type="submit"
                        className="text-xs text-rose-400 hover:text-rose-300 transition-colors"
                      >
                        Видалити зі складу
                      </button>
                    </ActionForm>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {activeTournament && (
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

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm">
            <div>
              <p className="font-semibold text-white">
                {activeTournament.name}
              </p>
              <p className="text-xs text-slate-400">
                Команда: [{team.tag}] {team.name} · Статус заявки:{" "}
                <span className="text-emerald-300">Підтверджено</span>
              </p>
            </div>
            <Link
              href={`/tournaments/${activeTournament.id}`}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
            >
              Відкрити турнір →
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
