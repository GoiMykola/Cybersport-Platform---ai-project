"use client";

import { ErrorCard } from "@/components/ui/error-card";

export default function MatchError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ErrorCard
      title="Не вдалося завантажити табло матчу"
      description="Спробуйте оновити сторінку або повернутися до турнірів."
      message={error.message}
      retry={retry}
    />
  );
}
