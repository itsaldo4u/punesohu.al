// src/pages/Signup.tsx - UNIFIED SIGNUP (Job Seeker + Employer + Advertiser)
import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Briefcase,
  Eye,
  EyeOff,
  Chrome,
  Building2,
  ArrowRight,
  CheckCircle,
  Megaphone,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import TermsModal from "../testing/components/TermsModal"; // ← rregullo path-in sipas strukturës tënde

const API_BASE = "http://localhost:5000";

const Signup: React.FC = () => {
  const { signup, loading, error } = useAuth();
  const [searchParams] = useSearchParams();

  // Get type from URL query parameter
  const typeFromUrl = searchParams.get("type");

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: (typeFromUrl === "employer"
      ? "employer"
      : typeFromUrl === "advertiser"
      ? "advertiser"
      : "jobseeker") as "jobseeker" | "employer" | "advertiser",
    acceptTerms: false,
  });

  // KY ËSHTË ÇELËSI – SHTO KËTË useEffect
  useEffect(() => {
    if (typeFromUrl === "employer") {
      setFormData((prev) => ({ ...prev, userType: "employer" }));
    } else if (typeFromUrl === "advertiser") {
      setFormData((prev) => ({ ...prev, userType: "advertiser" }));
    }
  }, [typeFromUrl]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false); // ← shtuar për modalin

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Fjalëkalimet nuk përputhen!");
      return;
    }

    if (!formData.acceptTerms) {
      toast.error("Duhet të pranosh termat dhe kushtet!");
      return;
    }

    // Validation për employer & advertiser
    if (
      (formData.userType === "employer" ||
        formData.userType === "advertiser") &&
      !formData.companyName
    ) {
      toast.error("Emri i kompanisë është i detyrueshëm!");
      return;
    }

    try {
      // If advertiser, handle separately with custom logic
      if (formData.userType === "advertiser") {
        // Check if email exists
        const existingRes = await fetch(
          `${API_BASE}/users?email=${formData.email}`
        );
        const existing = await existingRes.json();

        if (existing.length > 0) {
          toast.error("Ky email është përdorur më parë!");
          return;
        }

        // Create user
        const userRes = await fetch(`${API_BASE}/users`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
            userType: "advertiser",
          }),
        });

        if (!userRes.ok) throw new Error("Failed to create user");
        const newUser = await userRes.json();

        // Create advertiser profile
        await fetch(`${API_BASE}/advertiserProfiles`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: newUser.id,
            companyName: formData.companyName,
            email: formData.email,
            totalAdsCreated: 0,
            activeAds: 0,
          }),
        });

        toast.success("Llogaria u krijua me sukses!");
        localStorage.setItem("user", JSON.stringify(newUser));

        // Redirect
        setTimeout(() => {
          window.location.href = "/advertiser-dashboard";
        }, 500);
      } else {
        // Use existing signup from AuthContext for jobseeker & employer
        const newUser = {
          fullName:
            formData.userType === "employer"
              ? formData.companyName
              : formData.fullName,
          email: formData.email,
          password: formData.password,
          userType: formData.userType,
        };

        await signup(newUser);
      }
    } catch (err) {
      console.error("❌ Signup failed:", err);
      toast.error("Gabim gjatë krijimit të llogarisë!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-black via-slate-950 to-indigo-950 p-4">
      <div className="grid md:grid-cols-2 w-full max-w-4xl gap-0 rounded-2xl overflow-hidden mt-15 shadow-2xl">
        {/* LEFT: Form */}
        <div className="bg-white/5 backdrop-blur-xl p-5 md:p-6 flex items-center">
          <form onSubmit={handleSubmit} className="w-full space-y-2.5">
            <h2 className="text-lg font-bold text-white mb-2">Krijo Llogari</h2>

            {/* User Type Toggle - 3 OPTIONS */}
            <div className="grid grid-cols-3 gap-1.5 mb-3">
              {/* Job Seeker */}
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, userType: "jobseeker" })
                }
                className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-md text-xs font-medium transition-all ${
                  formData.userType === "jobseeker"
                    ? "bg-cyan-500/20 border-2 border-cyan-400 text-cyan-300"
                    : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                <User className="h-4 w-4" />
                <span className="text-[10px]">Kërkues</span>
              </button>

              {/* Employer */}
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, userType: "employer" })
                }
                className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-md text-xs font-medium transition-all ${
                  formData.userType === "employer"
                    ? "bg-purple-500/20 border-2 border-purple-400 text-purple-300"
                    : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                <Building2 className="h-4 w-4" />
                <span className="text-[10px]">Punëdhënës</span>
              </button>

              {/* Advertiser */}
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, userType: "advertiser" })
                }
                className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-md text-xs font-medium transition-all ${
                  formData.userType === "advertiser"
                    ? "bg-pink-500/20 border-2 border-pink-400 text-pink-300"
                    : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                <Megaphone className="h-4 w-4" />
                <span className="text-[10px]">Reklamues</span>
              </button>
            </div>

            {/* Full Name (NOT shown for employer/advertiser) */}
            {formData.userType === "jobseeker" && (
              <div className="relative group">
                <User className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500 group-focus-within:text-cyan-400 transition" />
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  placeholder="Emri Mbiemri"
                  className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 text-xs focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                  required
                />
              </div>
            )}

            {/* Company Name (ONLY for employer & advertiser) */}
            {(formData.userType === "employer" ||
              formData.userType === "advertiser") && (
              <>
                <div className="relative group">
                  <User className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500 group-focus-within:text-purple-400 transition" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Emri juaj (Person i Kontaktit)"
                    className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 text-xs focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all"
                    required
                  />
                </div>

                <div className="relative group">
                  <Building2 className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500 group-focus-within:text-purple-400 transition" />
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                    placeholder="Emri i Kompanisë *"
                    className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 text-xs focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all"
                    required
                  />
                </div>
              </>
            )}

            {/* Email */}
            <div className="relative group">
              <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500 group-focus-within:text-cyan-400 transition" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="emri@example.com"
                className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 text-xs focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                required
              />
            </div>

            {/* Password */}
            <div className="relative group">
              <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500 group-focus-within:text-purple-400 transition" />
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="••••••••"
                className="w-full pl-9 pr-9 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 text-xs focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-300"
              >
                {showPassword ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative group">
              <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500 group-focus-within:text-purple-400 transition" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                placeholder="Konfirmo fjalëkalimin"
                className="w-full pl-9 pr-9 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 text-xs focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-300"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Terms – TANI HAP MODALIN */}
            <label className="flex items-center gap-1.5 text-xs text-gray-400">
              <input
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={(e) =>
                  setFormData({ ...formData, acceptTerms: e.target.checked })
                }
                className="w-3 h-3 rounded border-white/20 bg-white/5 text-cyan-400 focus:ring-cyan-400/50"
              />
              <span>
                Pranoj{" "}
                <button
                  type="button"
                  onClick={() => setIsTermsOpen(true)}
                  className="text-cyan-400 hover:text-cyan-300 underline focus:outline-none"
                >
                  Termat
                </button>
              </span>
            </label>

            {/* Error */}
            {error && (
              <p className="text-xs text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded-md text-center border border-pink-500/20">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!formData.acceptTerms || loading}
              className={`w-full py-2 rounded-md font-medium text-xs transition-all duration-300 flex items-center justify-center gap-1.5 ${
                formData.acceptTerms
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-md hover:shadow-cyan-500/40 active:scale-98"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Krijo Llogari <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-1.5 bg-white/5 text-gray-500">Ose</span>
              </div>
            </div>

            {/* Social */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                className="flex items-center justify-center gap-1 px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-md text-gray-300 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/50 transition-all text-xs"
              >
                <Chrome className="h-3.5 w-3.5" />
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-1 px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-md text-gray-300 hover:bg-white/10 hover:text-purple-300 hover:border-purple-400/50 transition-all text-xs"
              >
                <svg
                  className="h-3.5 w-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </button>
            </div>

            {/* Login Link */}
            <p className="text-center text-xs text-gray-400">
              Ke llogari?{" "}
              <Link
                to="/login"
                className="font-medium text-cyan-400 hover:text-cyan-300"
              >
                Hyr
              </Link>
            </p>
          </form>
        </div>

        {/* RIGHT: Brand */}
        <div className="bg-gradient-to-br from-purple-600/20 to-cyan-600/20 backdrop-blur-xl p-5 md:p-6 flex flex-col justify-center items-center text-center space-y-3">
          <div className="p-2.5 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl shadow-lg shadow-purple-500/40">
            {formData.userType === "advertiser" ? (
              <Megaphone className="h-9 w-9 text-white" />
            ) : (
              <Briefcase className="h-9 w-9 text-white" />
            )}
          </div>

          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            {formData.userType === "advertiser"
              ? "Reklamo Biznesin Tënd"
              : "Filloni Sot"}
          </h1>

          <div className="space-y-1.5 text-xs text-gray-300">
            {formData.userType === "advertiser" ? (
              <>
                <p className="flex items-center gap-1.5 justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                  Plane fleksibël
                </p>
                <p className="flex items-center gap-1.5 justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                  Analytics në kohë reale
                </p>
                <p className="flex items-center gap-1.5 justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                  Support 24/7
                </p>
              </>
            ) : (
              <>
                <p className="flex items-center gap-1.5 justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                  Qasje në 5,000+ oferta
                </p>
                <p className="flex items-center gap-1.5 justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                  Aplikim me një klik
                </p>
                <p className="flex items-center gap-1.5 justify-center">
                  <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                  Profil profesional
                </p>
              </>
            )}
          </div>

          <p className="text-xs text-gray-500">
            Bashkohuni me 10,000+ përdorues
          </p>
        </div>
      </div>

      {/* MODALI I TERMAVE – SHTOHET KËTU NË FUND */}
      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        initialTab="terms"
      />
    </div>
  );
};

export default Signup;
