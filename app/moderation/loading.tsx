export default function ModerationLoading() {
  return (
    <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="Завантаження модерації">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="arena-card h-24 rounded-2xl" />
        <div className="arena-card h-24 rounded-2xl" />
        <div className="arena-card h-24 rounded-2xl" />
        <div className="arena-card h-24 rounded-2xl" />
      </div>
      <div className="arena-card h-48 rounded-3xl" />
    </div>
  );
}
