function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow && (
          <p className="text-sm uppercase tracking-[0.28em] text-emerald-400/80">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-2 text-3xl font-semibold text-white">{title}</h2>
        {description && <p className="mt-3 max-w-3xl text-slate-400">{description}</p>}
      </div>
      {actions && <div className="flex gap-3">{actions}</div>}
    </div>
  );
}

export default PageHeader;
