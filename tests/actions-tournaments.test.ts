import { describe, expect, it } from "vitest";
import { createTournamentAction } from "@/app/tournaments/new/actions";
import * as tournamentDetailActions from "@/app/tournaments/[id]/actions";
import { getTournament } from "@/lib/data/db/tournaments";
import { submit } from "./helpers/submit";
import { signInAs } from "./helpers/users";

const getDeleteAction = () =>
  (tournamentDetailActions as Record<string, unknown>).deleteTournamentAction;

describe("точки доступу: турніри", () => {
  it("успішний виклик: організатор створює турнір і він є в базі", async () => {
    const name = `тест-точка-${Date.now()}`;
    const result = await submit(createTournamentAction, {
      name,
      game: "CS2",
      maxTeams: "4",
      startDate: "15.11.2026",
    });

    expect(result.status).toBe(201);
    expect(result.id).toBeTruthy();

    try {
      const saved = await getTournament(result.id ?? "");
      expect(saved).not.toBeNull();
      expect(saved?.name).toBe(name);
    } finally {
      if (result.id) {
        await submit(getDeleteAction(), { id: result.id });
      }
    }
  });

  it("невалідні дані: порожня назва турніру повз форму відхиляється з кодом 400", async () => {
    const result = await submit(createTournamentAction, {
      name: "   ",
      game: "CS2",
      maxTeams: "4",
      startDate: "15.11.2026",
    });

    expect(result.status).toBe(400);
    expect(result.fieldErrors?.name).toBeTruthy();
  });

  it("чужий запис: акаунт Б не бачить і не видаляє турнір акаунта А", async () => {
    const created = await submit(createTournamentAction, {
      name: `тест-чужий-${Date.now()}`,
      game: "Valorant",
      maxTeams: "8",
      startDate: "20.11.2026",
    });
    expect(created.status).toBe(201);
    const id = created.id ?? "";

    try {
      await signInAs("B");
      expect(await getTournament(id)).toBeNull();
      const delByB = await submit(getDeleteAction(), { id });
      expect(delByB.status).toBe(404);
    } finally {
      await signInAs("A");
      if (id) {
        await submit(getDeleteAction(), { id });
      }
    }
  });

  it("невалідний формат id: видалення турніру з некоректним UUID відхиляється з кодом 400", async () => {
    const result = await submit(getDeleteAction(), { id: "not-a-valid-uuid" });
    expect(result.status).toBe(400);
  });
});
