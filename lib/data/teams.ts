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

// ЗАГЛУШКА: реалізація на кроці 13
export async function getMyTeam(): Promise<Team | null> {
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function addTeamMember(
  nickname: string,
  fullName: string,
  group: string
): Promise<Team | null> {
  void nickname;
  void fullName;
  void group;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function removeTeamMember(nickname: string): Promise<void> {
  void nickname;
}
