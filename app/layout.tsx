import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ArenaCollege — Турнірна платформа для кіберспорту",
  description:
    "Проведення кіберспортивних турнірів між студентськими командами коледжу з оновленням сітки в реальному часі.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans">
        <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white hover:text-emerald-400 transition-colors"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-sm font-mono text-emerald-400">
                AC
              </span>
              <span>ArenaCollege</span>
            </Link>

            <nav
              aria-label="Основна навігація"
              className="flex flex-wrap items-center gap-2 text-sm font-medium"
            >
              <Link
                href="/"
                className="rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                Головна
              </Link>
              <Link
                href="/tournaments/new"
                className="rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                Створення турніру
              </Link>
              <Link
                href="/teams/my"
                className="rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                Моя команда
              </Link>
              <Link
                href="/moderation"
                className="rounded-lg px-3 py-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                Панель модерації
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <footer className="p-4 text-center text-xs text-gray-500">Версія ПР 7 · 2026</footer>

        <footer className="border-t border-slate-800 bg-slate-950 py-5 text-xs text-slate-400">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
            <span>
              ArenaCollege · Тема 01: Турнірна платформа для кіберспорту (Каркас MVP)
            </span>
            <span className="font-mono text-slate-500">
              Статичні демонстраційні дані · Next.js App Router
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
