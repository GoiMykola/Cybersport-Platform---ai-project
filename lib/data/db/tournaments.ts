import type {
  ApplicationStatus,
  CreateTournamentInput,
  Tournament,
  TournamentApplication,
} from "@/lib/data/tournaments";

export type UpdateTournamentInput = Partial<
  Pick<Tournament, "name" | "status" | "confirmedTeams" | "startDate">
>;

// ЗАГЛУШКА: реалізація на кроці 13
export async function listTournaments(): Promise<Tournament[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function getTournament(id: string): Promise<Tournament | null> {
  void id;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function createTournament(
  input: CreateTournamentInput
): Promise<Tournament> {
  return {
    id: "",
    name: input.name,
    game: input.game,
    format: "Single Elimination",
    maxTeams: input.maxTeams,
    confirmedTeams: 0,
    startDate: input.startDate,
    status: "Реєстрація",
    organizer: input.organizer ?? "Організатор",
  };
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function updateTournament(
  id: string,
  patch: UpdateTournamentInput
): Promise<Tournament | null> {
  void id;
  void patch;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function deleteTournament(id: string): Promise<void> {
  void id;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function listApplications(
  tournamentId: string
): Promise<TournamentApplication[]> {
  void tournamentId;
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function applyTeamToTournament(
  tournamentId: string,
  teamId: string
): Promise<void> {
  void tournamentId;
  void teamId;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus
): Promise<void> {
  void applicationId;
  void status;
}
