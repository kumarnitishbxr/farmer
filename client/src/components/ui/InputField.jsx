function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  helperText,
  required = false,
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400/70"
      />
      {helperText && <span className="mt-2 block text-xs text-slate-400">{helperText}</span>}
    </label>
  );
}

export default InputField;
