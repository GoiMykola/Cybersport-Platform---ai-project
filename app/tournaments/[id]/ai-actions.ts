"use server";

import { revalidatePath } from "next/cache";
import { isAccessDenied, type ActionResult } from "@/lib/action-result";
import { CACHE_TTL_SECONDS, aiLimits } from "@/lib/ai/limits";
import { askModel } from "@/lib/ai/model";
import {
  RECAP_SCHEMA,
  SYSTEM_PROMPT,
  buildUserMessage,
  cacheKey,
  checkRecapReply,
  formatRecap,
  normalizeNote,
  type RecapPayload,
} from "@/lib/ai/tournament-recap";
import { currentUserId } from "@/lib/auth";
import {
  appCallsToday,
  countMyCallsSince,
  readCache,
  recordCall,
  writeCache,
} from "@/lib/data/db/ai-guard";
import { getTournament, saveTournamentRecap } from "@/lib/data/db/tournaments";
import { isValidUuid } from "@/lib/validation/tournaments";

const UNAVAILABLE =
  "Генерація ШІ-підсумку зараз недоступна. Оновіть підсумок вручну або спробуйте пізніше.";

// POST /tournaments/[id] — кешування відповідей моделі в БД (ПР 6, крок 14).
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

  const userMessage = buildUserMessage(tournament, note);
  const key = cacheKey(buildUserMessage(tournament, normalizeNote(note)));

  // 1. Кеш у БД: однаковий запит не оплачується двічі; відповідь із кешу теж перевіряється.
  let recap: RecapPayload | null = null;
  const cached = await readCache(key);
  if (cached) {
    const checked = checkRecapReply(cached, tournament.game);
    if (checked.ok) {
      recap = checked.value;
      await recordCall(true);
    }
  }

  if (!recap) {
    // 2. Ліміти споживання: лічильники зберігаються лише в БД.
    const limits = aiLimits();
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    if ((await countMyCallsSince(hourAgo)) >= limits.perUserPerHour) {
      return {
        status: 429,
        message: `Не більше ${limits.perUserPerHour} генерацій ШІ-підсумку на годину. Спробуйте пізніше.`,
      };
    }
    if ((await appCallsToday()) >= limits.appPerDay) {
      return {
        status: 429,
        message:
          "Денний ліміт генерацій ШІ-підсумків для застосунку вичерпано. Спробуйте завтра.",
      };
    }

    // 3. Виклик моделі + 1 повторна спроба при невалідній відповіді + запис у кеш.
    for (let attempt = 1; attempt <= 2 && !recap; attempt++) {
      await recordCall(false);
      const reply = await askModel({
        system: SYSTEM_PROMPT,
        user: userMessage,
        jsonSchema: RECAP_SCHEMA,
      });
      const checked = checkRecapReply(reply.text, tournament.game);
      if (checked.ok) {
        recap = checked.value;
        await writeCache(key, reply.text, CACHE_TTL_SECONDS);
      }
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
