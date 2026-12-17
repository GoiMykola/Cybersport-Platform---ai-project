export default function TournamentLoading() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-3">
        <p className="text-sm font-medium text-emerald-300">
          Завантаження турнірної сітки та заявок…
        </p>
        <div className="h-7 w-80 rounded-lg bg-slate-800 animate-pulse" />
        <div className="h-4 w-96 rounded bg-slate-800/80 animate-pulse" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-44 rounded-2xl border border-slate-800 bg-slate-900/60 animate-pulse" />
        <div className="h-44 rounded-2xl border border-slate-800 bg-slate-900/60 animate-pulse" />
      </div>
    </div>
  );
}
