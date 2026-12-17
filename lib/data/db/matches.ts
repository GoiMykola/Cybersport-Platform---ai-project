import type { Match, MatchStatus } from "@/lib/data/matches";
import { db } from "./client";

type MatchRow = {
  id: string;
  tournament_id: string;
  round: string;
  team_a_name: string;
  team_a_tag: string;
  team_b_name: string;
  team_b_tag: string;
  score_a: number;
  score_b: number;
  status: string;
  winner: string | null;
  scheduled_at: string;
  submitted_by: string | null;
  tournaments?: { name: string } | { name: string }[] | null;
};

function toMatch(row: MatchRow): Match {
  const tournament = Array.isArray(row.tournaments)
    ? row.tournaments[0]
    : row.tournaments;
  return {
    id: row.id,
    tournamentId: row.tournament_id,
    tournamentName: tournament?.name ?? "Турнір",
    round: row.round,
    teamA: row.team_a_name,
    teamATag: row.team_a_tag,
    teamB: row.team_b_name,
    teamBTag: row.team_b_tag,
    scoreA: row.score_a,
    scoreB: row.score_b,
    status: row.status as MatchStatus,
    winner: row.winner,
    scheduledAt: row.scheduled_at,
    submittedBy: row.submitted_by,
  };
}

export async function listMatchesByTournament(
  tournamentId: string
): Promise<Match[]> {
  const { data, error } = await db()
    .from("matches")
    .select(
      "id, tournament_id, round, team_a_name, team_a_tag, team_b_name, team_b_tag, score_a, score_b, status, winner, scheduled_at, submitted_by, tournaments ( name )"
    )
    .eq("tournament_id", tournamentId);
  if (error) throw new Error(error.message);
  return ((data ?? []) as MatchRow[]).map(toMatch);
}

export async function getMatch(id: string): Promise<Match | null> {
  const { data, error } = await db()
    .from("matches")
    .select(
      "id, tournament_id, round, team_a_name, team_a_tag, team_b_name, team_b_tag, score_a, score_b, status, winner, scheduled_at, submitted_by, tournaments ( name )"
    )
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toMatch(data as MatchRow) : null;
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

  const { data, error } = await db()
    .from("matches")
    .update({
      score_a: scoreA,
      score_b: scoreB,
      status: "Очікує підтвердження",
      submitted_by: submittedBy.trim() || "Капітан",
    })
    .eq("id", matchId)
    .select(
      "id, tournament_id, round, team_a_name, team_a_tag, team_b_name, team_b_tag, score_a, score_b, status, winner, scheduled_at, submitted_by, tournaments ( name )"
    )
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toMatch(data as MatchRow) : null;
}

export async function approveMatchScore(matchId: string): Promise<Match | null> {
  const existing = await getMatch(matchId);
  if (!existing) return null;
  if (existing.scoreA === existing.scoreB) {
    throw new Error("Рахунок не може бути нічийним або від'ємним");
  }
  const winner =
    existing.scoreA > existing.scoreB ? existing.teamA : existing.teamB;

  const { data, error } = await db()
    .from("matches")
    .update({
      status: "Завершено",
      winner,
    })
    .eq("id", matchId)
    .select(
      "id, tournament_id, round, team_a_name, team_a_tag, team_b_name, team_b_tag, score_a, score_b, status, winner, scheduled_at, submitted_by, tournaments ( name )"
    )
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toMatch(data as MatchRow) : null;
}
