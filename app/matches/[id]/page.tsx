import Link from "next/link";
import { getMatchById } from "../../data/mock";

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = getMatchById(id);

  return (
    <div className="space-y-6">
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
            повторне введення блокується, а офіційний результат затверджує
            організатор.
          </p>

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
                type="number"
                defaultValue={match.scoreA}
                readOnly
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
                type="number"
                defaultValue={match.scoreB}
                readOnly
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              disabled
              className="rounded-xl bg-sky-500/30 px-4 py-2 text-xs font-semibold text-sky-200 cursor-not-allowed"
            >
              Надіслати рахунок (Капітан)
            </button>
            <button
              type="button"
              disabled
              className="rounded-xl bg-emerald-500/30 px-4 py-2 text-xs font-semibold text-emerald-200 cursor-not-allowed"
            >
              Затвердити результат (Організатор)
            </button>
          </div>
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

          <div className="space-y-3">
            <select
              defaultValue="Спірний рахунок"
              disabled
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
            >
              <option>Спірний рахунок</option>
              <option>Неспортивна поведінка</option>
              <option>Порушення правил назви чи складу</option>
            </select>

            <textarea
              rows={3}
              readOnly
              defaultValue="Приклад опису скарги для демонстрації каркасу інтерфейсу."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-300"
            />
          </div>

          <button
            type="button"
            disabled
            className="rounded-xl bg-rose-500/30 px-4 py-2 text-xs font-semibold text-rose-200 cursor-not-allowed"
          >
            Надіслати скаргу (каркас)
          </button>
        </section>
      </div>
    </div>
  );
}
