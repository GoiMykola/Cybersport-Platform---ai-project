import { withMockMode } from "./mock-mode";

export type TeamMember = {
  nickname: string;
  fullName: string;
  group: string;
  role: "Капітан" | "Гравець";
};

export type Team = {
  id: string;
  name: string;
  tag: string;
  game: string;
  activeTournamentId: string | null;
  members: TeamMember[];
};

const teamsStore: Team[] = [
  {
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
  },
];

export async function getMyTeam(): Promise<Team | null> {
  const items = await withMockMode([...teamsStore]);
  return items[0] ? { ...items[0], members: [...items[0].members] } : null;
}

export async function addTeamMember(
  nickname: string,
  fullName: string,
  group: string
): Promise<Team | null> {
  const team = teamsStore[0];
  if (!team) return null;

  const cleanNick = nickname.trim();
  if (!cleanNick) {
    throw new Error("Введіть нікнейм гравця");
  }
  if (team.members.length >= 5) {
    throw new Error("Максимум 5 гравців у складі");
  }

  team.members.push({
    nickname: cleanNick,
    fullName: fullName.trim() || cleanNick,
    group: group.trim() || "1П-24(А)",
    role: "Гравець",
  });
  return { ...team, members: [...team.members] };
}

export async function removeTeamMember(nickname: string): Promise<void> {
  const team = teamsStore[0];
  if (!team) return;
  team.members = team.members.filter(
    (m) => m.nickname !== nickname || m.role === "Капітан"
  );
}
