export default function ModerationLoading() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-3">
        <p className="text-sm font-medium text-amber-300">
          Завантаження списку скарг…
        </p>
        <div className="h-7 w-60 rounded-lg bg-slate-800 animate-pulse" />
        <div className="space-y-3 pt-2">
          <div className="h-32 rounded-2xl bg-slate-800/70 animate-pulse" />
          <div className="h-32 rounded-2xl bg-slate-800/70 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
