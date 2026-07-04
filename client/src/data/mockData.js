// Mock data for the Student Dashboard UI.
// Replace with real API calls once quiz/analytics endpoints exist on the server.

export const learner = {
  name: "Chandan",
  aiSkillLevel: "Advanced",
  xp: 8420,
  xpToNextLevel: 10000,
  globalRank: 128,
  totalStudents: 24560,
  dailyStreak: 12,
  currentDifficulty: "Medium",
  overallProgress: 68,
};

export const statCards = [
  {
    id: "completed",
    label: "Completed Quizzes",
    value: "184",
    delta: 12.4,
    trend: [4, 6, 5, 8, 7, 9, 11],
    icon: "ClipboardCheck",
    gradient: ["#6C3EF4", "#8B5CF6"],
  },
  {
    id: "average",
    label: "Average Score",
    value: "82%",
    delta: 4.1,
    trend: [70, 74, 73, 78, 79, 81, 82],
    icon: "Gauge",
    gradient: ["#2a78d6", "#3987e5"],
  },
  {
    id: "accuracy",
    label: "Accuracy",
    value: "88%",
    delta: 2.8,
    trend: [80, 82, 81, 85, 86, 87, 88],
    icon: "Target",
    gradient: ["#1baf7a", "#199e70"],
  },
  {
    id: "difficulty",
    label: "Current Difficulty",
    value: "Medium",
    delta: 1,
    trend: [1, 1, 2, 2, 2, 2, 2],
    icon: "SlidersHorizontal",
    gradient: ["#eda100", "#c98500"],
    isLevel: true,
  },
  {
    id: "hours",
    label: "Study Hours",
    value: "46.5h",
    delta: 6.2,
    trend: [3, 4, 5, 4, 6, 7, 8],
    icon: "Clock",
    gradient: ["#e34948", "#e66767"],
  },
  {
    id: "weeklyXp",
    label: "Weekly XP",
    value: "1,240",
    delta: 18.9,
    trend: [120, 160, 140, 210, 190, 230, 260],
    icon: "Zap",
    gradient: ["#4a3aa7", "#9085e9"],
  },
];

export const aiPerformance = {
  strengths: ["Data Structures", "JavaScript ES6+", "Time Complexity"],
  weakAreas: ["Dynamic Programming", "System Design", "SQL Joins"],
  recommendedTopics: ["Recursion Patterns", "Graph Traversal", "Normalization"],
  learningSpeed: "Fast",
  confidenceScore: 76,
};

export const difficultyState = {
  current: "Medium",
  levels: ["Easy", "Medium", "Hard"],
  currentIndex: 1,
  recentPerformance: 79,
  aiRecommendation:
    "You're solving Medium quizzes with 79% accuracy and improving speed. The model suggests progressing to Hard topics in Dynamic Programming next.",
  nextPrediction: "Hard",
  nextPredictionConfidence: 71,
};

export const dailyScores = [
  { day: "Mon", score: 68 },
  { day: "Tue", score: 74 },
  { day: "Wed", score: 71 },
  { day: "Thu", score: 80 },
  { day: "Fri", score: 77 },
  { day: "Sat", score: 85 },
  { day: "Sun", score: 88 },
];

export const categoryPerformance = [
  { category: "JavaScript", score: 88 },
  { category: "React", score: 81 },
  { category: "DSA", score: 74 },
  { category: "Node.js", score: 69 },
  { category: "SQL", score: 62 },
  { category: "System Design", score: 55 },
];

export const answerBreakdown = [
  { name: "Correct", value: 742 },
  { name: "Wrong", value: 101 },
];

export const skillRadar = [
  { skill: "Logic", value: 85 },
  { skill: "Speed", value: 72 },
  { skill: "Accuracy", value: 88 },
  { skill: "Consistency", value: 68 },
  { skill: "Problem Solving", value: 80 },
  { skill: "Recall", value: 75 },
];

export const recentQuizzes = [
  {
    id: 1,
    name: "JavaScript Closures Deep Dive",
    category: "JavaScript",
    difficulty: "Medium",
    score: 92,
    time: "8m 12s",
    accuracy: 94,
    status: "Passed",
  },
  {
    id: 2,
    name: "React Hooks Mastery",
    category: "React",
    difficulty: "Hard",
    score: 78,
    time: "14m 40s",
    accuracy: 81,
    status: "Passed",
  },
  {
    id: 3,
    name: "Binary Trees & Traversals",
    category: "DSA",
    difficulty: "Hard",
    score: 58,
    time: "17m 05s",
    accuracy: 60,
    status: "Failed",
  },
  {
    id: 4,
    name: "SQL Joins & Subqueries",
    category: "SQL",
    difficulty: "Medium",
    score: 71,
    time: "10m 22s",
    accuracy: 74,
    status: "Passed",
  },
  {
    id: 5,
    name: "Node.js Event Loop",
    category: "Node.js",
    difficulty: "Easy",
    score: 95,
    time: "6m 50s",
    accuracy: 96,
    status: "Passed",
  },
  {
    id: 6,
    name: "System Design Basics",
    category: "System Design",
    difficulty: "Hard",
    score: 49,
    time: "20m 00s",
    accuracy: 52,
    status: "Failed",
  },
];

