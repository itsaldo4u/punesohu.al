// src/pages/about/JobSeekersPage.tsx
import React from "react";
import {
  Users,
  CheckCircle,
  Zap,
  Bell,
  ArrowRight,
  Briefcase,
  UserPlus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";

const JobSeekersPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleCreateAccount = () => {
    // Nëse është i loguar si jobseeker, shko te dashboard
    if (user && user.userType === "jobseeker") {
      navigate("/dashboard");
      return;
    }

    // Nëse nuk është i loguar, shko te signup
    navigate("/signup", {
      state: {
        defaultUserType: "jobseeker",
        message: "Krijo llogari si Punëkërkues dhe fillo aplikimin!",
      },
    });
  };

  const features = [
    {
      icon: Zap,
      title: "Aplikim i Shpejtë",
      desc: "CV-ja jote ruhet. Apliko me një klik.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Bell,
      title: "Njoftime Inteligjente",
      desc: "Merr alert për punë që të përshtaten.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Briefcase,
      title: "Profili Profesional",
      desc: "Shfaq aftësitë, projektet, certifikimet.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: CheckCircle,
      title: "100% Falas",
      desc: "Asnjë pagesë për të aplikuar.",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-cyan-950 text-white py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex p-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl shadow-2xl shadow-cyan-500/40 mb-6">
            <Users className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Për Punëkërkuesit
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Gjej punën e ëndrrave me një klik. Apliko lehtë, menaxho
            aplikacionet dhe ndërtho karrierën që meriton.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex gap-4 items-start hover:border-cyan-400/50 hover:bg-white/10 transition-all duration-300"
            >
              <div
                className={`p-3 bg-gradient-to-br ${feature.color} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-4 mb-16"
        >
          {[
            { value: "5,000+", label: "Oferta Aktive" },
            { value: "1,200+", label: "Kompani" },
            { value: "95%", label: "Sukses në Aplikim" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl p-4 text-center"
            >
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* Primary: Krijo Llogari */}
          <button
            onClick={handleCreateAccount}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 text-white font-semibold text-lg rounded-2xl shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 active:scale-95 transition-all duration-300 bg-[length:200%_100%] hover:bg-[position:100%_0]"
          >
            <UserPlus className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            {user && user.userType === "jobseeker" ? (
              <>
                Shiko Dashboardin
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            ) : (
              <>Krijo Llogari Falas</>
            )}
          </button>

          {/* Secondary: Shiko Ofertat */}
          <button
            onClick={() => navigate("/jobs")}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur-xl border-2 border-cyan-400/50 text-cyan-300 font-semibold text-lg rounded-2xl hover:bg-white/10 hover:border-cyan-400 active:scale-95 transition-all duration-300"
          >
            Shiko Ofertat
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Subtitle për CTAs */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-sm text-gray-400 mt-6"
        >
          {user && user.userType === "jobseeker"
            ? "Menaxho aplikacionet dhe profili yt profesional"
            : "Pa kartë krediti • Regjistrim në 30 sekonda"}
        </motion.p>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-16 p-6 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-cyan-500/10 border border-white/10 rounded-2xl text-center"
        >
          <p className="text-sm text-gray-300">
            <span className="font-semibold text-cyan-300">
              Besuar nga mijëra profesionistë në Shqipëri
            </span>
            <br />
            <span className="text-xs text-gray-400">
              Apliko falas • Profil profesional • Njoftime për punë të reja
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default JobSeekersPage;
