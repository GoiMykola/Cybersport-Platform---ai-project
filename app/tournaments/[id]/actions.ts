"use server";

import { revalidatePath } from "next/cache";
import { isAccessDenied, type ActionResult } from "@/lib/action-result";
import { currentUserId } from "@/lib/auth";
import {
  deleteTournament,
  updateApplicationStatus,
} from "@/lib/data/db/tournaments";
import {
  checkApplicationUpdate,
  isValidUuid,
} from "@/lib/validation/tournaments";

// POST /tournaments/[id] — видалити турнір (Т4). Коди: 200, 400, 401, 404.
export async function deleteTournamentAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб видалити турнір." };
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!isValidUuid(id)) {
    return { status: 400, message: "Невідомий ідентифікатор турніру." };
  }

  const deleted = await deleteTournament(id);
  if (!deleted) {
    return {
      status: 404,
      message: "Турнір не знайдено або у вас немає права його видалити.",
    };
  }

  revalidatePath("/");
  revalidatePath(`/tournaments/${id}`);
  return { status: 200, message: "Турнір видалено." };
}

// POST /tournaments/[id] — підтвердити або відхилити заявку (Т5). Коди: 200, 400, 401, 403.
export async function updateApplicationAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб керувати заявками." };
  }

  const checked = checkApplicationUpdate(formData);
  if (!checked.ok) {
    return {
      status: 400,
      message: "Перевірте дані заявки.",
      fieldErrors: checked.fieldErrors,
    };
  }

  try {
    await updateApplicationStatus(
      checked.value.applicationId,
      checked.value.status
    );
    revalidatePath(`/tournaments/${checked.value.tournamentId}`);
    revalidatePath("/");
    return { status: 200, message: "Статус заявки оновлено." };
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Керувати заявками може лише організатор турніру.",
      };
    }
    throw error;
  }
}
