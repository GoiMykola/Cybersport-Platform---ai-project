import type { Checked } from "./tournaments";

export function checkAddMember(formData: FormData): Checked<{
  nickname: string;
  fullName: string;
  group: string;
}> {
  const nickname = String(formData.get("nickname") ?? "").trim();
  const fullName = String(formData.get("fullName") ?? "").trim();
  const group = String(formData.get("group") ?? "1П-24(А)").trim();

  const fieldErrors: Record<string, string> = {};
  if (nickname.length < 2 || nickname.length > 30) {
    fieldErrors.nickname = "Нікнейм гравця — від 2 до 30 символів.";
  }
  if (fullName.length > 80) {
    fieldErrors.fullName = "ПІБ гравця — не довше 80 символів.";
  }
  if (group.length > 20) {
    fieldErrors.group = "Назва групи — не довше 20 символів.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    value: {
      nickname,
      fullName: fullName || nickname,
      group: group || "1П-24(А)",
    },
  };
}
