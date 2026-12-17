import type {
  ApplicationStatus,
  CreateTournamentInput,
  Tournament,
  TournamentApplication,
  TournamentStatus,
} from "@/lib/data/tournaments";
import { db } from "./client";

export type UpdateTournamentInput = Partial<
  Pick<Tournament, "name" | "status" | "confirmedTeams" | "startDate">
>;

type TournamentRow = {
  id: string;
  name: string;
  game: string;
  format: string;
  max_teams: number;
  confirmed_teams: number;
  start_date: string;
  status: string;
  organizer_name: string;
  ai_recap?: string | null;
};

type ApplicationJoinRow = {
  tournament_id: string;
  team_id: string;
  status: string;
  teams:
    | {
        name: string;
        tag: string;
        captain_nickname: string;
        members: unknown;
      }
    | {
        name: string;
        tag: string;
        captain_nickname: string;
        members: unknown;
      }[]
    | null;
};

function toTournament(row: TournamentRow): Tournament {
  return {
    id: row.id,
    name: row.name,
    game: row.game,
    format: row.format,
    maxTeams: row.max_teams === 8 ? 8 : 4,
    confirmedTeams: row.confirmed_teams,
    startDate: row.start_date,
    status: row.status as TournamentStatus,
    organizer: row.organizer_name,
    aiRecap: row.ai_recap ?? null,
  };
}

const TOURNAMENT_COLS =
  "id, name, game, format, max_teams, confirmed_teams, start_date, status, organizer_name, ai_recap";

export async function listTournaments(): Promise<Tournament[]> {
  const { data, error } = await db()
    .from("tournaments")
    .select(TOURNAMENT_COLS);
  if (error) throw new Error(error.message);
  return ((data ?? []) as TournamentRow[]).map(toTournament);
}

export async function getTournament(id: string): Promise<Tournament | null> {
  const { data, error } = await db()
    .from("tournaments")
    .select(TOURNAMENT_COLS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toTournament(data as TournamentRow) : null;
}

export async function createTournament(
  input: CreateTournamentInput
): Promise<Tournament> {
  const { data, error } = await db()
    .from("tournaments")
    .insert({
      name: input.name,
      game: input.game,
      max_teams: input.maxTeams,
      start_date: input.startDate,
      organizer_name: input.organizer ?? "Олексій Бондар (Студрада)",
    })
    .select(
      "id, name, game, format, max_teams, confirmed_teams, start_date, status, organizer_name"
    )
    .single();
  if (error) throw new Error(error.message);
  return toTournament(data as TournamentRow);
}

export async function updateTournament(
  id: string,
  patch: UpdateTournamentInput
): Promise<Tournament | null> {
  const payload: Record<string, unknown> = {};
  if (patch.name !== undefined) payload.name = patch.name;
  if (patch.status !== undefined) payload.status = patch.status;
  if (patch.confirmedTeams !== undefined)
    payload.confirmed_teams = patch.confirmedTeams;
  if (patch.startDate !== undefined) payload.start_date = patch.startDate;

  const { data, error } = await db()
    .from("tournaments")
    .update(payload)
    .eq("id", id)
    .select(
      "id, name, game, format, max_teams, confirmed_teams, start_date, status, organizer_name"
    )
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toTournament(data as TournamentRow) : null;
}

export async function saveTournamentRecap(
  id: string,
  aiRecap: string
): Promise<Tournament | null> {
  const { data, error } = await db()
    .from("tournaments")
    .update({ ai_recap: aiRecap })
    .eq("id", id)
    .select(TOURNAMENT_COLS)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toTournament(data as TournamentRow) : null;
}

export async function deleteTournament(id: string): Promise<boolean> {
  const { data, error } = await db()
    .from("tournaments")
    .delete()
    .eq("id", id)
    .select("id");
  if (error) throw new Error(error.message);
  return (data ?? []).length > 0;
}

export async function listApplications(
  tournamentId: string
): Promise<TournamentApplication[]> {
  const { data, error } = await db()
    .from("tournament_applications")
    .select(
      "tournament_id, team_id, status, teams ( name, tag, captain_nickname, members )"
    )
    .eq("tournament_id", tournamentId);
  if (error) throw new Error(error.message);

  return ((data ?? []) as ApplicationJoinRow[]).map((row) => {
    const team = Array.isArray(row.teams) ? row.teams[0] : row.teams;
    const membersArr = Array.isArray(team?.members) ? team.members : [];
    return {
      id: `${row.tournament_id}:${row.team_id}`,
      tournamentId: row.tournament_id,
      teamName: team?.name ?? "Команда",
      teamTag: team?.tag ?? "TAG",
      captainNickname: team?.captain_nickname ?? "Капітан",
      playersCount: membersArr.length > 0 ? membersArr.length : 1,
      status: row.status as ApplicationStatus,
    };
  });
}

export async function applyTeamToTournament(
  tournamentId: string,
  teamId: string
): Promise<void> {
  const { error } = await db().from("tournament_applications").insert({
    tournament_id: tournamentId,
    team_id: teamId,
    status: "Очікує",
  });
  if (error) throw new Error(error.message);
}

export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus
): Promise<void> {
  const [tournamentId, teamId] = applicationId.split(":");
  if (!tournamentId || !teamId) {
    throw new Error("Некоректний ідентифікатор заявки");
  }
  const { error } = await db()
    .from("tournament_applications")
    .update({ status })
    .eq("tournament_id", tournamentId)
    .eq("team_id", teamId);
  if (error) throw new Error(error.message);
}
