export default function MatchLoading() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-3">
        <p className="text-sm font-medium text-emerald-300">
          Завантаження даних матчу…
        </p>
        <div className="h-7 w-72 rounded-lg bg-slate-800 animate-pulse" />
        <div className="grid gap-4 sm:grid-cols-3 pt-2">
          <div className="h-24 rounded-xl bg-slate-800/70 animate-pulse" />
          <div className="h-24 rounded-xl bg-slate-800/70 animate-pulse" />
          <div className="h-24 rounded-xl bg-slate-800/70 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
