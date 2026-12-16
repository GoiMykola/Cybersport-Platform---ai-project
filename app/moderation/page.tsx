import Link from "next/link";
import { REPORTS, type ReportStatus } from "../data/mock";

function reportBadge(status: ReportStatus): string {
  switch (status) {
    case "Нова":
      return "bg-rose-500/15 text-rose-300 border-rose-500/30";
    case "Розглянуто":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    case "Відхилено":
      return "bg-slate-700/40 text-slate-300 border-slate-600/40";
  }
}

export default function ModerationPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-amber-300">
            Ф7 · Вимога В6 (Модерація та скарги)
          </p>
          <h1 className="text-2xl font-bold text-white">Панель модерації</h1>
        </div>
        <Link
          href="/"
          className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          ← На головну
        </Link>
      </div>

      <div className="space-y-4">
        {REPORTS.map((report) => (
          <article
            key={report.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${reportBadge(
                      report.status
                    )}`}
                  >
                    {report.status}
                  </span>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-amber-200">
                    {report.reason}
                  </span>
                  <span className="text-xs text-slate-500">
                    {report.createdAt}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-white">
                  {report.matchTitle}
                </h2>
                <p className="text-xs text-slate-400">Автор: {report.author}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/matches/${report.matchId}`}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
                >
                  Відкрити матч →
                </Link>
                <Link
                  href={`/tournaments/${report.tournamentId}`}
                  className="rounded-xl border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 transition-colors"
                >
                  Сітка турніру
                </Link>
              </div>
            </div>

            <p className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200">
              {report.description}
            </p>

            {report.organizerNote ? (
              <p className="text-xs text-slate-400">
                <strong className="text-slate-200">Примітка організатора:</strong>{" "}
                {report.organizerNote}
              </p>
            ) : (
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled
                  className="rounded-xl bg-emerald-500/30 px-3.5 py-2 text-xs font-semibold text-emerald-200 cursor-not-allowed"
                >
                  Позначити як розглянуто (каркас)
                </button>
                <button
                  type="button"
                  disabled
                  className="rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2 text-xs font-medium text-slate-400 cursor-not-allowed"
                >
                  Відхилити скаргу (каркас)
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
