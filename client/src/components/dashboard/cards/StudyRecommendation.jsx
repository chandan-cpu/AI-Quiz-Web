import { motion } from "framer-motion";
import { Code2, Atom, Server, Database, ListTree, Binary, Clock } from "lucide-react";

const topicIcons = {
  JavaScript: Code2,
  React: Atom,
  "Node.js": Server,
  MongoDB: Database,
  "Data Structures": ListTree,
  Algorithms: Binary,
};

const difficultyStyles = {
  Easy: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  Medium: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  Hard: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
};

const StudyRecommendation = ({ item, index = 0 }) => {
  const Icon = topicIcons[item.topic] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -3 }}
      className="glass rounded-card border p-5 shadow-soft transition-shadow hover:shadow-soft-lg"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl brand-gradient text-white">
          <Icon className="h-5 w-5" />
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${difficultyStyles[item.difficulty]}`}>
          {item.difficulty}
        </span>
      </div>

      <h4 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{item.topic}</h4>

      <div className="mt-3">
        <div className="mb-1 flex justify-between text-xs text-slate-400">
          <span>Progress</span>
          <span>{item.progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${item.progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="h-full rounded-full brand-gradient"
          />
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
        <Clock className="h-3.5 w-3.5" /> Est. {item.time} remaining
      </p>
    </motion.div>
  );
};

export default StudyRecommendation;
