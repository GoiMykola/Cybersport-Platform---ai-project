"use client";

import Link from "next/link";
import { ShieldAlertIcon } from "@/components/ui/icons";

export function ErrorCard({
  title,
  description,
  message,
  retry,
  secondaryHref = "/",
  secondaryLabel = "На головну",
}: {
  title: string;
  description: string;
  message: string;
  retry: () => void;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="arena-card mx-auto max-w-xl rounded-3xl border-rose-500/35 p-8 text-center space-y-4">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-[#ff3b5c]">
        <ShieldAlertIcon className="h-7 w-7" />
      </div>
      <h1 className="font-display text-xl font-bold text-white">{title}</h1>
      <p className="text-sm text-rose-200/90">{description}</p>
      <p className="rounded-xl border border-white/8 bg-[#0d0e15] px-3 py-2 font-mono text-xs text-zinc-400">
        {message}
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => retry()}
          className="btn-crimson min-h-[42px] rounded-xl px-5 py-2 text-sm font-semibold"
        >
          Спробувати ще раз
        </button>
        <Link
          href={secondaryHref}
          className="btn-secondary inline-flex min-h-[42px] items-center rounded-xl px-4 py-2 text-sm font-semibold"
        >
          {secondaryLabel}
        </Link>
      </div>
    </div>
  );
}
