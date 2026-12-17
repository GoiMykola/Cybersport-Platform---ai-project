"use server";

import { revalidatePath } from "next/cache";
import {
  updateApplicationStatus,
  type ApplicationStatus,
} from "@/lib/data/tournaments";

export async function updateApplicationAction(formData: FormData): Promise<void> {
  const applicationId = String(formData.get("applicationId") ?? "");
  const tournamentId = String(formData.get("tournamentId") ?? "");
  const statusRaw = String(formData.get("status") ?? "Підтверджено");
  const status: ApplicationStatus =
    statusRaw === "Відхилено" ? "Відхилено" : "Підтверджено";

  if (applicationId) {
    await updateApplicationStatus(applicationId, status);
  }
  revalidatePath(`/tournaments/${tournamentId}`);
  revalidatePath("/");
}
