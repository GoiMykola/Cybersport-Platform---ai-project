"use client";

import { ErrorCard } from "@/components/ui/error-card";

export default function TeamError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ErrorCard
      title="Не вдалося завантажити дані команди"
      description="Перевірте з'єднання та повторіть спробу."
      message={error.message}
      retry={retry}
    />
  );
}
