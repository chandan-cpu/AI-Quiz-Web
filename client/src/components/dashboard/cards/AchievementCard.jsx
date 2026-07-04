import { motion } from "framer-motion";
import { Crown, Star, Rocket, Flame, CalendarCheck, Trophy, Lock } from "lucide-react";

const icons = { Crown, Star, Rocket, Flame, CalendarCheck, Trophy };

const AchievementCard = ({ achievement, index = 0 }) => {
  const Icon = icons[achievement.icon] || Trophy;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`glass relative overflow-hidden rounded-card border p-5 text-center shadow-soft transition-shadow hover:shadow-soft-lg ${
        !achievement.unlocked ? "opacity-60 grayscale" : ""
      }`}
    >
      <div
        className="absolute -top-10 -right-10 h-24 w-24 rounded-full opacity-25 blur-2xl"
        style={{ background: `linear-gradient(135deg, ${achievement.gradient[0]}, ${achievement.gradient[1]})` }}
      />
      <div
        className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm"
        style={{ background: `linear-gradient(135deg, ${achievement.gradient[0]}, ${achievement.gradient[1]})` }}
      >
        {achievement.unlocked ? <Icon className="h-7 w-7 text-white" /> : <Lock className="h-6 w-6 text-white" />}
      </div>
      <h4 className="relative mt-3 text-sm font-bold text-slate-900 dark:text-white">{achievement.title}</h4>
      <p className="relative mt-1 text-xs text-slate-400">{achievement.description}</p>
      {!achievement.unlocked && (
        <span className="relative mt-2 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-400">
          Locked
        </span>
      )}
    </motion.div>
  );
};

export default AchievementCard;
