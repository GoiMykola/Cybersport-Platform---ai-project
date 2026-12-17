export type TournamentStatus = "Реєстрація" | "Триває" | "Завершено";
export type ApplicationStatus = "Очікує" | "Підтверджено" | "Відхилено";

export type Tournament = {
  id: string;
  name: string;
  game: string;
  format: string;
  maxTeams: 4 | 8;
  confirmedTeams: number;
  startDate: string;
  status: TournamentStatus;
  organizer: string;
};

export type TournamentApplication = {
  id: string;
  tournamentId: string;
  teamName: string;
  teamTag: string;
  captainNickname: string;
  playersCount: number;
  status: ApplicationStatus;
};

export type CreateTournamentInput = {
  name: string;
  game: string;
  maxTeams: 4 | 8;
  startDate: string;
  organizer?: string;
};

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
export async function listApplications(
  tournamentId: string
): Promise<TournamentApplication[]> {
  void tournamentId;
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus
): Promise<void> {
  void applicationId;
  void status;
}
