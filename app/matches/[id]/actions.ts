"use server";

import { revalidatePath } from "next/cache";
import { isAccessDenied, type ActionResult } from "@/lib/action-result";
import { currentUserId } from "@/lib/auth";
import { approveMatchScore, submitMatchScore } from "@/lib/data/db/matches";
import { createReport } from "@/lib/data/db/reports";
import { checkMatchScore } from "@/lib/validation/matches";
import { checkCreateReport } from "@/lib/validation/reports";
import { isValidUuid } from "@/lib/validation/tournaments";

// POST /matches/[id] — надіслати попередній рахунок (Т7). Коди: 200, 400, 401, 403, 404.
export async function submitScoreAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб подати рахунок матчу." };
  }

  const checked = checkMatchScore(formData);
  if (!checked.ok) {
    return {
      status: 400,
      message: "Перевірте поля рахунку.",
      fieldErrors: checked.fieldErrors,
    };
  }

  try {
    const updated = await submitMatchScore(
      checked.value.matchId,
      checked.value.scoreA,
      checked.value.scoreB,
      checked.value.submittedBy
    );
    if (!updated) {
      return {
        status: 404,
        message: "Матч не знайдено або у вас немає права змінювати рахунок.",
      };
    }
    revalidatePath(`/matches/${checked.value.matchId}`);
    revalidatePath(`/tournaments/${checked.value.tournamentId}`);
    return { status: 200, message: "Рахунок надіслано." };
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Немає права подавати рахунок цього матчу.",
      };
    }
    throw error;
  }
}

// POST /matches/[id] — затвердити офіційний результат (Т7). Коди: 200, 400, 401, 403, 404.
export async function approveScoreAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб затвердити результат." };
  }

  const matchId = String(formData.get("matchId") ?? "").trim();
  const tournamentId = String(formData.get("tournamentId") ?? "").trim();
  if (!isValidUuid(matchId)) {
    return { status: 400, message: "Невідомий ідентифікатор матчу." };
  }

  try {
    const approved = await approveMatchScore(matchId);
    if (!approved) {
      return {
        status: 404,
        message: "Матч не знайдено або у вас немає права затвердити результат.",
      };
    }
    revalidatePath(`/matches/${matchId}`);
    revalidatePath(`/tournaments/${tournamentId}`);
    return { status: 200, message: "Результат затверджено." };
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Затверджувати результати може лише організатор.",
      };
    }
    throw error;
  }
}

// POST /matches/[id] — подати скаргу (Т8). Коди: 201, 400, 401, 403.
export async function submitReportAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб подати скаргу." };
  }

  const checked = checkCreateReport(formData);
  if (!checked.ok) {
    return {
      status: 400,
      message: "Перевірте поля скарги.",
      fieldErrors: checked.fieldErrors,
    };
  }

  try {
    const created = await createReport(checked.value);
    revalidatePath("/moderation");
    revalidatePath(`/matches/${checked.value.matchId}`);
    return { status: 201, id: created.id, message: "Скаргу надіслано." };
  } catch (error) {
    if (isAccessDenied(error)) {
      return { status: 403, message: "Немає права подати скаргу на цей матч." };
    }
    throw error;
  }
}
