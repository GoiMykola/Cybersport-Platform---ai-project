"use client";

import Link from "next/link";

export default function HomeError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-rose-500/30 bg-rose-950/20 p-8 text-center space-y-4">
      <h1 className="text-xl font-bold text-white">
        Не вдалося завантажити список турнірів
      </h1>
      <p className="text-sm text-rose-200">
        Не вдалося завантажити список турнірів. Перевірте з&apos;єднання та
        повторіть спробу.
      </p>
      <p className="text-xs font-mono text-slate-400">{error.message}</p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
        >
          Спробувати ще раз
        </button>
        <Link
          href="/teams/my"
          className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors"
        >
          Моя команда
        </Link>
      </div>
    </div>
  );
}
