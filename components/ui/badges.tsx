import type { TournamentStatus } from "@/lib/data/tournaments";
import type { MatchStatus } from "@/lib/data/matches";
import type { ReportStatus } from "@/lib/data/reports";

export function gameAccent(game: string): {
  badge: string;
  bar: string;
  strip: string;
} {
  switch (game) {
    case "CS2":
      return {
        badge: "bg-amber-500/15 text-amber-300 border-amber-500/35",
        bar: "bg-gradient-to-r from-amber-500 to-orange-400",
        strip: "from-amber-500 via-orange-500 to-transparent",
      };
    case "Valorant":
      return {
        badge: "bg-rose-500/15 text-rose-300 border-rose-500/35",
        bar: "bg-gradient-to-r from-rose-500 to-pink-500",
        strip: "from-rose-500 via-red-500 to-transparent",
      };
    case "Dota 2":
      return {
        badge: "bg-sky-500/15 text-sky-300 border-sky-500/35",
        bar: "bg-gradient-to-r from-sky-500 to-indigo-400",
        strip: "from-sky-500 via-indigo-500 to-transparent",
      };
    default:
      return {
        badge: "bg-violet-500/15 text-violet-300 border-violet-500/35",
        bar: "bg-gradient-to-r from-violet-500 to-fuchsia-400",
        strip: "from-violet-500 via-fuchsia-500 to-transparent",
      };
  }
}

export function tournamentStatusBadge(status: TournamentStatus): {
  classes: string;
  dot: string;
} {
  switch (status) {
    case "Триває":
      return {
        classes: "bg-rose-500/15 text-rose-300 border-rose-500/40",
        dot: "bg-rose-400 animate-live-dot",
      };
    case "Реєстрація":
      return {
        classes: "bg-sky-500/15 text-sky-300 border-sky-500/35",
        dot: "bg-sky-400",
      };
    case "Завершено":
      return {
        classes: "bg-amber-500/15 text-amber-300 border-amber-500/35",
        dot: "bg-amber-400",
      };
  }
}

export function matchStatusBadge(status: MatchStatus): string {
  switch (status) {
    case "Триває":
      return "bg-rose-500/15 text-rose-300 border-rose-500/40";
    case "Завершено":
      return "bg-amber-500/15 text-amber-300 border-amber-500/35";
    case "Очікує підтвердження":
      return "bg-sky-500/15 text-sky-300 border-sky-500/35";
    case "Оскаржено":
      return "bg-orange-500/20 text-orange-300 border-orange-500/45";
    case "Очікує":
      return "bg-zinc-800/80 text-zinc-300 border-zinc-700";
  }
}

export function applicationStatusBadge(status: string): string {
  switch (status) {
    case "Підтверджено":
      return "bg-sky-500/15 text-sky-300 border-sky-500/35";
    case "Відхилено":
      return "bg-rose-500/15 text-rose-300 border-rose-500/35";
    default:
      return "bg-amber-500/15 text-amber-300 border-amber-500/35";
  }
}

export function reportStatusBadge(status: ReportStatus): {
  badge: string;
  accentBar: string;
} {
  switch (status) {
    case "Нова":
      return {
        badge: "bg-rose-500/15 text-rose-300 border-rose-500/40",
        accentBar: "bg-rose-500",
      };
    case "Розглянуто":
      return {
        badge: "bg-sky-500/15 text-sky-300 border-sky-500/35",
        accentBar: "bg-sky-400",
      };
    case "Відхилено":
      return {
        badge: "bg-zinc-800 text-zinc-300 border-zinc-700",
        accentBar: "bg-zinc-600",
      };
  }
}
