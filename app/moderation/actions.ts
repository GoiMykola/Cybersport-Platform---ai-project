"use server";

import { revalidatePath } from "next/cache";
import { resolveReport } from "@/lib/data/reports";

export async function resolveReportAction(formData: FormData): Promise<void> {
  const reportId = String(formData.get("reportId") ?? "");
  const statusRaw = String(formData.get("status") ?? "Розглянуто");
  const status: "Розглянуто" | "Відхилено" =
    statusRaw === "Відхилено" ? "Відхилено" : "Розглянуто";
  const organizerNote = String(formData.get("organizerNote") ?? "");

  if (reportId) {
    await resolveReport(reportId, status, organizerNote);
  }
  revalidatePath("/moderation");
  revalidatePath("/");
}
