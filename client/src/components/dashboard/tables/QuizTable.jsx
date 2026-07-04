import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, Eye, ClipboardList } from "lucide-react";
import { recentQuizzes } from "../../../data/mockData";

const PAGE_SIZE = 4;

const difficultyStyles = {
  Easy: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  Medium: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  Hard: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
};

const statusStyles = {
  Passed: "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300",
  Failed: "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400",
};

const QuizTable = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return recentQuizzes.filter((q) => {
      const matchesSearch = q.name.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "All" || q.difficulty === filter;
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="glass rounded-card border p-5 shadow-soft"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
            <ClipboardList className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Quizzes</h3>
        </div>

        <div className="flex gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search quiz..."
              className="w-full rounded-xl border border-slate-200 bg-white/70 py-1.5 pr-3 pl-8 text-xs outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200 sm:w-44 dark:border-white/10 dark:bg-white/5 dark:focus:ring-brand-800"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white/70 px-2.5 py-1.5 text-xs outline-none focus:border-brand-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            <option>All</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
      </div>

      <div className="scrollbar-thin overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="text-xs text-slate-400">
              <th className="pb-2 font-semibold">Quiz Name</th>
              <th className="pb-2 font-semibold">Category</th>
              <th className="pb-2 font-semibold">Difficulty</th>
              <th className="pb-2 font-semibold">Score</th>
              <th className="pb-2 font-semibold">Time Taken</th>
              <th className="pb-2 font-semibold">Accuracy</th>
              <th className="pb-2 font-semibold">Status</th>
              <th className="pb-2 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((quiz) => (
              <tr
                key={quiz.id}
                className="border-t border-slate-100 transition-colors hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/5"
              >
                <td className="py-3 font-medium text-slate-800 dark:text-slate-100">{quiz.name}</td>
                <td className="py-3 text-slate-500 dark:text-slate-400">{quiz.category}</td>
                <td className="py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${difficultyStyles[quiz.difficulty]}`}>
                    {quiz.difficulty}
                  </span>
                </td>
                <td className="py-3 font-semibold text-slate-800 dark:text-slate-100">{quiz.score}%</td>
                <td className="py-3 text-slate-500 dark:text-slate-400">{quiz.time}</td>
                <td className="py-3 text-slate-500 dark:text-slate-400">{quiz.accuracy}%</td>
                <td className="py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyles[quiz.status]}`}>
                    {quiz.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <button className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-brand-600 hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-500/10">
                    <Eye className="h-3.5 w-3.5" /> View
                  </button>
                </td>
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-sm text-slate-400">
                  No quizzes match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <span>
          Page {page} of {totalPages}
        </span>
        <div className="flex gap-1.5">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40 dark:border-white/10"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40 dark:border-white/10"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default QuizTable;
