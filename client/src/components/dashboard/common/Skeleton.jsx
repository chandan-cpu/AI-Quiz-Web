export const Skeleton = ({ className = "" }) => (
  <div className={`shimmer-bg animate-shimmer rounded-xl bg-slate-200/70 dark:bg-white/10 ${className}`} />
);

export const CardSkeleton = ({ height = "h-40" }) => (
  <div className={`glass rounded-card border p-5 shadow-soft ${height}`}>
    <Skeleton className="mb-3 h-4 w-1/3" />
    <Skeleton className="mb-2 h-8 w-1/2" />
    <Skeleton className="h-3 w-2/3" />
  </div>
);
