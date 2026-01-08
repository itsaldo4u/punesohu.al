// src/ofertaPune/OfferSectionWrapper.tsx
import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import OfferSection from "./OfferSection";
import type { JobOffer, Category, City, Company, SearchData } from "../types";
import { Loader2, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";

const API_BASE = "http://localhost:5000";

interface OfferSectionWrapperProps {
  externalOffers?: JobOffer[];
  externalCategories?: Category[];
  externalCities?: City[];
  externalCompanies?: Company[];
  searchData?: SearchData;
}

const OfferSectionWrapper: React.FC<OfferSectionWrapperProps> = ({
  externalOffers,
  externalCategories,
  externalCities,
  externalCompanies,
  searchData,
}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCity = searchParams.get("location") ?? "";
  const urlCategory = searchParams.get("category") ?? "";
  const urlCompany = searchParams.get("company") ?? "";

  const [offers, setOffers] = useState<JobOffer[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // PAGINIMI
  const [currentPage, setCurrentPage] = useState(1);
  const offersPerPage = 10;

  useEffect(() => {
    // Nëse vijnë nga props (p.sh. për search results) – përdori ato direkt
    if (
      externalOffers &&
      externalCategories &&
      externalCities &&
      externalCompanies
    ) {
      setOffers(externalOffers);
      setCategories(externalCategories);
      setCities(externalCities);
      setCompanies(externalCompanies);
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const jobsRes = await axios.get<JobOffer[]>(`${API_BASE}/jobOffers`);
        const jobsData = jobsRes.data;

        // Numërimet
        const categoryCountMap: Record<string, number> = {};
        const cityCountMap: Record<string, number> = {};
        const companyCountMap: Record<string, number> = {};

        jobsData.forEach((job) => {
          if (job.category)
            categoryCountMap[job.category] =
              (categoryCountMap[job.category] || 0) + 1;
          if (job.location)
            cityCountMap[job.location] = (cityCountMap[job.location] || 0) + 1;
          if (job.company)
            companyCountMap[job.company] =
              (companyCountMap[job.company] || 0) + 1;
        });

        setOffers(jobsData);

        // Kategori
        const categoryNames = jobsData
          .map((job) => job.category)
          .filter(
            (cat): cat is string => typeof cat === "string" && cat.trim() !== ""
          );
        const uniqueCategories = Array.from(new Set(categoryNames)).sort();

        setCategories(
          uniqueCategories.map((name, index) => ({
            id: index + 1,
            name,
            count: categoryCountMap[name] || 0,
          }))
        );

        // Qytete
        const cityNames = jobsData
          .map((job) => job.location)
          .filter(
            (loc): loc is string => typeof loc === "string" && loc.trim() !== ""
          );
        const uniqueCities = Array.from(new Set(cityNames)).sort();

        setCities(
          uniqueCities.map((name, index) => ({
            id: index + 1,
            name,
            count: cityCountMap[name] || 0,
          }))
        );

        // Kompani
        const companyNames = jobsData
          .map((job) => job.company)
          .filter(
            (comp): comp is string =>
              typeof comp === "string" && comp.trim() !== ""
          );
        const uniqueCompanies = Array.from(new Set(companyNames)).sort();

        setCompanies(
          uniqueCompanies.map((name, index) => ({
            id: index + 1,
            name,
            count: companyCountMap[name] || 0,
          }))
        );
      } catch (err) {
        setError("Gabim gjatë ngarkimit të ofertave të punës.");
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [externalOffers, externalCategories, externalCities, externalCompanies]);

  const filteredOffers = useMemo(() => {
    let list = offers;

    if (urlCity) {
      list = list.filter((j) =>
        j.location?.toLowerCase().includes(urlCity.toLowerCase())
      );
    }
    if (urlCategory) {
      list = list.filter((j) =>
        j.category?.toLowerCase().includes(urlCategory.toLowerCase())
      );
    }
    if (urlCompany) {
      list = list.filter((j) =>
        j.company?.toLowerCase().includes(urlCompany.toLowerCase())
      );
    }

    if (searchData?.position || searchData?.city || searchData?.keywords) {
      const { position = "", city = "", keywords = "" } = searchData || {};
      const lp = position.toLowerCase();
      const lc = city.toLowerCase();
      const lk = keywords.toLowerCase();

      list = list.filter((job) => {
        const matchPos = !lp || job.title.toLowerCase().includes(lp);
        const matchCity = !lc || job.location?.toLowerCase().includes(lc);
        const matchKw =
          !lk ||
          job.title.toLowerCase().includes(lk) ||
          job.description?.toLowerCase().includes(lk) ||
          (job.requirements || []).some((r) => r.toLowerCase().includes(lk));

        return matchPos && matchCity && matchKw;
      });
    }

    return list;
  }, [offers, urlCity, urlCategory, urlCompany, searchData]);

  // PAGINIMI – 10 për faqe
  const totalOffers = filteredOffers.length;
  const totalPages = Math.max(1, Math.ceil(totalOffers / offersPerPage));
  const paginatedOffers = filteredOffers.slice(
    (currentPage - 1) * offersPerPage,
    currentPage * offersPerPage
  );

  // Reset faqen në 1 kur ndryshon filtri ose kërkimi
  useEffect(() => {
    setCurrentPage(1);
  }, [totalOffers]);

  const setFilter = (key: "city" | "category" | "company", value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
    setCurrentPage(1); // e rëndësishme!
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setCurrentPage(1);
  };

  const handleJobClick = (job: JobOffer) => {
    navigate(`/job-info/${job.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-[600px] flex items-center justify-center">
        <div className="flex items-center gap-3 text-cyan-400">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-xl font-medium">Po ngarkohen ofertat...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[600px] flex items-center justify-center p-4">
        <div className="text-center p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <p className="text-xl font-semibold text-red-400 mb-2">Gabim</p>
          <p className="text-gray-400">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Provo përsëri
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Ofertat me paginim */}
      <OfferSection
        offers={paginatedOffers}
        categories={categories}
        cities={cities}
        companies={companies}
        onJobClick={handleJobClick}
        setFilter={setFilter}
        clearAllFilters={clearAllFilters}
        activeFilters={{
          city: urlCity,
          category: urlCategory,
          company: urlCompany,
        }}
      />

      {/* PAGINIMI – I BUKUR, MINIMAL DHE PROFESIONAL */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4 py-7">
          <p className="text-sm text-gray-400">
            Duke shfaqur {paginatedOffers.length} nga {totalOffers} oferta
          </p>

          <div className="flex items-center gap-2">
            {/* Mbrapa */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Numrat e faqeve */}
            <div className="flex gap-1.5">
              {Array.from({ length: Math.min(totalPages, 9) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 9) {
                  pageNum = i + 1;
                } else if (currentPage <= 5) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 4) {
                  pageNum = totalPages - 8 + i;
                } else {
                  pageNum = currentPage - 4 + i;
                }

                if (pageNum > totalPages || pageNum < 1) return null;

                const isCurrent = pageNum === currentPage;

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                      isCurrent
                        ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg"
                        : "bg-white/5 border border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* ... kur ka shumë faqe */}
              {totalPages > 9 && currentPage < totalPages - 4 && (
                <>
                  <span className="px-3 text-gray-500">...</span>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-sm font-medium"
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>

            {/* Para */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default OfferSectionWrapper;
