import { describe, expect, it } from "vitest";
import {
  applyTeamToTournament,
  createTournament,
  deleteTournament,
  getTournament,
  listApplications,
  updateTournament,
} from "@/lib/data/db/tournaments";
import { createTeam, deleteTeam } from "@/lib/data/db/teams";

describe("операції з даними в базі (tournaments і зв'язок M:N)", () => {
  it("створений запис читається назад: створений турнір знаходиться за id", async () => {
    const uniqueName = `тест-турнір-${Date.now()}`;
    const created = await createTournament({
      name: uniqueName,
      game: "CS2",
      maxTeams: 4,
      startDate: "25.10.2026",
    });

    try {
      const found = await getTournament(created.id);
      expect(found).not.toBeNull();
      expect(found?.name).toBe(uniqueName);
      expect(found?.status).toBe("Реєстрація");
    } finally {
      if (created.id) await deleteTournament(created.id);
    }
  });

  it("видалений запис не знаходиться: після видалення турніру getTournament повертає null", async () => {
    const created = await createTournament({
      name: `тест-видалення-${Date.now()}`,
      game: "Valorant",
      maxTeams: 8,
      startDate: "26.10.2026",
    });

    expect(await getTournament(created.id)).not.toBeNull();
    await deleteTournament(created.id);
    expect(await getTournament(created.id)).toBeNull();
  });

  it("обов'язкове поле не приймає порожнє значення: турнір із порожньою назвою відхиляється", async () => {
    await expect(
      createTournament({
        name: "   ",
        game: "CS2",
        maxTeams: 4,
        startDate: "27.10.2026",
      })
    ).rejects.toThrow();
  });

  it("оновлення змінює запис: updateTournament змінює статус турніру на «Триває»", async () => {
    const created = await createTournament({
      name: `тест-оновлення-${Date.now()}`,
      game: "Dota 2",
      maxTeams: 4,
      startDate: "28.10.2026",
    });

    try {
      const updated = await updateTournament(created.id, { status: "Триває" });
      expect(updated).not.toBeNull();
      expect(updated?.status).toBe("Триває");

      const reloaded = await getTournament(created.id);
      expect(reloaded?.status).toBe("Триває");
    } finally {
      if (created.id) await deleteTournament(created.id);
    }
  });

  it("зв'язок «багато до багатьох» створюється і читається: заявка команди зберігається в tournament_applications", async () => {
    const suffix = Date.now();
    const tournament = await createTournament({
      name: `тест-mn-турнір-${suffix}`,
      game: "CS2",
      maxTeams: 4,
      startDate: "29.10.2026",
    });
    const team = await createTeam({
      name: `тест-команда-${suffix}`,
      tag: "TST1",
      game: "CS2",
      captainNickname: "TestCap",
    });

    try {
      await applyTeamToTournament(tournament.id, team.id);
      const apps = await listApplications(tournament.id);
      const foundApp = apps.find((a) => a.teamName === team.name);
      expect(foundApp).toBeDefined();
      expect(foundApp?.teamTag).toBe("TST1");
      expect(foundApp?.status).toBe("Очікує");
    } finally {
      if (tournament.id) await deleteTournament(tournament.id);
      if (team.id) await deleteTeam(team.id);
    }
  });
});