export const leaderboard = [
  { rank: 1, name: "Aarav Mehta", xp: 15680, accuracy: 96, badges: ["🏆", "🔥"], avatar: "AM" },
  { rank: 2, name: "Sanya Kapoor", xp: 14920, accuracy: 94, badges: ["🎯", "⚡"], avatar: "SK" },
  { rank: 3, name: "Rohan Iyer", xp: 14310, accuracy: 93, badges: ["🧠"], avatar: "RI" },
  { rank: 4, name: "Priya Nair", xp: 13580, accuracy: 91, badges: ["⚡"], avatar: "PN" },
  { rank: 5, name: "Chandan", xp: 8420, accuracy: 88, badges: ["🔥"], avatar: "CH", isCurrentUser: true },
  { rank: 6, name: "Kabir Singh", xp: 8210, accuracy: 87, badges: [], avatar: "KS" },
  { rank: 7, name: "Meera Joshi", xp: 7990, accuracy: 85, badges: ["🎯"], avatar: "MJ" },
  { rank: 8, name: "Vivaan Rao", xp: 7650, accuracy: 84, badges: [], avatar: "VR" },
  { rank: 9, name: "Ananya Gupta", xp: 7320, accuracy: 82, badges: [], avatar: "AG" },
  { rank: 10, name: "Dev Malhotra", xp: 7010, accuracy: 80, badges: [], avatar: "DM" },
];

export const achievements = [
  { id: 1, title: "Quiz Master", description: "Complete 100+ quizzes", icon: "Crown", unlocked: true, gradient: ["#6C3EF4", "#8B5CF6"] },
  { id: 2, title: "Perfect Score", description: "Score 100% in a quiz", icon: "Star", unlocked: true, gradient: ["#eda100", "#c98500"] },
  { id: 3, title: "Fast Learner", description: "Improve accuracy by 20%", icon: "Rocket", unlocked: true, gradient: ["#2a78d6", "#3987e5"] },
  { id: 4, title: "7-Day Streak", description: "Practice 7 days in a row", icon: "Flame", unlocked: true, gradient: ["#e34948", "#e66767"] },
  { id: 5, title: "30-Day Streak", description: "Practice 30 days in a row", icon: "CalendarCheck", unlocked: false, gradient: ["#1baf7a", "#199e70"] },
  { id: 6, title: "100 Quizzes", description: "Complete 100 total quizzes", icon: "Trophy", unlocked: true, gradient: ["#4a3aa7", "#9085e9"] },
];

export const todaysChallenge = {
  title: "Dynamic Programming Sprint",
  estimatedTime: "15 min",
  difficulty: "Hard",
  rewardXp: 250,
};

export const studyRecommendations = [
  { id: 1, topic: "JavaScript", progress: 82, difficulty: "Medium", time: "2h 30m" },
  { id: 2, topic: "React", progress: 68, difficulty: "Medium", time: "3h 15m" },
  { id: 3, topic: "Node.js", progress: 54, difficulty: "Easy", time: "2h 00m" },
  { id: 4, topic: "MongoDB", progress: 40, difficulty: "Easy", time: "1h 45m" },
  { id: 5, topic: "Data Structures", progress: 71, difficulty: "Hard", time: "4h 00m" },
  { id: 6, topic: "Algorithms", progress: 63, difficulty: "Hard", time: "4h 30m" },
];

export const upcomingQuizzes = [
  { id: 1, title: "Weekly Coding Challenge", startsAt: Date.now() + 1000 * 60 * 60 * 5, difficulty: "Hard" },
  { id: 2, title: "React Fundamentals Test", startsAt: Date.now() + 1000 * 60 * 60 * 26, difficulty: "Medium" },
  { id: 3, title: "SQL Speed Round", startsAt: Date.now() + 1000 * 60 * 60 * 50, difficulty: "Easy" },
];

export const notifications = [
  { id: 1, type: "achievement", title: "Achievement Unlocked", message: "You earned the “Quiz Master” badge.", time: "2h ago" },
  { id: 2, type: "reminder", title: "Quiz Reminder", message: "Weekly Coding Challenge starts in 5 hours.", time: "3h ago" },
  { id: 3, type: "report", title: "Weekly Report Ready", message: "Your performance analytics for this week are ready.", time: "1d ago" },
  { id: 4, type: "difficulty", title: "Difficulty Increased", message: "Your adaptive difficulty moved to Medium.", time: "2d ago" },
];
