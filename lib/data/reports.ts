import { withMockMode } from "./mock-mode";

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

const reportsStore: ModerationReport[] = [
  {
    id: "rep-1",
    matchId: "2",
    tournamentId: "1",
    matchTitle: "Phoenix 3П vs Titans 1М (Півфінал 2)",
    author: "IhorGG (Капітан PH3P)",
    reason: "Спірний рахунок",
    description:
      "Капітан суперників надіслав рахунок 1:2, але третя карта завершилася на нашу користь 13:11. Просимо перевірити скриншот лобі.",
    status: "Нова",
    organizerNote: "",
    createdAt: "05.10.2026 · 17:12",
  },
  {
    id: "rep-2",
    matchId: "1",
    tournamentId: "1",
    matchTitle: "Cyber Wolves 1П vs Falcons 2К (Півфінал 1)",
    author: "ArtemK (Капітан FL2K)",
    reason: "Порушення правил назви чи складу",
    description:
      "Перевірити, чи всі гравці суперника зазначені в заявленому складі до старту турніру.",
    status: "Відхилено",
    organizerNote:
      "Склад команди CW1P перевірено — усі 5 нікнеймів збігаються із підтвердженою заявкою.",
    createdAt: "05.10.2026 · 15:40",
  },
];

export async function listReports(): Promise<ModerationReport[]> {
  return withMockMode([...reportsStore]);
}

export async function createReport(
  input: CreateReportInput
): Promise<ModerationReport> {
  const description = input.description.trim();
  if (!description) {
    throw new Error("Введіть опис порушення");
  }

  const created: ModerationReport = {
    id: `rep-${reportsStore.length + 1}`,
    matchId: input.matchId,
    tournamentId: input.tournamentId,
    matchTitle: input.matchTitle,
    author: input.author.trim() || "Гравець",
    reason: input.reason.trim() || "Спірний рахунок",
    description,
    status: "Нова",
    organizerNote: "",
    createdAt: "08.10.2026 · 12:00",
  };
  reportsStore.unshift(created);
  return created;
}

export async function resolveReport(
  reportId: string,
  status: "Розглянуто" | "Відхилено",
  organizerNote: string
): Promise<void> {
  const report = reportsStore.find((r) => r.id === reportId);
  if (!report) return;
  report.status = status;
  report.organizerNote =
    organizerNote.trim() ||
    (status === "Розглянуто"
      ? "Скаргу розглянуто організатором."
      : "Скаргу відхилено організатором.");
}
