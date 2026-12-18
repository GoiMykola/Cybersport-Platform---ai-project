"use client";

import { ErrorCard } from "@/components/ui/error-card";

export default function ModerationError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ErrorCard
      title="Не вдалося завантажити панель модерації"
      description="Список скарг тимчасово недоступний. Повторіть спробу."
      message={error.message}
      retry={retry}
    />
  );
}
