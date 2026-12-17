import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { listReports, type ReportStatus } from "@/lib/data/reports";
import { resolveReportAction } from "./actions";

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

export default async function ModerationPage() {
  const reports = await listReports();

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

      {reports.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-10 text-center space-y-4">
          <p className="text-base font-medium text-slate-200">
            Активних скарг немає — усі турніри проходять без порушень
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
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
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
                  <p className="text-xs text-slate-400">
                    Автор: {report.author}
                  </p>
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
                  <strong className="text-slate-200">
                    Примітка організатора:
                  </strong>{" "}
                  {report.organizerNote}
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                  <ActionForm action={resolveReportAction}>
                    <input type="hidden" name="reportId" value={report.id} />
                    <input type="hidden" name="status" value="Розглянуто" />
                    <input
                      type="hidden"
                      name="organizerNote"
                      value="Скаргу перевірено, результат уточнено організатором."
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                    >
                      Позначити як розглянуто
                    </button>
                  </ActionForm>
                  <ActionForm action={resolveReportAction}>
                    <input type="hidden" name="reportId" value={report.id} />
                    <input type="hidden" name="status" value="Відхилено" />
                    <input
                      type="hidden"
                      name="organizerNote"
                      value="Порушень регламенту не виявлено."
                    />
                    <button
                      type="submit"
                      className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors"
                    >
                      Відхилити скаргу
                    </button>
                  </ActionForm>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
