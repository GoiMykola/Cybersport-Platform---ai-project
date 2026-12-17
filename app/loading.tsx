export default function HomeLoading() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 space-y-3">
        <p className="text-sm font-medium text-emerald-300">
          Завантаження списку турнірів…
        </p>
        <div className="h-7 w-72 rounded-lg bg-slate-800 animate-pulse" />
        <div className="h-4 w-full max-w-xl rounded bg-slate-800/80 animate-pulse" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4"
          >
            <div className="flex justify-between">
              <div className="h-5 w-16 rounded bg-slate-800 animate-pulse" />
              <div className="h-5 w-20 rounded-full bg-slate-800 animate-pulse" />
            </div>
            <div className="h-6 w-4/5 rounded bg-slate-800 animate-pulse" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-slate-800/70 animate-pulse" />
              <div className="h-3.5 w-3/4 rounded bg-slate-800/70 animate-pulse" />
              <div className="h-3.5 w-2/3 rounded bg-slate-800/70 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
