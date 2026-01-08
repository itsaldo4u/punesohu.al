// src/pages/JobsPage.tsx
import React, { useState } from "react";
import OfferSectionWrapper from "../ofertaPune/OfferSectionWrapper";
import SearchBar from "../testing/components/SearchBar"; // mbetet 100% i paprekur
import type { SearchData } from "../types";
import { motion } from "framer-motion";

const JobsPage: React.FC = () => {
  const [searchData, setSearchData] = useState<SearchData>({
    position: "",
    city: "",
    keywords: "",
  });

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background IDENTIK me HeroSection – orbs që lëvizin + gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950" />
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

      {/* Përmbajtja – pa asnjë ndryshim në SearchBar apo tekst */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Titulli i thjeshtë – siç e kishe ti më parë */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Oferta të Zgjedhura
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            {/* Numri do të vijë nga OfferSectionWrapper – ruajmë të njëjtin vend */}
            Kërkoni mes qindra ofertave aktive
          </p>
        </motion.div>

        {/* SearchBar – EXACT si në Home, pa kartë, pa Zap, pa asgjë tjetër */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-5xl mx-auto mb-16"
        >
          <SearchBar onSearch={setSearchData} />
        </motion.div>

        {/* Ofertat – me filtrat aktivë */}
        <OfferSectionWrapper searchData={searchData} />
      </div>

      {/* Fade poshtë – që të mos duket prerë */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
};

export default JobsPage;
