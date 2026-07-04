import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpenCheck,
  Dumbbell,
  Sparkles,
  Trophy,
  Award,
  BarChart3,
  FileBadge,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
  X,
} from "lucide-react";

const menuItems = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "quizzes", label: "My Quizzes", icon: BookOpenCheck },
  { key: "practice", label: "Practice", icon: Dumbbell },
  { key: "ai-challenge", label: "AI Challenge", icon: Sparkles },
  { key: "leaderboard", label: "Leaderboard", icon: Trophy },
  { key: "achievements", label: "Achievements", icon: Award },
  { key: "analytics", label: "Performance Analytics", icon: BarChart3 },
  { key: "certificates", label: "Certificates", icon: FileBadge },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "profile", label: "Profile", icon: User },
  { key: "settings", label: "Settings", icon: Settings },
];

const Sidebar = ({
  collapsed,
  onToggleCollapse,
  activeItem,
  onSelectItem,
  mobileOpen,
  onCloseMobile,
  onLogout,
}) => {
  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-4 py-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl brand-gradient shadow-glow">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        {!collapsed && (
          <span className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Quiz<span className="brand-gradient-text">AI</span>
          </span>
        )}
        <button
          onClick={onCloseMobile}
          className="ml-auto rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 md:hidden dark:hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="scrollbar-thin flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onSelectItem(item.key)}
              title={collapsed ? item.label : undefined}
              className={`group relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "text-white shadow-glow"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  className="absolute inset-0 rounded-2xl brand-gradient"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span className="relative z-10 truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-slate-200/70 px-3 py-3 dark:border-white/10">
        <button
          onClick={onLogout}
          title={collapsed ? "Logout" : undefined}
          className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
        <button
          onClick={onToggleCollapse}
          className="hidden w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-100 md:flex dark:hover:bg-white/5"
        >
          {collapsed ? <ChevronsRight className="h-[18px] w-[18px]" /> : <ChevronsLeft className="h-[18px] w-[18px]" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop / tablet sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 84 : 264 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="glass sticky top-0 hidden h-screen shrink-0 border-r shadow-soft md:flex"
      >
        {content}
      </motion.aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass relative h-full w-64 border-r shadow-soft-lg"
          >
            {content}
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
