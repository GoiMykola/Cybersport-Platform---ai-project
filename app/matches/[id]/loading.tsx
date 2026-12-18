export default function MatchLoading() {
  return (
    <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="Завантаження матчу">
      <div className="arena-card h-56 rounded-3xl" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="arena-card h-72 rounded-3xl" />
        <div className="arena-card h-72 rounded-3xl" />
      </div>
    </div>
  );
}
