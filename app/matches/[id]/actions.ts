"use server";

import { revalidatePath } from "next/cache";
import { approveMatchScore, submitMatchScore } from "@/lib/data/matches";
import { createReport } from "@/lib/data/reports";

export async function submitScoreAction(formData: FormData): Promise<void> {
  const matchId = String(formData.get("matchId") ?? "");
  const tournamentId = String(formData.get("tournamentId") ?? "");
  const scoreA = Number(formData.get("scoreA") ?? 0);
  const scoreB = Number(formData.get("scoreB") ?? 0);
  const submittedBy = String(formData.get("submittedBy") ?? "Капітан");

  await submitMatchScore(matchId, scoreA, scoreB, submittedBy);
  revalidatePath(`/matches/${matchId}`);
  revalidatePath(`/tournaments/${tournamentId}`);
}

export async function approveScoreAction(formData: FormData): Promise<void> {
  const matchId = String(formData.get("matchId") ?? "");
  const tournamentId = String(formData.get("tournamentId") ?? "");

  await approveMatchScore(matchId);
  revalidatePath(`/matches/${matchId}`);
  revalidatePath(`/tournaments/${tournamentId}`);
}

export async function submitReportAction(formData: FormData): Promise<void> {
  const matchId = String(formData.get("matchId") ?? "");
  const tournamentId = String(formData.get("tournamentId") ?? "");
  const matchTitle = String(formData.get("matchTitle") ?? "");
  const author = String(formData.get("author") ?? "Гравець");
  const reason = String(formData.get("reason") ?? "Спірний рахунок");
  const description = String(formData.get("description") ?? "");

  await createReport({
    matchId,
    tournamentId,
    matchTitle,
    author,
    reason,
    description,
  });
  revalidatePath("/moderation");
  revalidatePath(`/matches/${matchId}`);
}
