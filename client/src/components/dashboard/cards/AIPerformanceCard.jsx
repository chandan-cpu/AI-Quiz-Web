import { motion } from "framer-motion";
import { BrainCircuit, ThumbsUp, AlertTriangle, BookMarked, Gauge, Sparkles } from "lucide-react";

const Pill = ({ children, tone = "brand" }) => {
  const tones = {
    brand: "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300",
    warn: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    info: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
};

const AIPerformanceCard = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.45 }}
    className="glass relative overflow-hidden rounded-card border p-6 shadow-soft"
  >
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl brand-gradient shadow-glow">
        <BrainCircuit className="h-5 w-5 text-white" />
      </div>
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white">AI Performance Analysis</h3>
        <p className="text-xs text-slate-400">Personalized insight based on your recent quizzes</p>
      </div>
    </div>

    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <ThumbsUp className="h-3.5 w-3.5 text-emerald-500" /> Strengths
        </p>
        <div className="flex flex-wrap gap-1.5">
          {data.strengths.map((s) => (
            <Pill key={s} tone="brand">{s}</Pill>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-500" /> Weak Areas
        </p>
        <div className="flex flex-wrap gap-1.5">
          {data.weakAreas.map((s) => (
            <Pill key={s} tone="warn">{s}</Pill>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <BookMarked className="h-3.5 w-3.5 text-sky-500" /> Recommended Topics
        </p>
        <div className="flex flex-wrap gap-1.5">
          {data.recommendedTopics.map((s) => (
            <Pill key={s} tone="info">{s}</Pill>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Gauge className="h-3.5 w-3.5 text-brand-500" /> Learning Speed
          </p>
          <p className="text-sm font-bold text-slate-900 dark:text-white">{data.learningSpeed}</p>
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-slate-500 dark:text-slate-400">Confidence Score</p>
          <div className="flex items-center gap-2">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${data.confidenceScore}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full rounded-full brand-gradient"
              />
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">{data.confidenceScore}%</span>
          </div>
        </div>
      </div>
    </div>

    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -1 }}
      className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl brand-gradient py-3 text-sm font-semibold text-white shadow-glow sm:w-auto sm:px-6"
    >
      <Sparkles className="h-4 w-4" /> Generate Study Plan
    </motion.button>
  </motion.div>
);

export default AIPerformanceCard;
