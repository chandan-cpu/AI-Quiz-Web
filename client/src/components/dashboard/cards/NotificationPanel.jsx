import { motion } from "framer-motion";
import { Award, BellRing, FileBarChart2, TrendingUp, Bell } from "lucide-react";

const typeMeta = {
  achievement: { icon: Award, color: "#eda100" },
  reminder: { icon: BellRing, color: "#2a78d6" },
  report: { icon: FileBarChart2, color: "#1baf7a" },
  difficulty: { icon: TrendingUp, color: "#e34948" },
};

const NotificationPanel = ({ notifications }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.45 }}
    className="glass rounded-card border p-5 shadow-soft"
  >
    <div className="mb-4 flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
        <Bell className="h-4 w-4" />
      </div>
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">Notifications</h3>
    </div>

    <div className="space-y-1">
      {notifications.map((n) => {
        const meta = typeMeta[n.type] || typeMeta.reminder;
        const Icon = meta.icon;
        return (
          <div
            key={n.id}
            className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-slate-50 dark:hover:bg-white/5"
          >
            <div
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
              style={{ background: `${meta.color}22`, color: meta.color }}
            >
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{n.title}</p>
              <p className="truncate text-xs text-slate-400">{n.message}</p>
            </div>
            <span className="shrink-0 text-[11px] text-slate-400">{n.time}</span>
          </div>
        );
      })}
    </div>
  </motion.div>
);

export default NotificationPanel;
