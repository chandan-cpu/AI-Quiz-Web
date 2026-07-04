import { motion } from "framer-motion";
import { Gauge, Sparkles, ArrowRight } from "lucide-react";

const levelColors = {
  Easy: "#1baf7a",
  Medium: "#eda100",
  Hard: "#e34948",
};

const DifficultyCard = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.45 }}
    className="glass relative overflow-hidden rounded-card border p-6 shadow-soft"
  >
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-sm">
        <Gauge className="h-5 w-5 text-white" />
      </div>
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white">Adaptive Difficulty</h3>
        <p className="text-xs text-slate-400">Current level: {data.current}</p>
      </div>
    </div>

    <div className="mb-6">
      <div className="mb-2 flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        {data.levels.map((lvl) => (
          <span key={lvl} className={lvl === data.current ? "text-slate-900 dark:text-white" : ""}>
            {lvl}
          </span>
        ))}
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${((data.currentIndex + 1) / data.levels.length) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, #1baf7a, ${levelColors[data.current]})` }}
        />
        <div className="absolute inset-0 flex justify-between px-0.5">
          {data.levels.map((lvl, i) => (
            <span
              key={lvl}
              className="mt-[-2px] h-3.5 w-3.5 rounded-full border-2 border-white shadow"
              style={{
                background: i <= data.currentIndex ? levelColors[lvl] : "#e2e8f0",
                marginLeft: i === 0 ? 0 : "auto",
              }}
            />
          ))}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p className="text-xs font-semibold text-slate-400">Recent Performance</p>
        <p className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">{data.recentPerformance}%</p>
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-400">Next Difficulty Prediction</p>
        <p className="mt-1 flex items-center gap-1.5 text-xl font-extrabold text-slate-900 dark:text-white">
          {data.nextPrediction}
          <span className="text-xs font-semibold text-emerald-500">{data.nextPredictionConfidence}%</span>
        </p>
      </div>
    </div>

    <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-brand-50 p-4 text-sm text-brand-800 dark:bg-brand-500/10 dark:text-brand-200">
      <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
      <p>{data.aiRecommendation}</p>
    </div>

    <button className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:gap-2.5 transition-all dark:text-brand-400">
      View detailed analysis <ArrowRight className="h-4 w-4" />
    </button>
  </motion.div>
);

export default DifficultyCard;
