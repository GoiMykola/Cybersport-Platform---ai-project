export type TournamentStatus = "Реєстрація" | "Триває" | "Завершено";
export type MatchStatus =
  | "Очікує"
  | "Триває"
  | "Очікує підтвердження"
  | "Завершено"
  | "Оскаржено";
export type ApplicationStatus = "Очікує" | "Підтверджено" | "Відхилено";
export type ReportStatus = "Нова" | "Розглянуто" | "Відхилено";

export interface Tournament {
  id: string;
  name: string;
  game: string;
  format: string;
  maxTeams: 4 | 8;
  confirmedTeams: number;
  startDate: string;
  status: TournamentStatus;
  organizer: string;
}

export interface TeamMember {
  nickname: string;
  fullName: string;
  group: string;
  role: "Капітан" | "Гравець";
}

export interface Team {
  id: string;
  name: string;
  tag: string;
  game: string;
  activeTournamentId: string | null;
  members: TeamMember[];
}

export interface TournamentApplication {
  id: string;
  tournamentId: string;
  teamName: string;
  teamTag: string;
  captainNickname: string;
  playersCount: number;
  status: ApplicationStatus;
}

export interface Match {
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
}

export interface ModerationReport {
  id: string;
  matchId: string;
  tournamentId: string;
  matchTitle: string;
  author: string;
  reason: string;
  description: string;
  status: ReportStatus;
  organizerNote: string;
  createdAt: string;
}

export const TOURNAMENTS: Tournament[] = [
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

export const MY_TEAM: Team = {
  id: "team-1",
  name: "Cyber Wolves 1П",
  tag: "CW1P",
  game: "CS2",
  activeTournamentId: "1",
  members: [
    {
      nickname: "VladoX",
      fullName: "Владислав Мізін",
      group: "1П-24(А)",
      role: "Капітан",
    },
    {
      nickname: "NazarFPS",
      fullName: "Назар Кравчук",
      group: "1П-24(А)",
      role: "Гравець",
    },
    {
      nickname: "DanyaAim",
      fullName: "Данило Шевченко",
      group: "1П-24(А)",
      role: "Гравець",
    },
    {
      nickname: "MaksClutch",
      fullName: "Максим Литвин",
      group: "1П-24(Б)",
      role: "Гравець",
    },
    {
      nickname: "TarasAWP",
      fullName: "Тарас Мельник",
      group: "1П-24(А)",
      role: "Гравець",
    },
  ],
};

export const APPLICATIONS: TournamentApplication[] = [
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

export const MATCHES: Match[] = [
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

export const REPORTS: ModerationReport[] = [
  {
    id: "rep-1",
    matchId: "2",
    tournamentId: "1",
    matchTitle: "Phoenix 3П vs Titans 1М (Півфінал 2)",
    author: "IhorGG (Капітан PH3P)",
    reason: "Спірний рахунок",
    description:
      "Капітан суперників надіслав рахунок 1:2, але третя карта завершилася на нашу користь 13:11. Просимо перевірити скриншот лобі.",
    status: "Нова",
    organizerNote: "",
    createdAt: "05.10.2026 · 17:12",
  },
  {
    id: "rep-2",
    matchId: "1",
    tournamentId: "1",
    matchTitle: "Cyber Wolves 1П vs Falcons 2К (Півфінал 1)",
    author: "ArtemK (Капітан FL2K)",
    reason: "Порушення правил назви чи складу",
    description:
      "Перевірити, чи всі гравці суперника зазначені в заявленому складі до старту турніру.",
    status: "Відхилено",
    organizerNote:
      "Склад команди CW1P перевірено — усі 5 нікнеймів збігаються із підтвердженою заявкою.",
    createdAt: "05.10.2026 · 15:40",
  },
];

export function getTournamentById(id: string): Tournament {
  return TOURNAMENTS.find((t) => t.id === id) ?? TOURNAMENTS[0];
}

export function getMatchById(id: string): Match {
  return MATCHES.find((m) => m.id === id) ?? MATCHES[0];
}
