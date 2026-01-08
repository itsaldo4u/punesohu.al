// src/pages/AboutUs.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Briefcase, Users, ArrowRight } from "lucide-react";

const AboutUs: React.FC = () => {
  const navigate = useNavigate();

  const cards = [
    {
      icon: Users,
      title: "Për Punëkërkuesit",
      desc: "Kërko, apliko, dhe ndërto karrierën tënde me një klik.",
      color: "from-cyan-500 to-blue-500",
      link: "/jobseekers",
    },
    {
      icon: Briefcase,
      title: "Për Punëdhënësit",
      desc: "Publikoni, menaxhoni, gjeni kandidatët idealë.",
      color: "from-purple-500 to-pink-500",
      link: "/employers",
    },
    {
      icon: Sparkles,
      title: "Poste Sponsored",
      desc: "Maksimizoni ekspozimin me promovim premium.",
      color: "from-yellow-400 to-orange-500",
      link: "/sponsored",
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white">
      {/* Animated Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Kush <span className="text-cyan-300">Jemi</span> Ne
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-400 max-w-2xl mx-auto">
            Platforma moderne që lidh talentet me mundësitë – me transparencë,
            shpejtësi dhe teknologji.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {cards.map((card, i) => (
            <div
              key={card.title}
              onClick={() => navigate(card.link)}
              className="group cursor-pointer bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-xl"
              style={{ animation: `fadeInUp 0.6s ease-out ${i * 0.15}s both` }}
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} mb-4 shadow-lg group-hover:scale-110 transition-transform`}
              >
                <card.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-xs text-gray-400 mb-3">{card.desc}</p>
              <p className="text-cyan-400 text-xs font-medium flex items-center justify-center gap-1 group-hover:gap-2 transition-all">
                Mëso më shumë <ArrowRight className="w-3.5 h-3.5" />
              </p>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="mt-16 max-w-3xl mx-auto text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-3">
            Misioni Ynë
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Të ndërtojmë një treg pune të drejtë, të arritshëm dhe efikas – ku
            çdo talent gjen vendin e duhur.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default AboutUs;
