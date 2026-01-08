// src/pages/about/EmployersPage.tsx
import React from "react";
import {
  Briefcase,
  CheckCircle,
  BarChart3,
  Users,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const EmployersPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showRoleModal, setShowRoleModal] = React.useState(false);

  const handleCreateJobClick = () => {
    if (user && user.userType === "employer") {
      navigate("/employer-dashboard?tab=post-job");
      return;
    }

    if (user) {
      toast.error("Duhet të futesh si Punëdhënës për të postuar punë.");
      setShowRoleModal(true);
      return;
    }

    navigate("/login", {
      state: {
        redirectTo: "/employer-dashboard?tab=post-job",
        requiresEmployer: true,
      },
    });
  };

  const features = [
    {
      icon: BarChart3,
      title: "Analiza të Detajuara",
      desc: "Shiko klikime, aplikime, performancë.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Users,
      title: "Menaxhim i Lehtë",
      desc: "Filtrim, mesazhe, status aplikimesh.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: CheckCircle,
      title: "Postim Falas",
      desc: "Publikoni pa pagesë, paguani vetëm për promovim.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Briefcase,
      title: "Brendim i Kompanisë",
      desc: "Logo, përshkrim, foto – të gjitha të dukshme.",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-purple-950 text-white py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-2xl shadow-purple-500/40 mb-6">
            <Briefcase className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Për Punëdhënësit
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Gjej kandidatin ideal në pak minuta. Publiko oferta pune, menaxho
            aplikime dhe ndërtho ekipin tënd të ëndrrave.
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
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex gap-4 items-start hover:border-purple-400/50 hover:bg-white/10 transition-all duration-300"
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

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <button
            onClick={handleCreateJobClick}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white font-semibold text-lg rounded-2xl shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105 active:scale-95 transition-all duration-300 bg-[length:200%_100%] hover:bg-[position:100%_0]"
          >
            <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            {user && user.userType === "employer" ? (
              <>
                Krijo Postim Tani
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            ) : (
              <>
                Fillo Falas
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
          <p className="text-sm text-gray-400 mt-4">
            {user && user.userType === "employer"
              ? "Publiko ofertën tënde të parë dhe gjej talentin e duhur"
              : "Pa kartë krediti • Regjistrim 100% falas"}
          </p>
        </motion.div>

        {showRoleModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-purple-900/60 via-black/90 to-pink-900/60 border border-purple-500/50 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl shadow-purple-600/40 backdrop-blur-xl"
            >
              <div className="mx-auto mb-6 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl">
                <Briefcase className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-2xl font-bold text-white mb-3">
                Dëshiron të postosh oferta pune?
              </h2>

              <p className="text-gray-300 text-sm mb-8 leading-relaxed">
                Aktualisht je i loguar si <strong>kandidat</strong>.<br />
                Për të publikuar oferta pune duhet të{" "}
                <strong>krijosh llogari si Punëdhënës</strong>.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    navigate("/signup?type=employer", { replace: true });
                  }}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white font-bold text-lg rounded-2xl hover:shadow-2xl hover:shadow-purple-600/60 transition-all flex items-center justify-center gap-3"
                >
                  <Sparkles className="w-6 h-6" />
                  Regjistrohu si Punëdhënës
                </button>

                <button
                  onClick={() => setShowRoleModal(false)}
                  className="text-gray-400 hover:text-white text-sm font-medium"
                >
                  Anulo
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-6">
                Pas regjistrimit, do të mund të postosh oferta pune menjëherë.
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployersPage;
