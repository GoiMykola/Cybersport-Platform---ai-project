import type { CreateReportInput } from "@/lib/data/reports";
import { isValidUuid, type Checked } from "./tournaments";

export function checkCreateReport(
  formData: FormData
): Checked<CreateReportInput> {
  const matchId = String(formData.get("matchId") ?? "").trim();
  const tournamentId = String(formData.get("tournamentId") ?? "").trim();
  const matchTitle = String(formData.get("matchTitle") ?? "").trim();
  const author = String(formData.get("author") ?? "Гравець").trim();
  const reason = String(formData.get("reason") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  const fieldErrors: Record<string, string> = {};
  if (!isValidUuid(matchId)) {
    fieldErrors.matchId = "Невідомий ідентифікатор матчу.";
  }
  if (!isValidUuid(tournamentId)) {
    fieldErrors.tournamentId = "Невідомий ідентифікатор турніру.";
  }
  if (!reason || reason.length > 80) {
    fieldErrors.reason = "Оберіть причину скарги (до 80 символів).";
  }
  if (description.length < 3 || description.length > 500) {
    fieldErrors.description = "Опис порушення має містити від 3 до 500 символів.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      matchId,
      tournamentId,
      matchTitle: matchTitle || "Матч турніру",
      author: author.slice(0, 60) || "Гравець",
      reason,
      description,
    },
  };
}

export function checkResolveReport(formData: FormData): Checked<{
  reportId: string;
  status: "Розглянуто" | "Відхилено";
  organizerNote: string;
}> {
  const reportId = String(formData.get("reportId") ?? "").trim();
  const statusRaw = String(formData.get("status") ?? "").trim();
  const organizerNote = String(formData.get("organizerNote") ?? "").trim();

  const fieldErrors: Record<string, string> = {};
  if (!isValidUuid(reportId)) {
    fieldErrors.reportId = "Невідомий ідентифікатор скарги.";
  }
  if (statusRaw !== "Розглянуто" && statusRaw !== "Відхилено") {
    fieldErrors.status = "Статус розгляду має бути «Розглянуто» або «Відхилено».";
  }
  if (organizerNote.length > 300) {
    fieldErrors.organizerNote = "Примітка організатора — не довше 300 символів.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      reportId,
      status: statusRaw as "Розглянуто" | "Відхилено",
      organizerNote,
    },
  };
}
