import { motion } from "framer-motion";
import { Flame, Trophy, Zap, Gauge, Bot, Sparkles } from "lucide-react";
import CountUp from "../common/CountUp";

const HeroStat = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-2.5 rounded-2xl bg-white/10 px-3.5 py-2.5 backdrop-blur-sm">
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
      <Icon className="h-4 w-4 text-white" />
    </div>
    <div className="min-w-0">
      <p className="text-[11px] leading-tight text-white/70">{label}</p>
      <p className="truncate text-sm font-bold leading-tight text-white">{value}</p>
    </div>
  </div>
);

const AIRobot = () => (
  <motion.div
    animate={{ y: [0, -14, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    className="relative hidden shrink-0 lg:block"
  >
    <svg width="168" height="168" viewBox="0 0 168 168" fill="none" className="drop-shadow-2xl">
      <circle cx="84" cy="84" r="82" fill="url(#robotGlow)" opacity="0.25" />
      <rect x="46" y="52" width="76" height="66" rx="20" fill="white" fillOpacity="0.16" stroke="white" strokeOpacity="0.5" strokeWidth="2" />
      <circle cx="70" cy="82" r="8" fill="white" />
      <circle cx="98" cy="82" r="8" fill="white" />
      <rect x="66" y="100" width="36" height="6" rx="3" fill="white" fillOpacity="0.7" />
      <rect x="78" y="30" width="12" height="24" rx="6" fill="white" fillOpacity="0.6" />
      <circle cx="84" cy="24" r="7" fill="white" />
      <rect x="30" y="70" width="12" height="30" rx="6" fill="white" fillOpacity="0.5" />
      <rect x="126" y="70" width="12" height="30" rx="6" fill="white" fillOpacity="0.5" />
      <defs>
        <radialGradient id="robotGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(84 84) rotate(90) scale(82)">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
    <motion.div
      animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2.4, repeat: Infinity }}
      className="absolute -top-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-lg"
    >
      <Sparkles className="h-4 w-4 text-brand-600" />
    </motion.div>
  </motion.div>
);

const HeroCard = ({ learner, userName }) => {
  const progress = learner.overallProgress;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-card p-6 shadow-glow sm:p-8"
    >
      <div className="brand-gradient absolute inset-0" />
      <div className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex flex-col justify-between gap-8 lg:flex-row">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
            Welcome back, {userName} 👋
          </h1>
          <p className="mt-1.5 text-sm text-white/75 sm:text-base">
            Ready to improve your skills today?
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            <HeroStat icon={Gauge} label="AI Skill Level" value={learner.aiSkillLevel} />
            <HeroStat icon={Zap} label="XP Points" value={learner.xp.toLocaleString()} />
            <HeroStat icon={Trophy} label="Global Rank" value={`#${learner.globalRank}`} />
            <HeroStat icon={Flame} label="Daily Streak" value={`${learner.dailyStreak} days`} />
            <HeroStat icon={Bot} label="Adaptive Difficulty" value={learner.currentDifficulty} />
          </div>

          <div className="mt-7">
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-white/80">
              <span>Overall Learning Progress</span>
              <span>
                <CountUp value={progress} suffix="%" />
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                className="h-full rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.6)]"
              />
            </div>
          </div>
        </div>

        <AIRobot />
      </div>
    </motion.div>
  );
};

export default HeroCard;
