"use server";

import { revalidatePath } from "next/cache";
import { isAccessDenied, type ActionResult } from "@/lib/action-result";
import { currentUserId } from "@/lib/auth";
import { resolveReport } from "@/lib/data/db/reports";
import { checkResolveReport } from "@/lib/validation/reports";

// POST /moderation — розглянути або відхилити скаргу (Т12). Коди: 200, 400, 401, 403.
export async function resolveReportAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб розглядати скарги." };
  }

  const checked = checkResolveReport(formData);
  if (!checked.ok) {
    return {
      status: 400,
      message: "Перевірте дані модерації.",
      fieldErrors: checked.fieldErrors,
    };
  }

  try {
    await resolveReport(
      checked.value.reportId,
      checked.value.status,
      checked.value.organizerNote
    );
    revalidatePath("/moderation");
    revalidatePath("/");
    return { status: 200, message: "Статус скарги оновлено." };
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Змінювати статус скарг може лише організатор.",
      };
    }
    throw error;
  }
}
