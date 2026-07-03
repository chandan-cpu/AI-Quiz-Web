import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../api/authApi";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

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

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        {user ? (
          <>
            <p className="text-sm font-semibold tracking-wide text-indigo-600 uppercase">
              Welcome to QuizNest
            </p>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">{user.name}</h1>
            <p className="mt-1 text-sm text-slate-500">{user.email}</p>
            <p className="mt-1 text-xs font-semibold text-slate-400 uppercase">{user.role}</p>
            <button
              onClick={handleLogout}
              className="mt-6 w-full rounded-lg bg-indigo-950 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-900"
            >
              Log out
            </button>
          </>
        ) : (
          <p className="text-sm text-slate-500">Loading your dashboard...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
