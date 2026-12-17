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

export {
  listMatchesByTournament,
  getMatch,
  submitMatchScore,
  approveMatchScore,
} from "./db/matches";
