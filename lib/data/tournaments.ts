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
  aiRecap?: string | null;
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

export {
  listTournaments,
  getTournament,
  createTournament,
  updateTournament,
  saveTournamentRecap,
  deleteTournament,
  listApplications,
  applyTeamToTournament,
  updateApplicationStatus,
} from "./db/tournaments";
