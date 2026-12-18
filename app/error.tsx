"use client";

import { ErrorCard } from "@/components/ui/error-card";

export default function HomeError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ErrorCard
      title="Не вдалося завантажити список турнірів"
      description="Перевірте з'єднання з сервером і повторіть спробу."
      message={error.message}
      retry={retry}
      secondaryHref="/teams/my"
      secondaryLabel="Моя команда"
    />
  );
}
