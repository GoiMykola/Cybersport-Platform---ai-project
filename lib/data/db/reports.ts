import type {
  CreateReportInput,
  ModerationReport,
  ReportStatus,
} from "@/lib/data/reports";
import { db } from "./client";

type ReportRow = {
  id: string;
  match_id: string;
  tournament_id: string;
  match_title: string;
  author: string;
  reason: string;
  description: string;
  status: string;
  organizer_note: string;
};

function toReport(row: ReportRow): ModerationReport {
  return {
    id: row.id,
    matchId: row.match_id,
    tournamentId: row.tournament_id,
    matchTitle: row.match_title,
    author: row.author,
    reason: row.reason,
    description: row.description,
    status: row.status as ReportStatus,
    organizerNote: row.organizer_note,
    createdAt: "",
  };
}

export async function listReports(): Promise<ModerationReport[]> {
  const { data, error } = await db()
    .from("reports")
    .select(
      "id, match_id, tournament_id, match_title, author, reason, description, status, organizer_note"
    );
  if (error) throw new Error(error.message);
  return ((data ?? []) as ReportRow[]).map(toReport);
}

export async function createReport(
  input: CreateReportInput
): Promise<ModerationReport> {
  const { data, error } = await db()
    .from("reports")
    .insert({
      match_id: input.matchId,
      tournament_id: input.tournamentId,
      match_title: input.matchTitle,
      author: input.author,
      reason: input.reason,
      description: input.description,
      status: "Нова",
      organizer_note: "",
    })
    .select(
      "id, match_id, tournament_id, match_title, author, reason, description, status, organizer_note"
    )
    .single();
  if (error) throw new Error(error.message);
  return toReport(data as ReportRow);
}

export async function resolveReport(
  reportId: string,
  status: "Розглянуто" | "Відхилено",
  organizerNote: string
): Promise<void> {
  const { error } = await db()
    .from("reports")
    .update({ status, organizer_note: organizerNote })
    .eq("id", reportId);
  if (error) throw new Error(error.message);
}
