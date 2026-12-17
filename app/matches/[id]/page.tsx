import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { LiveRefresh } from "@/components/live-refresh";
import { getMatch } from "@/lib/data/matches";
import {
  approveScoreAction,
  submitReportAction,
  submitScoreAction,
} from "./actions";

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = await getMatch(id);

  if (!match) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-10 text-center space-y-4">
        <h1 className="text-xl font-bold text-white">
          Матч не знайдено або сітку турніру ще не сформовано
        </h1>
        <p className="text-sm text-slate-400">
          Поверніться на головну сторінку та оберіть активний турнір.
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

  return (
    <div className="space-y-6">
      <LiveRefresh table="matches" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-mono text-emerald-400">
            {match.tournamentName} · {match.round}
          </p>
          <h1 className="text-2xl font-bold text-white">
            [{match.teamATag}] {match.teamA} vs [{match.teamBTag}] {match.teamB}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/tournaments/${match.tournamentId}`}
            className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
          >
            ← До сітки турніру
          </Link>
          <Link
            href="/moderation"
            className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-medium text-amber-200 hover:bg-amber-500/20 transition-colors"
          >
            Панель модерації
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 transition-colors"
          >
            На головну
          </Link>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Синхронізація рахунку в реальному часі (Ф6)
          </span>
          <span className="text-slate-400">
            Час матчу: {match.scheduledAt} · Статус:{" "}
            <strong className="text-white">{match.status}</strong>
          </span>
        </div>

        <div className="grid items-center gap-4 sm:grid-cols-3 text-center">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="text-xs font-mono text-indigo-300">{match.teamATag}</p>
            <p className="mt-1 text-lg font-bold text-white">{match.teamA}</p>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-slate-950 p-4">
            <p className="text-xs text-slate-400">Поточний рахунок</p>
            <p className="mt-1 font-mono text-4xl font-extrabold text-emerald-400">
              {match.scoreA} : {match.scoreB}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {match.submittedBy
                ? `Надіслав: ${match.submittedBy}`
                : "Рахунок ще не подано"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="text-xs font-mono text-indigo-300">{match.teamBTag}</p>
            <p className="mt-1 text-lg font-bold text-white">{match.teamB}</p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">
            Фіксація та затвердження рахунку (Ф5)
          </h2>
          <p className="text-xs text-slate-400">
            Капітан надсилає попередній рахунок (без нічиєї); після цього
            офіційний результат затверджує організатор.
          </p>

          <ActionForm action={submitScoreAction} className="space-y-4">
            <input type="hidden" name="matchId" value={match.id} />
            <input
              type="hidden"
              name="tournamentId"
              value={match.tournamentId}
            />
            <input type="hidden" name="submittedBy" value="VladoX (Капітан)" />

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="score-a"
                  className="block text-xs text-slate-300"
                >
                  Рахунок {match.teamATag}
                </label>
                <input
                  id="score-a"
                  name="scoreA"
                  type="number"
                  min={0}
                  defaultValue={match.scoreA}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="score-b"
                  className="block text-xs text-slate-300"
                >
                  Рахунок {match.teamBTag}
                </label>
                <input
                  id="score-b"
                  name="scoreB"
                  type="number"
                  min={0}
                  defaultValue={match.scoreB}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
            >
              Надіслати рахунок (Капітан)
            </button>
          </ActionForm>

          <ActionForm
            action={approveScoreAction}
            className="pt-2 border-t border-slate-800"
          >
            <input type="hidden" name="matchId" value={match.id} />
            <input
              type="hidden"
              name="tournamentId"
              value={match.tournamentId}
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              Затвердити результат (Організатор)
            </button>
          </ActionForm>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">
            Подати скаргу на матч (Ф7)
          </h2>
          <p className="text-xs text-slate-400">
            У разі спірного рахунку чи порушення правил гравець або капітан
            може оскаржити матч. Скарга потрапляє у{" "}
            <Link
              href="/moderation"
              className="text-amber-300 underline hover:text-amber-200"
            >
              Панель модерації
            </Link>
            .
          </p>

          <ActionForm action={submitReportAction} className="space-y-3">
            <input type="hidden" name="matchId" value={match.id} />
            <input
              type="hidden"
              name="tournamentId"
              value={match.tournamentId}
            />
            <input
              type="hidden"
              name="matchTitle"
              value={`${match.teamA} vs ${match.teamB} (${match.round})`}
            />
            <input type="hidden" name="author" value="VladoX (Капітан CW1P)" />

            <select
              name="reason"
              defaultValue="Спірний рахунок"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
            >
              <option>Спірний рахунок</option>
              <option>Неспортивна поведінка</option>
              <option>Порушення правил назви чи складу</option>
            </select>

            <textarea
              name="description"
              rows={3}
              required
              placeholder="Опишіть порушення або причину оскарження рахунку..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
            />

            <button
              type="submit"
              className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-400 transition-colors"
            >
              Надіслати скаргу
            </button>
          </ActionForm>
        </section>
      </div>
    </div>
  );
}
