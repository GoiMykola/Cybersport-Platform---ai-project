import { withMockMode } from "./mock-mode";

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

const initialTournaments: Tournament[] = [
  {
    id: "1",
    name: "Осінній кубок коледжу з CS2",
    game: "CS2",
    format: "Single Elimination",
    maxTeams: 4,
    confirmedTeams: 4,
    startDate: "05.10.2026",
    status: "Триває",
    organizer: "Олексій Бондар (Студрада)",
  },
  {
    id: "2",
    name: "Міжгруповий турнір Valorant Open",
    game: "Valorant",
    format: "Single Elimination",
    maxTeams: 8,
    confirmedTeams: 5,
    startDate: "12.10.2026",
    status: "Реєстрація",
    organizer: "Марина Ткаченко (Куратор)",
  },
  {
    id: "3",
    name: "Кубок першокурсника Dota 2",
    game: "Dota 2",
    format: "Single Elimination",
    maxTeams: 4,
    confirmedTeams: 4,
    startDate: "20.09.2026",
    status: "Завершено",
    organizer: "Олексій Бондар (Студрада)",
  },
];

const initialApplications: TournamentApplication[] = [
  {
    id: "app-1",
    tournamentId: "1",
    teamName: "Cyber Wolves 1П",
    teamTag: "CW1P",
    captainNickname: "VladoX",
    playersCount: 5,
    status: "Підтверджено",
  },
  {
    id: "app-2",
    tournamentId: "1",
    teamName: "Falcons 2К",
    teamTag: "FL2K",
    captainNickname: "ArtemK",
    playersCount: 5,
    status: "Підтверджено",
  },
  {
    id: "app-3",
    tournamentId: "1",
    teamName: "Phoenix 3П",
    teamTag: "PH3P",
    captainNickname: "IhorGG",
    playersCount: 5,
    status: "Підтверджено",
  },
  {
    id: "app-4",
    tournamentId: "1",
    teamName: "Titans 1М",
    teamTag: "TT1M",
    captainNickname: "SashaPro",
    playersCount: 5,
    status: "Підтверджено",
  },
  {
    id: "app-5",
    tournamentId: "2",
    teamName: "Valo Sparks 2П",
    teamTag: "VS2P",
    captainNickname: "DenysV",
    playersCount: 5,
    status: "Підтверджено",
  },
  {
    id: "app-6",
    tournamentId: "2",
    teamName: "Byte Squad 1К",
    teamTag: "BS1K",
    captainNickname: "OlehB",
    playersCount: 4,
    status: "Очікує",
  },
];

const tournamentsStore: Tournament[] = [...initialTournaments];
const applicationsStore: TournamentApplication[] = [...initialApplications];

export async function listTournaments(): Promise<Tournament[]> {
  return withMockMode([...tournamentsStore]);
}

export async function getTournament(id: string): Promise<Tournament | null> {
  const items = await withMockMode([...tournamentsStore]);
  return items.find((t) => t.id === id) ?? null;
}

export async function createTournament(
  input: CreateTournamentInput
): Promise<Tournament> {
  const name = input.name.trim();
  const game = input.game.trim();
  if (!name) {
    throw new Error("Назва турніру є обов'язковою");
  }
  if (!game) {
    throw new Error("Оберіть відеогру турніру");
  }

  const created: Tournament = {
    id: String(tournamentsStore.length + 1),
    name,
    game,
    format: "Single Elimination",
    maxTeams: input.maxTeams,
    confirmedTeams: 0,
    startDate: input.startDate.trim() || "15.10.2026",
    status: "Реєстрація",
    organizer: input.organizer?.trim() || "Олексій Бондар (Студрада)",
  };
  tournamentsStore.unshift(created);
  return created;
}

export async function listApplications(
  tournamentId: string
): Promise<TournamentApplication[]> {
  const items = await withMockMode([...applicationsStore]);
  return items.filter((app) => app.tournamentId === tournamentId);
}

export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus
): Promise<void> {
  const app = applicationsStore.find((a) => a.id === applicationId);
  if (!app) return;
  const prev = app.status;
  app.status = status;

  const tournament = tournamentsStore.find((t) => t.id === app.tournamentId);
  if (tournament) {
    if (prev !== "Підтверджено" && status === "Підтверджено") {
      tournament.confirmedTeams += 1;
    } else if (prev === "Підтверджено" && status !== "Підтверджено") {
      tournament.confirmedTeams = Math.max(0, tournament.confirmedTeams - 1);
    }
  }
}
