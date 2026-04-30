function StatusBadge({ label, tone = "success" }) {
  const tones = {
    success: "bg-emerald-500/15 text-emerald-300",
    warning: "bg-amber-500/15 text-amber-300",
    info: "bg-sky-500/15 text-sky-300",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {label}
    </span>
  );
}

export default StatusBadge;
