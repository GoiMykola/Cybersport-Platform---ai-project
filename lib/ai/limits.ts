// Ліміти споживання, таймаут і час життя кешу для функції на базі моделі (ПР 6).
// Значення читаються зі змінних середовища (з безпечними значеннями за замовчуванням),
// тому інтеграційні тести можуть задавати 0 через vi.stubEnv.

function readLimit(name: string, fallback: number): number {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value >= 0 ? value : fallback;
}

export function aiLimits(): { perUserPerHour: number; appPerDay: number } {
  return {
    perUserPerHour: readLimit("AI_USER_LIMIT_PER_HOUR", 10),
    appPerDay: readLimit("AI_APP_LIMIT_PER_DAY", 200),
  };
}

// Таймаут одного виклику моделі: 20 с (суттєво менше обмеження Vercel Hobby 300 с).
export const MODEL_TIMEOUT_MS = 20_000;

// Час життя запису кешу відповідей моделі: 24 години.
export const CACHE_TTL_SECONDS = 24 * 60 * 60;
