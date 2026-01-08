// src/ofertaPune/OfferSection.tsx - MODERN & BEAUTIFUL VERSION
import React from "react";
import JobCard from "../testing/components/JobCard";
import CategoryList from "../testing/components/CategoryList";
import CityList from "../testing/components/CityList";
import CompanyList from "../testing/components/CompanyList";
import AdSpace from "../testing/components/AdSpace";
import type { JobOffer, Category, City, Company } from "../types";
import { motion } from "framer-motion";
import { Briefcase, Filter, X } from "lucide-react";
import HorizontalAdBanner from "../testing/components/HorizontalAdBanner";

interface OfferSectionProps {
  offers: JobOffer[];
  categories: Category[];
  cities: City[];
  companies: Company[];
  onJobClick?: (job: JobOffer) => void;
  setFilter: (key: "city" | "category" | "company", value: string) => void;
  clearAllFilters: () => void;
  activeFilters: { city: string; category: string; company: string };
}

const OfferSection: React.FC<OfferSectionProps> = ({
  offers,
  cities,
  companies,
  onJobClick,
  setFilter,
  clearAllFilters,
  activeFilters,
}) => {
  const sortedOffers = React.useMemo(() => {
    return [...offers].sort((a, b) => {
      const aIsVip =
        a.isSponsored && a.sponsoredPaid && a.status === "approved";
      const bIsVip =
        b.isSponsored && b.sponsoredPaid && b.status === "approved";

      if (aIsVip && !bIsVip) return -1;
      if (!aIsVip && bIsVip) return 1;

      const dateA = a.postedDate ? new Date(a.postedDate).getTime() : 0;
      const dateB = b.postedDate ? new Date(b.postedDate).getTime() : 0;
      return dateB - dateA;
    });
  }, [offers]);

  const hasActiveFilters =
    activeFilters.city || activeFilters.category || activeFilters.company;

  return (
    <section className="relative min-h-screen">
      {/* ANIMATED GRID BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            animation: "grid-float 20s linear infinite",
          }}
        />

        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-black via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10">
        <HorizontalAdBanner />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid lg:grid-cols-12 gap-6">
            {/* SIDEBAR - Modern Glass Cards */}
            <aside className="lg:col-span-3 space-y-4">
              <div className="sticky top-24 space-y-4">
                {/* Filter Header */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between mb-2"
                >
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Filter className="w-5 h-5" />
                    <h2 className="text-lg font-bold">Filtrat</h2>
                  </div>
                  {hasActiveFilters && (
                    <button
                      onClick={clearAllFilters}
                      className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 transition"
                    >
                      <X className="w-3.5 h-3.5" />
                      Pastro
                    </button>
                  )}
                </motion.div>

                {/* Category Filter */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                >
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    Kategoritë
                  </h3>
                  <CategoryList
                    jobOffers={offers}
                    setFilter={setFilter}
                    activeCategory={activeFilters.category}
                  />
                </motion.div>

                {/* City Filter */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                >
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                    Qytetet
                  </h3>
                  <CityList
                    cities={cities}
                    setFilter={setFilter}
                    activeCity={activeFilters.city}
                  />
                </motion.div>

                {/* Company Filter */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                >
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                    Kompanitë
                  </h3>
                  <CompanyList
                    companies={companies}
                    setFilter={setFilter}
                    activeCompany={activeFilters.company}
                  />
                </motion.div>
              </div>
            </aside>

            {/* JOB LISTINGS - Center Column */}
            <div className="lg:col-span-6">
              {sortedOffers.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center min-h-[500px]"
                >
                  <div className="text-center">
                    <div className="relative inline-block mb-6">
                      <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>
                      <div className="relative w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/10">
                        <Briefcase className="w-12 h-12 text-cyan-400" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Nuk u gjet asnjë ofertë
                    </h3>
                    <p className="text-gray-400 mb-6">
                      Provo të ndryshosh filtrat ose kërko diçka tjetër
                    </p>
                    {hasActiveFilters && (
                      <button
                        onClick={clearAllFilters}
                        className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                      >
                        Pastro Filtrat
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {sortedOffers.map((offer, i) => (
                    <motion.div
                      key={offer.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.4 }}
                    >
                      <JobCard
                        offer={offer}
                        onClick={() => onJobClick?.(offer)}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* AD SPACE - Right Sidebar */}
            <aside className="lg:col-span-3">
              <div className="sticky top-24">
                <AdSpace />
              </div>
            </aside>
          </div>
        </div>

        <HorizontalAdBanner />
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes grid-float {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }
      `}</style>
    </section>
  );
};

export default OfferSection;
