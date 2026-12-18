"use client";

import { ErrorCard } from "@/components/ui/error-card";

export default function TournamentError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ErrorCard
      title="Не вдалося завантажити сторінку турніру"
      description="Дані турніру, сітки або заявок тимчасово недоступні."
      message={error.message}
      retry={retry}
      secondaryHref="/"
      secondaryLabel="До списку турнірів"
    />
  );
}
