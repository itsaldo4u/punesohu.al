// src/pages/Home.tsx - WITH FULL GRID BACKGROUND
import React, { useState } from "react";
import HeroSection from "./HeroSection";
import OfferSectionWrapper from "../ofertaPune/OfferSectionWrapper";
import Footer from "../testing/components/Footer";
import type { SearchData } from "../types";

const Home: React.FC = () => {
  const [searchData, setSearchData] = useState<SearchData>({
    position: "",
    city: "",
    keywords: "",
  });

  return (
    <div className="relative min-h-screen">
      {/* FULL PAGE ANIMATED GRID BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-indigo-950" />

        {/* Animated grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            animation: "grid-move 20s linear infinite",
          }}
        />

        {/* Glowing orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute top-40 right-32 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-32 left-1/3 w-72 h-72 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          />
        </div>

        {/* Top gradient fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10">
        {/* Hero Section */}
        <HeroSection onSearch={setSearchData} />

        {/* Search Results Section */}
        <section id="search-results-section" className="relative">
          <OfferSectionWrapper searchData={searchData} />
        </section>

        {/* Footer */}
        <Footer />
      </div>

      {/* Bottom fade for smooth transition */}
      <div className="fixed bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none z-0" />

      {/* CSS Animations */}
      <style>{`
        @keyframes grid-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
