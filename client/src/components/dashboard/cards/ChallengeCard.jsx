import { motion } from "framer-motion";
import { Sparkles, Clock, Gauge, Gem, ArrowRight } from "lucide-react";

const ChallengeCard = ({ challenge }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.45 }}
    className="relative overflow-hidden rounded-card p-6 shadow-glow sm:p-8"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-[#6C3EF4] via-[#8B5CF6] to-[#a78bfa]" />
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-20 -right-20 h-56 w-56 rounded-full border border-white/10"
    />
    <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
          <Sparkles className="h-3.5 w-3.5" /> Today's AI Challenge
        </span>
        <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">{challenge.title}</h3>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/85">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" /> {challenge.estimatedTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Gauge className="h-4 w-4" /> {challenge.difficulty}
          </span>
          <span className="flex items-center gap-1.5">
            <Gem className="h-4 w-4" /> +{challenge.rewardXp} XP
          </span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-lg"
      >
        Start Challenge <ArrowRight className="h-4 w-4" />
      </motion.button>
    </div>
  </motion.div>
);

export default ChallengeCard;
