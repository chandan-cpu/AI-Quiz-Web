import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Construction } from "lucide-react";
import { getCurrentUser } from "../api/authApi";

import DashboardLayout from "./dashboard/layout/DashboardLayout";
import HeroCard from "./dashboard/cards/HeroCard";
import StatCard from "./dashboard/cards/StatCard";
import AIPerformanceCard from "./dashboard/cards/AIPerformanceCard";
import DifficultyCard from "./dashboard/cards/DifficultyCard";
import PerformanceChart from "./dashboard/charts/PerformanceChart";
import QuizTable from "./dashboard/tables/QuizTable";
import Leaderboard from "./dashboard/tables/Leaderboard";
import AchievementCard from "./dashboard/cards/AchievementCard";
import ChallengeCard from "./dashboard/cards/ChallengeCard";
import StudyRecommendation from "./dashboard/cards/StudyRecommendation";
import UpcomingQuizzes from "./dashboard/cards/UpcomingQuizzes";
import NotificationPanel from "./dashboard/cards/NotificationPanel";
import SectionHeader from "./dashboard/common/SectionHeader";
import { CardSkeleton } from "./dashboard/common/Skeleton";

import {
  learner,
  statCards,
  aiPerformance,
  difficultyState,
  achievements,
  todaysChallenge,
  studyRecommendations,
  notifications,
} from "../data/mockData";

const ComingSoon = ({ label }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass flex min-h-[60vh] flex-col items-center justify-center rounded-card border p-10 text-center shadow-soft"
  >
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl brand-gradient shadow-glow">
      <Construction className="h-7 w-7 text-white" />
    </div>
    <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{label}</h2>
    <p className="mt-1 max-w-sm text-sm text-slate-400">
      This section is coming soon. Check back after the next release.
    </p>
  </motion.div>
);

const sectionLabels = {
  quizzes: "My Quizzes",
  practice: "Practice",
  "ai-challenge": "AI Challenge",
  leaderboard: "Leaderboard",
  achievements: "Achievements",
  analytics: "Performance Analytics",
  certificates: "Certificates",
  notifications: "Notifications",
  profile: "Profile",
  settings: "Settings",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [activeItem, setActiveItem] = useState("dashboard");

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    getCurrentUser()
      .then(({ data }) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setError("Your session has expired. Please log in again.");
        navigate("/login");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const firstName = user?.name?.split(" ")[0] || "Student";

  return (
    <DashboardLayout
      activeItem={activeItem}
      onSelectItem={setActiveItem}
      user={user}
      onLogout={handleLogout}
      notificationCount={notifications.length}
    >
      {error && (
        <p className="mb-4 rounded-2xl bg-red-50 px-4 py-2.5 text-sm text-red-600 dark:bg-red-500/10">{error}</p>
      )}

      {!user ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : activeItem !== "dashboard" ? (
        <ComingSoon label={sectionLabels[activeItem] || "Section"} />
      ) : (
        <div className="flex flex-col gap-6">
          <HeroCard learner={learner} userName={firstName} />

          <section>
            <SectionHeader title="Overview" subtitle="Your quiz performance at a glance" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {statCards.map((stat, i) => (
                <StatCard key={stat.id} stat={stat} index={i} />
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <AIPerformanceCard data={aiPerformance} />
            <DifficultyCard data={difficultyState} />
          </section>

          <section>
            <SectionHeader title="Performance Analytics" subtitle="Deeper insight into how you're learning" />
            <PerformanceChart />
          </section>

          <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">
            <QuizTable />
            <Leaderboard />
          </section>

          <section>
            <SectionHeader title="Achievements" subtitle="Badges you've earned along the way" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {achievements.map((a, i) => (
                <AchievementCard key={a.id} achievement={a} index={i} />
              ))}
            </div>
          </section>

          <section>
            <ChallengeCard challenge={todaysChallenge} />
          </section>

          <section>
            <SectionHeader title="AI Recommendations" subtitle="Topics tailored to close your skill gaps" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {studyRecommendations.map((item, i) => (
                <StudyRecommendation key={item.id} item={item} index={i} />
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <UpcomingQuizzes />
            <NotificationPanel notifications={notifications} />
          </section>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
