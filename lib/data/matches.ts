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

// ЗАГЛУШКА: реалізація на кроці 13
export async function listMatchesByTournament(
  tournamentId: string
): Promise<Match[]> {
  void tournamentId;
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function getMatch(id: string): Promise<Match | null> {
  void id;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function submitMatchScore(
  matchId: string,
  scoreA: number,
  scoreB: number,
  submittedBy: string
): Promise<Match | null> {
  void matchId;
  void scoreA;
  void scoreB;
  void submittedBy;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function approveMatchScore(matchId: string): Promise<Match | null> {
  void matchId;
  return null;
}
