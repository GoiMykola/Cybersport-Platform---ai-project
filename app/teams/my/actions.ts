"use server";

import { revalidatePath } from "next/cache";
import { isAccessDenied, type ActionResult } from "@/lib/action-result";
import { currentUserId } from "@/lib/auth";
import { addTeamMember, removeTeamMember } from "@/lib/data/db/teams";
import { checkAddMember } from "@/lib/validation/teams";

// POST /teams/my — додати гравця (Т10). Коди: 200, 400, 401, 403.
export async function addMemberAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб редагувати склад команди." };
  }

  const checked = checkAddMember(formData);
  if (!checked.ok) {
    return {
      status: 400,
      message: "Перевірте поля гравця.",
      fieldErrors: checked.fieldErrors,
    };
  }

  try {
    await addTeamMember(
      checked.value.nickname,
      checked.value.fullName,
      checked.value.group
    );
    revalidatePath("/teams/my");
    return { status: 200, message: "Гравця додано до складу." };
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Редагувати склад може лише капітан команди.",
      };
    }
    return {
      status: 400,
      message: error instanceof Error ? error.message : "Не вдалося додати гравця.",
    };
  }
}

// POST /teams/my — видалити гравця зі складу (Т10). Коди: 200, 400, 401, 403.
export async function removeMemberAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб редагувати склад команди." };
  }

  const nickname = String(formData.get("nickname") ?? "").trim();
  if (!nickname) {
    return { status: 400, message: "Невідомий нікнейм гравця." };
  }

  try {
    await removeTeamMember(nickname);
    revalidatePath("/teams/my");
    return { status: 200, message: "Гравця видалено зі складу." };
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Видаляти гравців може лише капітан команди.",
      };
    }
    throw error;
  }
}
