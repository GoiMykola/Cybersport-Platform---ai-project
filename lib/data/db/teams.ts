import type { Team } from "@/lib/data/teams";

export type CreateTeamInput = {
  name: string;
  tag: string;
  game: string;
  captainNickname: string;
};

// ЗАГЛУШКА: реалізація на кроці 13
export async function getMyTeam(): Promise<Team | null> {
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function createTeam(input: CreateTeamInput): Promise<Team> {
  return {
    id: "",
    name: input.name,
    tag: input.tag,
    game: input.game,
    activeTournamentId: null,
    members: [],
  };
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function deleteTeam(id: string): Promise<void> {
  void id;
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
