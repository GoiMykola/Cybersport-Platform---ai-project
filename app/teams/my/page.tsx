import Link from "next/link";
import { ActionForm } from "@/components/action-form";
import { gameAccent } from "@/components/ui/badges";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CrownIcon,
  LockIcon,
  PlusIcon,
  TrashIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { getMyTeam } from "@/lib/data/teams";
import { getTournament } from "@/lib/data/tournaments";
import { addMemberAction, removeMemberAction } from "./actions";

const ROSTER_SLOTS = [0, 1, 2, 3, 4] as const;

export default async function MyTeamPage() {
  const team = await getMyTeam();

  if (!team) {
    return (
      <div className="arena-card mx-auto max-w-xl rounded-3xl border-dashed border-white/15 p-10 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
          <UsersIcon className="h-7 w-7" />
        </div>
        <h1 className="font-display text-xl font-bold text-white">
          Ви ще не створили команду
        </h1>
        <p className="text-sm text-zinc-400">
          Створіть власну студентську команду або попросіть капітана додати вас
          до ростера за нікнеймом.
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

  const activeTournament = team.activeTournamentId
    ? await getTournament(team.activeTournamentId)
    : null;
  const isLocked = activeTournament?.status === "Триває";
  const accent = gameAccent(team.game);
  const rosterFull = team.members.length >= 5;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
            Ф2 · Ф3 · Штаб команди
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">
            Моя команда
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="btn-secondary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>На головну</span>
          </Link>
          {activeTournament ? (
            <Link
              href={`/tournaments/${activeTournament.id}`}
              className="btn-crimson inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <span>Активний турнір</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </div>
      </div>

      {isLocked && activeTournament ? (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-5 py-4 text-sm text-amber-200">
          <LockIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p>
            <strong>Склад заблоковано</strong> під час активного турніру «
            {activeTournament.name}» (статус: {activeTournament.status}).
          </p>
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Team Identity + Add Player */}
        <section className="arena-card relative overflow-hidden rounded-3xl p-6 space-y-5">
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent.strip}`}
          />

          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#ff3b5c]/25 to-amber-500/20 font-mono text-lg font-extrabold tracking-tight text-white">
              {team.tag}
            </div>
            <div className="min-w-0">
              <span
                className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${accent.badge}`}
              >
                {team.game}
              </span>
              <h2 className="mt-1 truncate font-display text-xl font-bold text-white">
                {team.name}
              </h2>
            </div>
          </div>

          {/* 5-segment roster meter */}
          <div className="space-y-2 rounded-2xl border border-white/8 bg-[#0d0e15] p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Заповнення ростера</span>
              <span className="font-mono font-bold tabular-nums text-white">
                {team.members.length} / 5
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {ROSTER_SLOTS.map((slot) => (
                <span
                  key={slot}
                  className={`h-2 rounded-full ${
                    slot < team.members.length
                      ? "bg-gradient-to-r from-[#ff3b5c] to-amber-400"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>

          <ActionForm
            action={addMemberAction}
            className="space-y-3 border-t border-white/10 pt-4"
          >
            <label
              htmlFor="add-player"
              className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
            >
              Додати гравця у склад
            </label>
            <input
              id="add-player"
              name="nickname"
              type="text"
              required
              disabled={rosterFull || isLocked}
              placeholder="Ігровий нікнейм"
              className="arena-input min-h-[42px] w-full rounded-xl px-3.5 py-2 text-sm disabled:opacity-50"
            />
            <input
              name="fullName"
              type="text"
              disabled={rosterFull || isLocked}
              placeholder="Ім'я та прізвище"
              className="arena-input min-h-[42px] w-full rounded-xl px-3.5 py-2 text-sm disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={rosterFull || isLocked}
              className="btn-crimson inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <PlusIcon className="h-4 w-4" />
              <span>
                {rosterFull ? "Максимум 5 гравців у складі" : "Додати гравця"}
              </span>
            </button>
          </ActionForm>
        </section>

        {/* Roster List */}
        <section className="arena-card lg:col-span-2 rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              Основний склад команди (Ф2)
            </h2>
            <span className="font-mono text-xs text-zinc-400">
              [{team.tag}]
            </span>
          </div>

          <div className="space-y-2.5">
            {team.members.map((member) => {
              const isCaptain = member.role === "Капітан";
              const initial = member.nickname.slice(0, 2).toUpperCase();

              return (
                <div
                  key={member.nickname}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 ${
                    isCaptain
                      ? "border-amber-500/35 bg-amber-500/10"
                      : "border-white/8 bg-[#0d0e15]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                        isCaptain
                          ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40"
                          : "bg-white/8 text-zinc-200"
                      }`}
                    >
                      {initial}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 font-mono text-sm font-bold text-white">
                        <span className="truncate">{member.nickname}</span>
                        {isCaptain ? (
                          <CrownIcon className="h-4 w-4 shrink-0 text-amber-400" />
                        ) : null}
                      </p>
                      <p className="truncate text-xs text-zinc-400">
                        {member.fullName} · {member.group}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        isCaptain
                          ? "border-amber-500/40 bg-amber-500/15 text-amber-200"
                          : "border-white/10 bg-white/5 text-zinc-300"
                      }`}
                    >
                      {member.role}
                    </span>
                    {!isCaptain && !isLocked ? (
                      <ActionForm action={removeMemberAction}>
                        <input
                          type="hidden"
                          name="nickname"
                          value={member.nickname}
                        />
                        <button
                          type="submit"
                          aria-label={`Видалити ${member.nickname} зі складу`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
                        >
                          <TrashIcon className="h-3.5 w-3.5" />
                          <span>Видалити</span>
                        </button>
                      </ActionForm>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {activeTournament ? (
        <section className="arena-card rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">
            Активна участь у турнірі (Ф3)
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-[#0d0e15] p-5">
            <div>
              <p className="font-display text-base font-bold text-white">
                {activeTournament.name}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Команда:{" "}
                <span className="font-mono text-zinc-200">[{team.tag}]</span>{" "}
                {team.name} · Статус заявки:{" "}
                <span className="font-semibold text-sky-300">Підтверджено</span>
              </p>
            </div>
            <Link
              href={`/tournaments/${activeTournament.id}`}
              className="btn-secondary inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <span>Відкрити турнір</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
