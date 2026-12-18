export default function TeamLoading() {
  return (
    <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="Завантаження команди">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="arena-card h-80 rounded-3xl" />
        <div className="arena-card lg:col-span-2 h-80 rounded-3xl" />
      </div>
    </div>
  );
}
