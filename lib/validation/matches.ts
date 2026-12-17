import { isValidUuid, type Checked } from "./tournaments";

export function checkMatchScore(formData: FormData): Checked<{
  matchId: string;
  tournamentId: string;
  scoreA: number;
  scoreB: number;
  submittedBy: string;
}> {
  const matchId = String(formData.get("matchId") ?? "").trim();
  const tournamentId = String(formData.get("tournamentId") ?? "").trim();
  const scoreARaw = String(formData.get("scoreA") ?? "").trim();
  const scoreBRaw = String(formData.get("scoreB") ?? "").trim();
  const submittedBy = String(formData.get("submittedBy") ?? "Капітан").trim();

  const scoreA = Number(scoreARaw);
  const scoreB = Number(scoreBRaw);
  const fieldErrors: Record<string, string> = {};

  if (!isValidUuid(matchId)) {
    fieldErrors.matchId = "Невідомий ідентифікатор матчу.";
  }
  if (!Number.isInteger(scoreA) || scoreA < 0 || scoreA > 99) {
    fieldErrors.scoreA = "Рахунок першої команди — ціле число від 0 до 99.";
  }
  if (!Number.isInteger(scoreB) || scoreB < 0 || scoreB > 99) {
    fieldErrors.scoreB = "Рахунок другої команди — ціле число від 0 до 99.";
  }
  if (
    !fieldErrors.scoreA &&
    !fieldErrors.scoreB &&
    scoreA === scoreB
  ) {
    fieldErrors.scoreA = "Рахунок не може бути нічийним.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      matchId,
      tournamentId,
      scoreA,
      scoreB,
      submittedBy: submittedBy.slice(0, 60) || "Капітан",
    },
  };
}
