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

// ЗАГЛУШКА: реалізація на кроці 13
export async function listReports(): Promise<ModerationReport[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function createReport(
  input: CreateReportInput
): Promise<ModerationReport> {
  return {
    id: "",
    matchId: input.matchId,
    tournamentId: input.tournamentId,
    matchTitle: input.matchTitle,
    author: input.author,
    reason: input.reason,
    description: input.description,
    status: "Нова",
    organizerNote: "",
    createdAt: "",
  };
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function resolveReport(
  reportId: string,
  status: "Розглянуто" | "Відхилено",
  organizerNote: string
): Promise<void> {
  void reportId;
  void status;
  void organizerNote;
}
