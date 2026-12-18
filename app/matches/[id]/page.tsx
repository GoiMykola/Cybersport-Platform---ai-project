import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { LiveRefresh } from "@/components/live-refresh";
import { matchStatusBadge } from "@/components/ui/badges";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckCircleIcon,
  ShieldAlertIcon,
  SwordsIcon,
} from "@/components/ui/icons";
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
      <div className="arena-card mx-auto max-w-xl rounded-3xl border-dashed border-white/15 p-10 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-[#ff3b5c]">
          <SwordsIcon className="h-7 w-7" />
        </div>
        <h1 className="font-display text-xl font-bold text-white">
          Матч не знайдено або сітку турніру ще не сформовано
        </h1>
        <p className="text-sm text-zinc-400">
          Поверніться на головну сторінку та оберіть активний турнір.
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
    );
  }

  const aLeading = match.scoreA > match.scoreB;
  const bLeading = match.scoreB > match.scoreA;

  return (
    <div className="space-y-8">
      <LiveRefresh table="matches" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff3b5c]">
            {match.tournamentName} · {match.round}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            {match.teamA} <span className="text-zinc-500">vs</span>{" "}
            {match.teamB}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/tournaments/${match.tournamentId}`}
            className="btn-secondary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>До сітки</span>
          </Link>
          <Link
            href="/moderation"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
          >
            <ShieldAlertIcon className="h-3.5 w-3.5 text-amber-400" />
            <span>Модерація</span>
          </Link>
        </div>
      </div>

      {/* Live Broadcast Scoreboard */}
      <section className="arena-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-500 via-[#ff3b5c] to-amber-400"
        />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ff3b5c]/35 bg-[#ff3b5c]/10 px-3 py-1 font-semibold text-rose-200">
            <span className="h-2 w-2 rounded-full bg-[#ff3b5c] animate-live-dot" />
            <span>Realtime табло · Ф6</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-zinc-400">
              <CalendarIcon className="h-3.5 w-3.5 text-zinc-500" />
              {match.scheduledAt}
            </span>
            <span
              className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${matchStatusBadge(
                match.status
              )}`}
            >
              {match.status}
            </span>
          </div>
        </div>

        <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
          {/* Team A */}
          <div
            className={`flex flex-col items-center rounded-2xl border p-6 text-center ${
              aLeading
                ? "border-amber-500/40 bg-amber-500/10"
                : "border-white/8 bg-[#0d0e15]"
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 font-mono text-sm font-bold tracking-tight text-amber-300">
              {match.teamATag || "T1"}
            </span>
            <p className="mt-3 font-display text-lg font-bold text-white">
              {match.teamA}
            </p>
            <span className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Команда A
            </span>
          </div>

          {/* Center Score */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ff3b5c]/30 bg-[#0d0e15] px-8 py-5 text-center shadow-[0_0_40px_-18px_rgba(255,59,92,0.5)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Рахунок
            </p>
            <p className="mt-1 font-mono text-5xl font-extrabold tracking-tight tabular-nums text-white">
              <span className={aLeading ? "text-amber-300" : "text-white"}>
                {match.scoreA}
              </span>
              <span className="mx-3 text-[#ff3b5c]">:</span>
              <span className={bLeading ? "text-amber-300" : "text-white"}>
                {match.scoreB}
              </span>
            </p>
            <p className="mt-2 text-xs text-zinc-400">
              {match.submittedBy
                ? `Надіслав: ${match.submittedBy}`
                : "Рахунок ще не подано"}
            </p>
          </div>

          {/* Team B */}
          <div
            className={`flex flex-col items-center rounded-2xl border p-6 text-center ${
              bLeading
                ? "border-amber-500/40 bg-amber-500/10"
                : "border-white/8 bg-[#0d0e15]"
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 font-mono text-sm font-bold tracking-tight text-sky-300">
              {match.teamBTag || "T2"}
            </span>
            <p className="mt-3 font-display text-lg font-bold text-white">
              {match.teamB}
            </p>
            <span className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Команда B
            </span>
          </div>
        </div>
      </section>

      {/* Score & Report Panels */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="arena-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
              <CheckCircleIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Фіксація та затвердження рахунку (Ф5)
              </h2>
              <p className="text-xs text-zinc-400">
                Без нічиєї; після подання капітаном результат затверджує
                організатор.
              </p>
            </div>
          </div>

          <ActionForm action={submitScoreAction} className="space-y-4">
            <input type="hidden" name="matchId" value={match.id} />
            <input
              type="hidden"
              name="tournamentId"
              value={match.tournamentId}
            />
            <input type="hidden" name="submittedBy" value="VladoX (Капітан)" />

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="score-a"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Рахунок {match.teamATag || "A"}
                </label>
                <input
                  id="score-a"
                  name="scoreA"
                  type="number"
                  min={0}
                  defaultValue={match.scoreA}
                  className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2 font-mono text-base font-bold tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="score-b"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Рахунок {match.teamBTag || "B"}
                </label>
                <input
                  id="score-b"
                  name="scoreB"
                  type="number"
                  min={0}
                  defaultValue={match.scoreB}
                  className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2 font-mono text-base font-bold tabular-nums"
                />
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 py-2.5 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
            >
              Надіслати попередній рахунок (Капітан)
            </button>
          </ActionForm>

          <ActionForm
            action={approveScoreAction}
            className="border-t border-white/10 pt-4"
          >
            <input type="hidden" name="matchId" value={match.id} />
            <input
              type="hidden"
              name="tournamentId"
              value={match.tournamentId}
            />
            <button
              type="submit"
              className="btn-gold min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm font-bold"
            >
              Затвердити офіційний результат (Організатор)
            </button>
          </ActionForm>
        </section>

        <section className="arena-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-[#ff3b5c]">
              <ShieldAlertIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Подати скаргу на матч (Ф7)
              </h2>
              <p className="text-xs text-zinc-400">
                Звернення автоматично передається у{" "}
                <Link
                  href="/moderation"
                  className="text-amber-300 underline decoration-amber-400/50 underline-offset-2 hover:text-amber-200"
                >
                  Панель модерації
                </Link>
                .
              </p>
            </div>
          </div>

          <ActionForm action={submitReportAction} className="space-y-4">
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

            <div className="space-y-1.5">
              <label
                htmlFor="report-reason"
                className="block text-xs font-semibold text-zinc-300"
              >
                Причина звернення
              </label>
              <select
                id="report-reason"
                name="reason"
                defaultValue="Спірний рахунок"
                className="arena-input min-h-[44px] w-full rounded-xl px-3.5 py-2.5 text-sm"
              >
                <option>Спірний рахунок</option>
                <option>Неспортивна поведінка</option>
                <option>Порушення правил назви чи складу</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="report-desc"
                className="block text-xs font-semibold text-zinc-300"
              >
                Детальний опис
              </label>
              <textarea
                id="report-desc"
                name="description"
                rows={3}
                required
                placeholder="Опишіть порушення або причину оскарження рахунку..."
                className="arena-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="btn-crimson min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              Надіслати скаргу організатору
            </button>
          </ActionForm>
        </section>
      </div>
    </div>
  );
}
