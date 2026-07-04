import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { leaderboard } from "../../../data/mockData";

const rankBadge = (rank) => {
  if (rank === 1) return { emoji: "🥇", ring: "ring-2 ring-amber-400", text: "text-amber-500" };
  if (rank === 2) return { emoji: "🥈", ring: "ring-2 ring-slate-300", text: "text-slate-400" };
  if (rank === 3) return { emoji: "🥉", ring: "ring-2 ring-orange-400", text: "text-orange-500" };
  return null;
};

const Leaderboard = () => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.45 }}
    className="glass rounded-card border p-5 shadow-soft"
  >
    <div className="mb-4 flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white">
        <Trophy className="h-4 w-4" />
      </div>
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">Top 10 Students</h3>
    </div>

    <div className="scrollbar-thin max-h-[420px] overflow-y-auto">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 z-10 bg-white/80 backdrop-blur dark:bg-[#171522]/90">
          <tr className="text-xs text-slate-400">
            <th className="pb-2 font-semibold">Rank</th>
            <th className="pb-2 font-semibold">Student</th>
            <th className="pb-2 font-semibold">XP</th>
            <th className="pb-2 font-semibold">Accuracy</th>
            <th className="pb-2 font-semibold">Badges</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.map((student) => {
            const badge = rankBadge(student.rank);
            return (
              <tr
                key={student.rank}
                className={`border-t border-slate-100 transition-colors hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/5 ${
                  student.isCurrentUser ? "bg-brand-50/60 dark:bg-brand-500/10" : ""
                }`}
              >
                <td className="py-2.5 font-bold">
                  {badge ? (
                    <span className={badge.text}>{badge.emoji}</span>
                  ) : (
                    <span className="text-slate-400">#{student.rank}</span>
                  )}
                </td>
                <td className="py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full brand-gradient text-xs font-bold text-white ${
                        badge?.ring || ""
                      }`}
                    >
                      {student.avatar}
                    </div>
                    <span className="font-medium text-slate-800 dark:text-slate-100">
                      {student.name}
                      {student.isCurrentUser && (
                        <span className="ml-1.5 rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">
                          You
                        </span>
                      )}
                    </span>
                  </div>
                </td>
                <td className="py-2.5 font-semibold text-slate-700 dark:text-slate-200">
                  {student.xp.toLocaleString()}
                </td>
                <td className="py-2.5 text-slate-500 dark:text-slate-400">{student.accuracy}%</td>
                <td className="py-2.5">
                  <div className="flex gap-1 text-base">
                    {student.badges.map((b, i) => (
                      <span key={i}>{b}</span>
                    ))}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </motion.div>
);

export default Leaderboard;
