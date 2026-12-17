"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/action-result";
import { askModel } from "@/lib/ai/model";
import { getTournament, saveTournamentRecap } from "@/lib/data/db/tournaments";

// POST /tournaments/[id] — наївна версія генерації ШІ-підсумку турніру (ПР 6, крок 4).
export async function generateRecapAction(
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const tournamentId = String(formData.get("tournament_id") ?? "");
  const note = String(formData.get("note") ?? "");

  const tournament = await getTournament(tournamentId);
  if (!tournament) {
    return { status: 404, message: "Турнір не знайдено." };
  }

  const reply = await askModel({
    system: "",
    user:
      `Ти кіберспортивний коментатор коледжу. Склади підсумок турніру.\n` +
      `Турнір: ${tournament.name}; гра: ${tournament.game}; формат: ${tournament.format}; статус: ${tournament.status}.\n` +
      `Нотатка організатора: ${note}\n` +
      `Поверни ТІЛЬКИ валідний JSON без markdown-обгорток у форматі: ` +
      `{"headline":"короткий заголовок","summary":"підсумок турніру 2-3 речення","game":"${tournament.game}","tone":"official","tags":["тег1","тег2"]}.`,
  });

  const parsed = JSON.parse(reply.text);
  const tags = Array.isArray(parsed.tags) ? parsed.tags.join(", ") : "";
  const formatted = `${parsed.headline}\n${parsed.summary}\nДисципліна: ${parsed.game} · Тон: ${parsed.tone}${tags ? ` · Теги: ${tags}` : ""}`;

  await saveTournamentRecap(tournamentId, formatted);
  revalidatePath(`/tournaments/${tournamentId}`);
  return { status: 200, message: "ШІ-підсумок турніру збережено." };
}
