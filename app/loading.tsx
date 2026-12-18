export default function HomeLoading() {
  return (
    <div className="space-y-10 animate-pulse" aria-busy="true" aria-label="Завантаження турнірів">
      <div className="arena-card h-64 rounded-3xl" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className="arena-card h-72 rounded-2xl" />
        <div className="arena-card h-72 rounded-2xl" />
        <div className="arena-card h-72 rounded-2xl" />
      </div>
    </div>
  );
}
