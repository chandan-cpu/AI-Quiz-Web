import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, Sparkles, Bell, Moon, Sun, ChevronDown, LogOut, Settings, User } from "lucide-react";
import { useTheme } from "../../../context/useTheme";

const Navbar = ({ onOpenMobileSidebar, user, notificationCount = 0, onLogout }) => {
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="glass sticky top-0 z-30 flex items-center gap-3 border-b px-4 py-3 shadow-soft md:px-6">
      <button
        onClick={onOpenMobileSidebar}
        className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 md:hidden dark:text-slate-300 dark:hover:bg-white/10"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden items-center gap-2 sm:flex">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold text-slate-900 dark:text-white">
          Quiz<span className="brand-gradient-text">AI</span>
        </span>
      </div>

      <div className="relative ml-2 flex-1 max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search quizzes, topics..."
          className="w-full rounded-2xl border border-slate-200 bg-white/70 py-2 pr-3 pl-9 text-sm text-slate-700 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:focus:ring-brand-800"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="hidden items-center gap-1.5 rounded-2xl brand-gradient px-3.5 py-2 text-sm font-semibold text-white shadow-glow sm:flex"
        >
          <Sparkles className="h-4 w-4" />
          AI Assistant
        </motion.button>

        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10">
          <Bell className="h-5 w-5" />
          {notificationCount > 0 && (
            <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-[#0b0a10]">
              {notificationCount}
            </span>
          )}
        </button>

        <button
          onClick={toggleTheme}
          className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="block"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </motion.span>
          </AnimatePresence>
        </button>

        <div className="relative">
          <button
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2 rounded-2xl py-1 pr-1 pl-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full brand-gradient text-xs font-bold text-white">
              {(user?.name || "Student").slice(0, 2).toUpperCase()}
            </div>
            <span className="hidden max-w-[110px] truncate text-sm font-medium text-slate-700 md:block dark:text-slate-200">
              {user?.name || "Student"}
            </span>
            <ChevronDown className="hidden h-4 w-4 text-slate-400 md:block" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="glass absolute right-0 z-20 mt-2 w-52 rounded-card border shadow-soft-lg"
                >
                  <div className="border-b border-slate-200/70 px-3.5 py-3 dark:border-white/10">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {user?.name || "Student"}
                    </p>
                    <p className="truncate text-xs text-slate-400">{user?.email || "student@example.com"}</p>
                  </div>
                  <div className="p-1.5">
                    <button className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10">
                      <User className="h-4 w-4" /> Profile
                    </button>
                    <button className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10">
                      <Settings className="h-4 w-4" /> Settings
                    </button>
                    <button
                      onClick={onLogout}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
