"use server";

import { revalidatePath } from "next/cache";
import { isAccessDenied, type ActionResult } from "@/lib/action-result";
import { currentUserId } from "@/lib/auth";
import { createTournament } from "@/lib/data/db/tournaments";
import { checkCreateTournament } from "@/lib/validation/tournaments";

// POST /tournaments/new — створити турнір (Т2). Коди: 201, 400, 401, 403.
export async function createTournamentAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб створити турнір." };
  }

  const checked = checkCreateTournament(formData);
  if (!checked.ok) {
    return {
      status: 400,
      message: "Перевірте поля форми.",
      fieldErrors: checked.fieldErrors,
    };
  }

  try {
    const created = await createTournament(checked.value);
    revalidatePath("/");
    return {
      status: 201,
      id: created.id,
      message: "Турнір створено.",
    };
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Створювати турніри може лише організатор.",
      };
    }
    throw error;
  }
}
