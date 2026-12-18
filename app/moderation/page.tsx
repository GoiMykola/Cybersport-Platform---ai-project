import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { reportStatusBadge } from "@/components/ui/badges";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldAlertIcon,
} from "@/components/ui/icons";
import { listReports } from "@/lib/data/reports";
import { resolveReportAction } from "./actions";

export default async function ModerationPage() {
  const reports = await listReports();

  let newCount = 0;
  let resolvedCount = 0;
  let rejectedCount = 0;
  for (const r of reports) {
    if (r.status === "Нова") newCount += 1;
    else if (r.status === "Розглянуто") resolvedCount += 1;
    else rejectedCount += 1;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
            Ф7 · Вимога В6 · Арбітраж арени
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">
            Панель модерації
          </h1>
        </div>
        <Link
          href="/"
          className="btn-secondary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>На головну</span>
        </Link>
      </div>

      {/* Arbiter Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="arena-card rounded-2xl p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Усього скарг
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
            {reports.length}
          </p>
        </div>
        <div className="arena-card rounded-2xl border-rose-500/25 p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-rose-300">
            Нові
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-rose-300">
            {newCount}
          </p>
        </div>
        <div className="arena-card rounded-2xl border-sky-500/25 p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
            Розглянуто
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-sky-300">
            {resolvedCount}
          </p>
        </div>
        <div className="arena-card rounded-2xl p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Відхилено
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-zinc-300">
            {rejectedCount}
          </p>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="arena-card rounded-3xl border-dashed border-white/15 p-10 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
            <CheckCircleIcon className="h-7 w-7" />
          </div>
          <p className="font-display text-lg font-bold text-white">
            Активних скарг немає — усі турніри проходять без порушень
          </p>
          <p className="text-sm text-zinc-400">
            Коли учасник подасть скаргу на матч, вона миттєво з&apos;явиться в
            цій черзі на розгляд організатора.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="btn-crimson inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span>На головну</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => {
            const style = reportStatusBadge(report.status);
            return (
              <article
                key={report.id}
                className="arena-card relative overflow-hidden rounded-3xl p-6 pl-7 space-y-4"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1.5 ${style.accentBar}`}
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
                      >
                        <ShieldAlertIcon className="h-3.5 w-3.5" />
                        {report.status}
                      </span>
                      <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-200">
                        {report.reason}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        {report.createdAt}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-white">
                      {report.matchTitle}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Автор звернення:{" "}
                      <strong className="font-medium text-zinc-200">
                        {report.author}
                      </strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/matches/${report.matchId}`}
                      className="btn-secondary inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
                    >
                      <span>Відкрити матч</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/tournaments/${report.tournamentId}`}
                      className="btn-secondary inline-flex min-h-[38px] items-center rounded-xl px-3.5 py-1.5 text-xs font-semibold"
                    >
                      Сітка турніру
                    </Link>
                  </div>
                </div>

                <p className="rounded-2xl border border-white/8 bg-[#0d0e15] p-4 text-sm leading-relaxed text-zinc-200">
                  {report.description}
                </p>

                {report.organizerNote ? (
                  <div className="rounded-xl border border-sky-500/25 bg-sky-500/10 px-4 py-3 text-xs text-sky-200">
                    <strong className="text-white">
                      Рішення організатора:
                    </strong>{" "}
                    {report.organizerNote}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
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
                        className="btn-gold min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold"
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
                        className="btn-secondary min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold"
                      >
                        Відхилити скаргу
                      </button>
                    </ActionForm>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
