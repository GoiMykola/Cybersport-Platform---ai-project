export type ReportStatus = "Нова" | "Розглянуто" | "Відхилено";

export type ModerationReport = {
  id: string;
  matchId: string;
  tournamentId: string;
  matchTitle: string;
  author: string;
  reason: string;
  description: string;
  status: ReportStatus;
  organizerNote: string;
  createdAt: string;
};

export type CreateReportInput = {
  matchId: string;
  tournamentId: string;
  matchTitle: string;
  author: string;
  reason: string;
  description: string;
};

export { listReports, createReport, resolveReport } from "./db/reports";
