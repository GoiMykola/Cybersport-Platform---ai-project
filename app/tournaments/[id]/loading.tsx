export default function TournamentLoading() {
  return (
    <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="Завантаження турніру">
      <div className="arena-card h-48 rounded-3xl" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="arena-card h-60 rounded-2xl" />
        <div className="arena-card h-60 rounded-2xl" />
      </div>
      <div className="arena-card h-56 rounded-3xl" />
    </div>
  );
}
