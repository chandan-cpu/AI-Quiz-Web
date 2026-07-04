import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarClock, ArrowRight } from "lucide-react";
import { upcomingQuizzes } from "../../../data/mockData";

const difficultyStyles = {
  Easy: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  Medium: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  Hard: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
};

const formatCountdown = (ms) => {
  if (ms <= 0) return "Live now";
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ${hours % 24}h`;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

const UpcomingQuizzes = () => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="glass rounded-card border p-5 shadow-soft"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
          <CalendarClock className="h-4 w-4" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Upcoming Quizzes</h3>
      </div>

      <div className="space-y-2.5">
        {upcomingQuizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 p-3.5 transition-colors hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/5"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{quiz.title}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${difficultyStyles[quiz.difficulty]}`}>
                  {quiz.difficulty}
                </span>
                <span className="font-mono text-xs text-slate-400">{formatCountdown(quiz.startsAt - now)}</span>
              </div>
            </div>
            <button className="flex shrink-0 items-center gap-1 rounded-xl brand-gradient px-3 py-1.5 text-xs font-semibold text-white shadow-glow">
              Join <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default UpcomingQuizzes;
