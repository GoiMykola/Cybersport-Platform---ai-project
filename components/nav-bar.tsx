"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogInIcon,
  PlusIcon,
  ShieldAlertIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/ui/icons";

const NAV_ITEMS = [
  { href: "/", label: "Турніри", icon: TrophyIcon, exact: true },
  { href: "/tournaments/new", label: "Створити", icon: PlusIcon, exact: true },
  { href: "/teams/my", label: "Моя команда", icon: UsersIcon, exact: false },
  { href: "/moderation", label: "Модерація", icon: ShieldAlertIcon, exact: false },
] as const;

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090d]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:rounded-lg"
        >
          <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff3b5c] via-[#e11d48] to-[#f59e0b] p-[1px] shadow-[0_0_24px_-6px_rgba(255,59,92,0.7)] transition-transform group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#10111a] font-mono text-sm font-bold tracking-tight text-white">
              AC
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              Arena<span className="text-[#ff3b5c]">College</span>
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              Esports Arena
            </span>
          </span>
        </Link>

        <nav
          aria-label="Основна навігація"
          className="flex flex-wrap items-center gap-1.5"
        >
          {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
            const active = exact
              ? pathname === href
              : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#ff3b5c]/15 text-white ring-1 ring-[#ff3b5c]/45"
                    : "text-zinc-300 hover:bg-white/6 hover:text-white"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    active ? "text-[#ff3b5c]" : "text-zinc-400"
                  }`}
                />
                <span>{label}</span>
              </Link>
            );
          })}

          <Link
            href="/login"
            aria-current={pathname === "/login" ? "page" : undefined}
            className={`ml-1 inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
              pathname === "/login"
                ? "border-[#ff3b5c]/60 bg-[#ff3b5c]/15 text-white"
                : "border-white/15 bg-white/5 text-zinc-200 hover:border-white/25 hover:bg-white/10"
            }`}
          >
            <LogInIcon className="h-4 w-4 text-amber-400" />
            <span>Акаунт</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
