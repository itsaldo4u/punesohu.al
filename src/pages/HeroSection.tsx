// src/components/HeroSection.tsx
import React from "react";
import SearchBar from "../testing/components/SearchBar";
import type { SearchData } from "../types";
import { CheckCircle2, Building2, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onSearch?: (data: SearchData) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSearch }) => {
  const scrollToResults = () => {
    const element = document.getElementById("search-results-section");
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSearch = (data: SearchData) => {
    onSearch?.(data);
    setTimeout(scrollToResults, 150); // pak delay që të ketë kohë të filtrohen rezultatet
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 80, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20 flex-1 flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left: Text + Trust */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
              Karriera jote nis këtu{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                Punsohu.al
              </span>
              .
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              Punsohu.al — platforma ku talenti takon mundësinë.
            </p>

            <div className="flex flex-wrap gap-5">
              {[
                {
                  icon: CheckCircle2,
                  text: "100% të verifikuara",
                  color: "text-cyan-400",
                },
                {
                  icon: Building2,
                  text: "1,200+ kompani premium",
                  color: "text-purple-400",
                },
                {
                  icon: Users,
                  text: "10K+ të punësuar",
                  color: "text-pink-400",
                },
                { icon: Zap, text: "Aplikim në 15s", color: "text-yellow-400" },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 text-sm"
                >
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span className="text-gray-200 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Search Card – me stilin tënd premium */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl -z-10" />
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Zap className="w-6 h-6 text-yellow-400" />
                Kërko tani
              </h2>
              <SearchBar onSearch={handleSearch} />
              <p className="mt-5 text-sm text-gray-300">
                Shkruaj pozicionin, qytetin ose teknologjinë që don.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
};

export default HeroSection;
