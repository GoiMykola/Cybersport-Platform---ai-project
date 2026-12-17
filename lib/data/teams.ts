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

export {
  getMyTeam,
  createTeam,
  deleteTeam,
  addTeamMember,
  removeTeamMember,
} from "./db/teams";
