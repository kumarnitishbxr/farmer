function LoadingSpinner({ label = "Loading data..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 text-slate-400">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-400/20 border-t-emerald-400" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export default LoadingSpinner;
