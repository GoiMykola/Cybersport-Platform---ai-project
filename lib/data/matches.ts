import { withMockMode } from "./mock-mode";

export type MatchStatus =
  | "Очікує"
  | "Триває"
  | "Очікує підтвердження"
  | "Завершено"
  | "Оскаржено";

export type Match = {
  id: string;
  tournamentId: string;
  tournamentName: string;
  round: string;
  teamA: string;
  teamATag: string;
  teamB: string;
  teamBTag: string;
  scoreA: number;
  scoreB: number;
  status: MatchStatus;
  winner: string | null;
  scheduledAt: string;
  submittedBy: string | null;
};

const matchesStore: Match[] = [
  {
    id: "1",
    tournamentId: "1",
    tournamentName: "Осінній кубок коледжу з CS2",
    round: "Півфінал 1",
    teamA: "Cyber Wolves 1П",
    teamATag: "CW1P",
    teamB: "Falcons 2К",
    teamBTag: "FL2K",
    scoreA: 2,
    scoreB: 1,
    status: "Завершено",
    winner: "Cyber Wolves 1П",
    scheduledAt: "05.10.2026 · 15:00",
    submittedBy: "VladoX (CW1P)",
  },
  {
    id: "2",
    tournamentId: "1",
    tournamentName: "Осінній кубок коледжу з CS2",
    round: "Півфінал 2",
    teamA: "Phoenix 3П",
    teamATag: "PH3P",
    teamB: "Titans 1М",
    teamBTag: "TT1M",
    scoreA: 1,
    scoreB: 2,
    status: "Оскаржено",
    winner: null,
    scheduledAt: "05.10.2026 · 16:30",
    submittedBy: "SashaPro (TT1M)",
  },
  {
    id: "3",
    tournamentId: "1",
    tournamentName: "Осінній кубок коледжу з CS2",
    round: "Фінал",
    teamA: "Cyber Wolves 1П",
    teamATag: "CW1P",
    teamB: "Очікується переможець Півфіналу 2",
    teamBTag: "TBD",
    scoreA: 0,
    scoreB: 0,
    status: "Очікує",
    winner: null,
    scheduledAt: "06.10.2026 · 17:00",
    submittedBy: null,
  },
];

export async function listMatchesByTournament(
  tournamentId: string
): Promise<Match[]> {
  const items = await withMockMode([...matchesStore]);
  return items.filter((m) => m.tournamentId === tournamentId);
}

export async function getMatch(id: string): Promise<Match | null> {
  const items = await withMockMode([...matchesStore]);
  return items.find((m) => m.id === id) ?? null;
}

export async function submitMatchScore(
  matchId: string,
  scoreA: number,
  scoreB: number,
  submittedBy: string
): Promise<Match | null> {
  if (
    !Number.isInteger(scoreA) ||
    !Number.isInteger(scoreB) ||
    scoreA < 0 ||
    scoreB < 0 ||
    scoreA === scoreB
  ) {
    throw new Error("Рахунок не може бути нічийним або від'ємним");
  }

  const match = matchesStore.find((m) => m.id === matchId);
  if (!match) return null;

  match.scoreA = scoreA;
  match.scoreB = scoreB;
  match.status = "Очікує підтвердження";
  match.submittedBy = submittedBy.trim() || "Капітан";
  return { ...match };
}

export async function approveMatchScore(matchId: string): Promise<Match | null> {
  const match = matchesStore.find((m) => m.id === matchId);
  if (!match) return null;
  if (match.scoreA === match.scoreB) {
    throw new Error("Рахунок не може бути нічийним або від'ємним");
  }

  match.status = "Завершено";
  match.winner = match.scoreA > match.scoreB ? match.teamA : match.teamB;

  if (match.round === "Півфінал 2") {
    const finalMatch = matchesStore.find(
      (m) => m.tournamentId === match.tournamentId && m.round === "Фінал"
    );
    if (finalMatch) {
      finalMatch.teamB = match.winner;
      finalMatch.teamBTag =
        match.scoreA > match.scoreB ? match.teamATag : match.teamBTag;
    }
  }

  return { ...match };
}
