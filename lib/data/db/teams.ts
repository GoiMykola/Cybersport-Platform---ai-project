import type { Team, TeamMember } from "@/lib/data/teams";
import { db } from "./client";

export type CreateTeamInput = {
  name: string;
  tag: string;
  game: string;
  captainNickname: string;
};

type TeamRow = {
  id: string;
  name: string;
  tag: string;
  game: string;
  captain_nickname: string;
  active_tournament_id: string | null;
  members: TeamMember[];
};

function toTeam(row: TeamRow): Team {
  return {
    id: row.id,
    name: row.name,
    tag: row.tag,
    game: row.game,
    activeTournamentId: row.active_tournament_id,
    members: Array.isArray(row.members) ? row.members : [],
  };
}

export async function getMyTeam(): Promise<Team | null> {
  const { data, error } = await db()
    .from("teams")
    .select(
      "id, name, tag, game, captain_nickname, active_tournament_id, members"
    )
    .limit(1)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toTeam(data as TeamRow) : null;
}

export async function createTeam(input: CreateTeamInput): Promise<Team> {
  const initialMembers: TeamMember[] = [
    {
      nickname: input.captainNickname,
      fullName: input.captainNickname,
      group: "1П-24(А)",
      role: "Капітан",
    },
  ];
  const { data, error } = await db()
    .from("teams")
    .insert({
      name: input.name,
      tag: input.tag,
      game: input.game,
      captain_nickname: input.captainNickname,
      members: initialMembers,
    })
    .select(
      "id, name, tag, game, captain_nickname, active_tournament_id, members"
    )
    .single();
  if (error) throw new Error(error.message);
  return toTeam(data as TeamRow);
}

export async function deleteTeam(id: string): Promise<void> {
  const { error } = await db().from("teams").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function addTeamMember(
  nickname: string,
  fullName: string,
  group: string
): Promise<Team | null> {
  const team = await getMyTeam();
  if (!team) {
    throw new Error("Команду не знайдено або досягнуто ліміту 5 гравців");
  }
  if (!nickname.trim()) throw new Error("Введіть нікнейм гравця");
  if (team.members.length >= 5) {
    throw new Error("Максимум 5 гравців у складі");
  }

  const nextMembers: TeamMember[] = [
    ...team.members,
    {
      nickname: nickname.trim(),
      fullName: fullName.trim() || nickname.trim(),
      group: group.trim() || "1П-24(А)",
      role: "Гравець",
    },
  ];

  const { data, error } = await db()
    .from("teams")
    .update({ members: nextMembers })
    .eq("id", team.id)
    .select(
      "id, name, tag, game, captain_nickname, active_tournament_id, members"
    )
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toTeam(data as TeamRow) : null;
}

export async function removeTeamMember(nickname: string): Promise<void> {
  const team = await getMyTeam();
  if (!team) return;
  const nextMembers = team.members.filter(
    (m) => m.nickname !== nickname || m.role === "Капітан"
  );
  const { error } = await db()
    .from("teams")
    .update({ members: nextMembers })
    .eq("id", team.id);
  if (error) throw new Error(error.message);
}
