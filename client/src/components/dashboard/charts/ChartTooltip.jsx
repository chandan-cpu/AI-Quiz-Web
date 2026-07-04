const ChartTooltip = ({ active, payload, label, unit = "" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl border px-3 py-2 text-xs shadow-soft-lg">
      {label && <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">{label}</p>}
      {payload.map((entry) => (
        <p key={entry.dataKey || entry.name} className="flex items-center gap-1.5 text-slate-500 dark:text-slate-300">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: entry.color || entry.fill }} />
          {entry.name}: <span className="font-semibold text-slate-800 dark:text-white">{entry.value}{unit}</span>
        </p>
      ))}
    </div>
  );
};

export default ChartTooltip;
