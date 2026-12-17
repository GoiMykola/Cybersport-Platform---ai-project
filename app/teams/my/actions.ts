"use server";

import { revalidatePath } from "next/cache";
import { addTeamMember, removeTeamMember } from "@/lib/data/teams";

export async function addMemberAction(formData: FormData): Promise<void> {
  const nickname = String(formData.get("nickname") ?? "");
  const fullName = String(formData.get("fullName") ?? "");
  const group = String(formData.get("group") ?? "1П-24(А)");

  await addTeamMember(nickname, fullName, group);
  revalidatePath("/teams/my");
}

export async function removeMemberAction(formData: FormData): Promise<void> {
  const nickname = String(formData.get("nickname") ?? "");
  if (nickname) {
    await removeTeamMember(nickname);
  }
  revalidatePath("/teams/my");
}
