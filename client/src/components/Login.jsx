import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import quizHeroImage from "../assets/quiz-hero.jpg";
import { EyeIcon, ArrowRightIcon } from "./icons";
import { loginUser } from "../api/authApi";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await loginUser(formData);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* Left panel */}
      <div className="relative hidden w-1/2 overflow-hidden lg:flex lg:flex-col lg:justify-between">
        <img
          src={quizHeroImage}
          alt="Person joyfully answering questions on a glowing quiz app screen, surrounded by trivia icons"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-indigo-950/80 via-indigo-900/70 to-purple-950/90" />

        <div className="relative z-10 p-10">
          <span className="text-xl font-semibold tracking-tight text-indigo-300">QuizNest</span>
        </div>

        <div className="relative z-10 p-10">
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-indigo-200/80 uppercase">
            Play. Learn. Compete.
          </p>
          <h1 className="max-w-md text-4xl font-bold leading-tight text-white">
            Welcome back, challenger.
          </h1>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex justify-end gap-6 p-6 text-sm text-slate-500">
          <a href="#categories" className="hover:text-slate-700">
            Categories
          </a>
          <a href="#leaderboard" className="hover:text-slate-700">
            Leaderboard
          </a>
        </div>

        <div className="flex flex-1 items-center justify-center px-6">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
            <p className="mt-1 text-sm text-slate-500">
              Log in to keep your streak alive and climb the leaderboard.
            </p>

            {error && (
              <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
            )}

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold tracking-wide text-slate-500 uppercase"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-2 block w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-xs font-semibold tracking-wide text-slate-500 uppercase"
                  >
                    Password
                  </label>
                  <a href="#forgot-password" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
                    Forgot password?
                  </a>
                </div>
                <div className="relative mt-2">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="block w-full rounded-lg border border-slate-300 px-3 py-2.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-950 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Log In"}
                {!loading && <ArrowRightIcon />}
              </button>
            </form>

            <p className="mt-4 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Sign up instead
              </Link>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-100 p-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; 2026 QuizNest. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-slate-600">
              Privacy Policy
            </a>
            <a href="#cookies" className="hover:text-slate-600">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
