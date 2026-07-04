import { motion } from "framer-motion";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import {
  ClipboardCheck,
  Gauge,
  Target,
  SlidersHorizontal,
  Clock,
  Zap,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import CountUp from "../common/CountUp";

const icons = { ClipboardCheck, Gauge, Target, SlidersHorizontal, Clock, Zap };

const parseValue = (value) => {
  const match = String(value).match(/^-?\d+(\.\d+)?/);
  return match ? parseFloat(match[0]) : null;
};

const StatCard = ({ stat, index = 0 }) => {
  const Icon = icons[stat.icon] || Gauge;
  const isPositive = stat.delta >= 0;
  const numericValue = parseValue(stat.value);
  const suffix = String(stat.value).replace(/^-?\d+(\.\d+)?/, "");
  const sparkData = stat.trend.map((v, i) => ({ i, v }));
  const gradientId = `stat-grad-${stat.id}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass group relative overflow-hidden rounded-card border p-5 shadow-soft transition-shadow hover:shadow-soft-lg"
    >
      <div
        className="absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-35"
        style={{ background: `linear-gradient(135deg, ${stat.gradient[0]}, ${stat.gradient[1]})` }}
      />

      <div className="relative flex items-start justify-between">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-2xl shadow-sm"
          style={{ background: `linear-gradient(135deg, ${stat.gradient[0]}, ${stat.gradient[1]})` }}
        >
          <Icon className="h-5 w-5 text-white" />
        </div>

        <span
          className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${
            isPositive
              ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
              : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
          }`}
        >
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {Math.abs(stat.delta)}%
        </span>
      </div>

      <p className="relative mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
        {numericValue !== null ? <CountUp value={numericValue} suffix={suffix} /> : stat.value}
      </p>
      <p className="relative mt-0.5 text-sm text-slate-400">{stat.label}</p>

      <div className="relative -mx-1 mt-3 h-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={stat.gradient[0]} stopOpacity={0.35} />
                <stop offset="100%" stopColor={stat.gradient[0]} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={stat.gradient[0]}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              isAnimationActive
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default StatCard;
