function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:bg-emerald-700/70",
    secondary:
      "bg-white/5 text-white hover:bg-white/10 border border-white/10 disabled:opacity-60",
    ghost:
      "bg-transparent text-slate-300 hover:bg-white/5 hover:text-white disabled:opacity-60",
  };

  return (
    <button
      type={type}
      className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
