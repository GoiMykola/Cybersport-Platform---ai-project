"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createTournament } from "@/lib/data/tournaments";

export async function createTournamentAction(formData: FormData): Promise<void> {
  const name = String(formData.get("name") ?? "");
  const game = String(formData.get("game") ?? "");
  const maxTeamsRaw = Number(formData.get("maxTeams") ?? 4);
  const maxTeams: 4 | 8 = maxTeamsRaw === 8 ? 8 : 4;
  const startDate = String(formData.get("startDate") ?? "");

  await createTournament({
    name,
    game,
    maxTeams,
    startDate,
  });

  revalidatePath("/");
  redirect("/");
}
