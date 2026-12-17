import { describe, expect, it } from "vitest";
import { createTournament, listTournaments } from "@/lib/data/tournaments";
import { addTeamMember } from "@/lib/data/teams";
import { submitMatchScore } from "@/lib/data/matches";
import { createReport } from "@/lib/data/reports";

describe("критерії приймання MVP (тема-01)", () => {
  it("після створення турнір з'являється у списку зі статусом «Реєстрація»", async () => {
    const uniqueName = "Весняний кубок тест-Ф1";
    await createTournament({
      name: uniqueName,
      game: "CS2",
      maxTeams: 4,
      startDate: "20.10.2026",
    });

    const tournaments = await listTournaments();
    const created = tournaments.find((t) => t.name === uniqueName);
    expect(created).toBeDefined();
    expect(created?.status).toBe("Реєстрація");
  });

  it("порожня назва турніру не створює запис", async () => {
    await expect(
      createTournament({
        name: "   ",
        game: "CS2",
        maxTeams: 4,
        startDate: "20.10.2026",
      })
    ).rejects.toThrow();
  });

  it("додавання шостого гравця у повний склад із 5 гравців відхиляється", async () => {
    await expect(
      addTeamMember("ExtraPlayer6", "Іван Тестовий", "1П-24(А)")
    ).rejects.toThrow();
  });

  it("нічийний або від'ємний рахунок матчу відхиляється", async () => {
    await expect(submitMatchScore("2", 1, 1, "IhorGG")).rejects.toThrow();
  });

  it("порожній опис скарги не створює запис", async () => {
    await expect(
      createReport({
        matchId: "2",
        tournamentId: "1",
        matchTitle: "Phoenix 3П vs Titans 1М",
        author: "IhorGG",
        reason: "Спірний рахунок",
        description: "   ",
      })
    ).rejects.toThrow();
  });
});
