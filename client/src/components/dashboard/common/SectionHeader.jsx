const SectionHeader = ({ title, subtitle, action }) => (
  <div className="mb-4 flex items-end justify-between gap-3">
    <div>
      <h2 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">{title}</h2>
      {subtitle && <p className="mt-0.5 text-sm text-slate-400">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default SectionHeader;
