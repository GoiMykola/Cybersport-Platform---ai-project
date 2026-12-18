import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Rubik } from "next/font/google";
import { NavBar } from "@/components/nav-bar";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ArenaCollege — Кіберспортивна турнірна платформа",
  description:
    "Проведення кіберспортивних турнірів між студентськими командами коледжу з оновленням сітки в реальному часі та ШІ-аналітикою.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${manrope.variable} ${rubik.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-[#f4f4f7]">
        <NavBar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>

        <footer className="border-t border-white/10 bg-[#09090d]/90 py-6 text-xs text-zinc-400">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#ff3b5c]" />
              <span className="font-medium text-zinc-300">
                ArenaCollege · Кіберспортивна арена коледжу
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-zinc-500">
              <span>Next.js · Supabase Realtime · Gemini AI</span>
              <span className="text-zinc-400">Версія ПР 7 · 2026</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
