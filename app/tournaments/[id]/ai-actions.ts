"use server";

import { revalidatePath } from "next/cache";
import { isAccessDenied, type ActionResult } from "@/lib/action-result";
import { askModel } from "@/lib/ai/model";
import {
  RECAP_SCHEMA,
  SYSTEM_PROMPT,
  checkRecapReply,
  formatRecap,
  type RecapPayload,
} from "@/lib/ai/tournament-recap";
import { currentUserId } from "@/lib/auth";
import { getTournament, saveTournamentRecap } from "@/lib/data/db/tournaments";
import { isValidUuid } from "@/lib/validation/tournaments";

const UNAVAILABLE =
  "Генерація ШІ-підсумку зараз недоступна. Оновіть підсумок вручну або спробуйте пізніше.";

// POST /tournaments/[id] — структурований вивід і перевірка відповіді (ПР 6, крок 10).
export async function generateRecapAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!(await currentUserId())) {
    return { status: 401, message: "Увійдіть, щоб згенерувати підсумок." };
  }

  const tournamentId = String(formData.get("tournament_id") ?? "").trim();
  if (!isValidUuid(tournamentId)) {
    return { status: 400, message: "Невідомий ідентифікатор турніру." };
  }

  const note = String(formData.get("note") ?? "").trim();
  if (!note) {
    return {
      status: 400,
      message: "Перевірте поля форми.",
      fieldErrors: { note: "Введіть коротку нотатку про перебіг турніру." },
    };
  }

  const tournament = await getTournament(tournamentId);
  if (!tournament) {
    return { status: 404, message: "Турнір не знайдено." };
  }

  const userMessage =
    `Турнір: ${tournament.name}\n` +
    `Дисципліна: ${tournament.game}\n` +
    `Формат: ${tournament.format}\n` +
    `Статус: ${tournament.status}\n` +
    `Нотатка організатора: ${note}`;

  let recap: RecapPayload | null = null;
  for (let attempt = 1; attempt <= 2 && !recap; attempt++) {
    const reply = await askModel({
      system: SYSTEM_PROMPT,
      user: userMessage,
      jsonSchema: RECAP_SCHEMA,
    });
    const checked = checkRecapReply(reply.text, tournament.game);
    if (checked.ok) {
      recap = checked.value;
    }
  }

  if (!recap) {
    return { status: 503, message: "Модель відповіла не за форматом. " + UNAVAILABLE };
  }

  try {
    await saveTournamentRecap(tournamentId, formatRecap(recap));
  } catch (error) {
    if (isAccessDenied(error)) {
      return {
        status: 403,
        message: "Зберігати ШІ-підсумок може лише організатор-власник турніру.",
      };
    }
    throw error;
  }

  revalidatePath(`/tournaments/${tournamentId}`);
  return { status: 200, message: "ШІ-підсумок турніру збережено." };
}
