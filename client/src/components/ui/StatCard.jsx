function StatCard({ label, value, change, accent = "emerald" }) {
  const accentMap = {
    emerald: "from-emerald-500/20 text-emerald-300",
    amber: "from-amber-500/20 text-amber-300",
    sky: "from-sky-500/20 text-sky-300",
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <h3 className="text-3xl font-semibold text-white">{value}</h3>
        <span
          className={`rounded-full bg-gradient-to-r px-3 py-1 text-xs font-medium ${accentMap[accent]}`}
        >
          {change}
        </span>
      </div>
    </div>
  );
}

export default StatCard;
