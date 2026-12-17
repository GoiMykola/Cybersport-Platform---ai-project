import type { ApplicationStatus, CreateTournamentInput } from "@/lib/data/tournaments";

export type Checked<T> =
  | { ok: true; value: T }
  | { ok: false; fieldErrors: Record<string, string> };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALLOWED_GAMES = ["CS2", "Valorant", "Dota 2"];

export function isValidUuid(value: string): boolean {
  return UUID_RE.test(value.trim());
}

export function checkCreateTournament(
  formData: FormData
): Checked<CreateTournamentInput> {
  const name = String(formData.get("name") ?? "").trim();
  const game = String(formData.get("game") ?? "").trim();
  const maxTeamsRaw = Number(formData.get("maxTeams") ?? 4);
  const startDate = String(formData.get("startDate") ?? "").trim();

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Назва турніру обов'язкова.";
  else if (name.length > 100)
    fieldErrors.name = "Назва турніру — не довше 100 символів.";

  if (!ALLOWED_GAMES.includes(game)) {
    fieldErrors.game = "Оберіть відеогру: CS2, Valorant або Dota 2.";
  }

  if (maxTeamsRaw !== 4 && maxTeamsRaw !== 8) {
    fieldErrors.maxTeams = "Ліміт команд має бути 4 або 8.";
  }

  if (!startDate || startDate.length < 4 || startDate.length > 20) {
    fieldErrors.startDate = "Вкажіть коректну дату початку (4–20 символів).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      name,
      game,
      maxTeams: maxTeamsRaw === 8 ? 8 : 4,
      startDate,
    },
  };
}

export function checkApplicationUpdate(formData: FormData): Checked<{
  applicationId: string;
  tournamentId: string;
  status: ApplicationStatus;
}> {
  const applicationId = String(formData.get("applicationId") ?? "").trim();
  const tournamentId = String(formData.get("tournamentId") ?? "").trim();
  const statusRaw = String(formData.get("status") ?? "").trim();

  const fieldErrors: Record<string, string> = {};
  if (!applicationId || !applicationId.includes(":")) {
    fieldErrors.applicationId = "Невідомий ідентифікатор заявки.";
  }
  if (!isValidUuid(tournamentId)) {
    fieldErrors.tournamentId = "Невідомий ідентифікатор турніру.";
  }
  if (statusRaw !== "Підтверджено" && statusRaw !== "Відхилено") {
    fieldErrors.status = "Статус заявки має бути «Підтверджено» або «Відхилено».";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      applicationId,
      tournamentId,
      status: statusRaw as ApplicationStatus,
    },
  };
}
