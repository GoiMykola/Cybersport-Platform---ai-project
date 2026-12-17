"use client";
// Оновлення сторінки, коли в таблиці бази щось змінилося (складна складова Supabase Realtime, тема-01).
// Використання на сторінці: <LiveRefresh table="matches" /> або <LiveRefresh table="tournaments" />.
// Браузер підписується від імені користувача, який увійшов, тому політики select діють і тут.
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function LiveRefresh({ table }: { table: string }) {
  const router = useRouter();
  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    );
    let active = true;
    let channel: ReturnType<typeof supabase.channel> | null = null;

    void supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session?.access_token) {
        supabase.realtime.setAuth(data.session.access_token);
      }
      channel = supabase
        .channel(`live-${table}`)
        .on("postgres_changes", { event: "*", schema: "public", table }, () => router.refresh())
        .subscribe();
    });

    return () => {
      active = false;
      if (channel) void supabase.removeChannel(channel);
    };
  }, [table, router]);
  return null;
}
