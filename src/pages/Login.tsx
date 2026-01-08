// src/pages/Login.tsx - Me redirect inteligjent
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Briefcase,
  Chrome,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login, loading, error, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Merr state nga navigimi
  const state = location.state as {
    redirectTo?: string;
    message?: string;
    requiresEmployer?: boolean;
  } | null;

  // Pas login-it të suksesshëm, redirect sipas state ose userType
  useEffect(() => {
    if (user) {
      if (state?.redirectTo) {
        navigate(state.redirectTo, { replace: true });
      } else if (user.userType === "admin") {
        navigate("/admin", { replace: true });
      } else if (user.userType === "employer") {
        navigate("/employer-dashboard", { replace: true });
      } else if (user.userType === "advertiser") {
        navigate("/advertiser-dashboard", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    }
  }, [user, navigate, state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-black via-slate-950 to-indigo-950 p-4">
      <div className="grid md:grid-cols-2 w-full max-w-4xl gap-0 rounded-2xl overflow-hidden shadow-2xl">
        {/* LEFT: Brand */}
        <div className="bg-gradient-to-br from-cyan-600/20 to-purple-600/20 backdrop-blur-xl p-6 flex flex-col justify-center items-center text-center space-y-4">
          <div className="p-3 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl shadow-lg shadow-cyan-500/40">
            <Briefcase className="h-10 w-10 text-white" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Punësohu.al
            </h1>
            <p className="text-xs text-gray-400 max-w-xs">
              Hyr dhe gjeni punën e ëndrrave tuaja.
            </p>
          </div>

          <div className="text-xs text-gray-500">
            5,000+ oferta • 10,000+ aplikime
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="bg-white/5 backdrop-blur-xl p-6 md:p-7 flex items-center">
          <form onSubmit={handleSubmit} className="w-full space-y-3.5">
            <h2 className="text-xl font-bold text-white mb-3">
              Mirë se erdhe!
            </h2>

            {/* Special message nga EmployersPage */}
            {state?.requiresEmployer && (
              <div className="mb-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                <p className="text-xs text-purple-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {state.message ||
                      "Duhet të kyçesh si Punëdhënës për të vazhduar."}
                    {" Nëse nuk ke llogari, "}
                    <Link
                      to="/signup?type=employer"
                      className="underline hover:text-purple-200"
                    >
                      regjistrohu këtu
                    </Link>
                    .
                  </span>
                </p>
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs text-gray-400 mb-1"
              >
                Email Adresa
              </label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 group-focus-within:text-cyan-400 transition" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="emri@example.com"
                  className="w-full pl-10 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs text-gray-400 mb-1"
              >
                Fjalëkalimi
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 group-focus-within:text-purple-400 transition" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-300"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center text-gray-400">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-cyan-400 focus:ring-cyan-400/50"
                />
                <span className="ml-1.5">Më kujto</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-cyan-400 hover:text-cyan-300"
              >
                Harrove?
              </Link>
            </div>

            {/* Error */}
            {error && (
              <p className="text-xs text-pink-400 bg-pink-500/10 px-3 py-1.5 rounded-md text-center border border-pink-500/20">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-lg shadow-md hover:shadow-cyan-500/40 active:scale-98 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-1.5 text-sm"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Hyr <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white/5 text-gray-500">Ose</span>
              </div>
            </div>

            {/* Social */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/50 transition-all text-xs"
              >
                <Chrome className="h-4 w-4" />
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-purple-300 hover:border-purple-400/50 transition-all text-xs"
              >
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </button>
            </div>

            {/* Sign Up */}
            <div className="text-center">
              <p className="text-xs text-gray-400">
                Nuk ke llogari?{" "}
                <Link
                  to="/signup"
                  className="font-medium text-cyan-400 hover:text-cyan-300"
                >
                  Regjistrohu
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
