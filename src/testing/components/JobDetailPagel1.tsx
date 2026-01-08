// src/pages/JobDetailPage.tsx - FIXED VERSION
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useUser } from "../../context/UserContext";
import {
  ArrowLeft,
  MapPin,
  Building2,
  Briefcase,
  Calendar,
  DollarSign,
  Clock,
  Star,
  Eye,
  CheckCircle2,
  Users,
  Mail,
  Phone,
  Heart,
  AlertCircle,
} from "lucide-react";
import type { JobOffer } from "../../types";
import db from "../../../db.json";
import { motion } from "framer-motion";
import ImprovedApplyModal from "../../accounts/user/ImprovedApplyModal";

const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { savedJobs, toggleSavedJob } = useUser();

  const [applyModalJob, setApplyModalJob] = useState<JobOffer | null>(null);

  // Track views only once per page load
  const viewsIncrementedRef = useRef(false);

  const job = useMemo(() => {
    return db.jobOffers?.find((offer) => String(offer.id) === String(id)) as
      | JobOffer
      | undefined;
  }, [id]);

  const isSponsorActive =
    job?.isSponsored && job?.sponsoredPaid && job?.status === "approved";

  const isJobseeker = user?.userType === "jobseeker";

  // Increment views ONCE when page loads
  useEffect(() => {
    if (!job?.id || viewsIncrementedRef.current) return;

    viewsIncrementedRef.current = true;

    const incrementViews = async () => {
      try {
        await fetch(`http://localhost:5000/jobOffers/${job.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            views: (job.views || 0) + 1,
          }),
        });
      } catch (err) {
        console.warn("Failed to increment views:", err);
      }
    };

    incrementViews();
  }, []); // Empty deps - run once on mount

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-slate-950 to-indigo-950">
        <div className="text-center p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <p className="text-xl font-medium text-gray-300 mb-4">
            Oferta nuk u gjet
          </p>
          <button
            onClick={() => navigate(-1)}
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2 mx-auto transition"
          >
            <ArrowLeft size={18} /> Kthehu mbrapa
          </button>
        </div>
      </div>
    );
  }

  const handleApplyClick = () => {
    if (!user) {
      navigate("/login", {
        state: { message: "Duhet të kyçesh për të aplikuar!" },
      });
      return;
    }
    setApplyModalJob(job);
  };

  const handleCloseModal = () => {
    setApplyModalJob(null);
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user || !isJobseeker) return;
    toggleSavedJob(String(job.id));
  };

  return (
    <>
      <div className="h-16"></div>

      <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-indigo-950">
        {job.coverImage && (
          <div className="relative w-full h-64 md:h-80 overflow-hidden">
            <img
              src={job.coverImage}
              alt={job.company}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black"></div>
          </div>
        )}

        <div
          className={`relative overflow-hidden border-b border-white/10 ${
            job.coverImage ? "-mt-32 relative z-10" : ""
          }`}
        >
          {isSponsorActive && (
            <div className="absolute inset-0 opacity-30 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 via-orange-600/20 to-yellow-600/20 animate-gradient-xy"></div>
              <div className="absolute inset-0 bg-radial-yellow"></div>
              <div className="absolute inset-0 bg-radial-orange"></div>
            </div>
          )}

          <div
            className={`relative backdrop-blur-sm ${
              isSponsorActive
                ? "bg-gradient-to-r from-yellow-900/10 via-orange-900/10 to-yellow-900/10"
                : "bg-gradient-to-r from-cyan-900/20 via-purple-900/20 to-indigo-900/20"
            }`}
          >
            <div className="max-w-6xl mx-auto px-4 py-8">
              <button
                onClick={handleGoBack}
                className={`flex items-center gap-2 font-medium mb-6 transition-all hover:gap-3 ${
                  isSponsorActive
                    ? "text-yellow-300 hover:text-yellow-200"
                    : "text-cyan-400 hover:text-cyan-300"
                }`}
              >
                <ArrowLeft size={20} />
                Kthehu mbrapa
              </button>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0">
                  <div
                    className={`w-24 h-24 rounded-2xl border flex items-center justify-center overflow-hidden shadow-2xl transition-all ${
                      isSponsorActive
                        ? "bg-gradient-to-br from-yellow-400/20 to-orange-500/20 border-yellow-500/40 ring-2 ring-yellow-400/50 shadow-yellow-500/30"
                        : "bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-white/10"
                    }`}
                  >
                    {job.logo ? (
                      <img
                        src={job.logo}
                        alt={job.company}
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    ) : (
                      <Building2
                        className={`w-12 h-12 ${
                          isSponsorActive ? "text-yellow-400" : "text-cyan-400"
                        }`}
                      />
                    )}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <h1 className="text-3xl md:text-4xl font-bold text-white">
                      {job.title}
                    </h1>

                    {isSponsorActive && (
                      <span className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-slate-900 text-sm font-bold shadow-lg shadow-yellow-500/50 animate-pulse">
                        <Star size={16} className="fill-current" />
                        Sponsorizuar
                      </span>
                    )}

                    {user && isJobseeker && (
                      <button
                        onClick={handleToggleSave}
                        className={`ml-auto p-3 rounded-full transition-all ${
                          savedJobs.includes(String(job.id))
                            ? "text-red-500 bg-red-500/20"
                            : "text-gray-400 hover:text-red-400 hover:bg-red-500/10"
                        }`}
                      >
                        <Heart
                          className={`w-6 h-6 ${
                            savedJobs.includes(String(job.id))
                              ? "fill-current"
                              : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-gray-300 mb-4">
                    <span className="flex items-center gap-2">
                      <Building2
                        size={18}
                        className={
                          isSponsorActive ? "text-yellow-300" : "text-cyan-400"
                        }
                      />
                      <span className="font-medium">{job.company}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin
                        size={18}
                        className={
                          isSponsorActive
                            ? "text-orange-300"
                            : "text-purple-400"
                        }
                      />
                      {job.location}
                    </span>
                    {job.type && (
                      <span className="flex items-center gap-2">
                        <Briefcase
                          size={18}
                          className={
                            isSponsorActive ? "text-amber-300" : "text-pink-400"
                          }
                        />
                        {job.type}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {job.salary && (
                      <div
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                          isSponsorActive
                            ? "bg-yellow-500/10 border-yellow-500/30"
                            : "bg-green-500/10 border-green-500/20"
                        }`}
                      >
                        <DollarSign
                          size={16}
                          className={
                            isSponsorActive
                              ? "text-yellow-400"
                              : "text-green-400"
                          }
                        />
                        <span
                          className={`text-sm font-semibold ${
                            isSponsorActive
                              ? "text-yellow-300"
                              : "text-green-300"
                          }`}
                        >
                          {job.salary}
                        </span>
                      </div>
                    )}
                    {job.views !== undefined && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                        <Eye size={16} className="text-blue-400" />
                        <span className="text-sm text-blue-300">
                          {job.views} shikime
                        </span>
                      </div>
                    )}
                    {job.applicationsCount !== undefined && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                        <Users size={16} className="text-purple-400" />
                        <span className="text-sm text-purple-300">
                          {job.applicationsCount} aplikime
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {job.description && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                >
                  <h2 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
                    Përshkrimi i Punës
                  </h2>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {job.description}
                  </p>
                </motion.div>
              )}

              {job.requirements && job.requirements.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                >
                  <h2 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                    <CheckCircle2 size={20} />
                    Kërkesat
                  </h2>
                  <ul className="space-y-3">
                    {job.requirements.map((req, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="leading-relaxed">{req}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              <div className="lg:hidden">
                <button
                  onClick={handleApplyClick}
                  className={`w-full py-4 font-bold rounded-xl shadow-xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-3 text-lg ${
                    isSponsorActive
                      ? "bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-slate-900 shadow-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/70"
                      : "bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white shadow-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/50"
                  }`}
                >
                  Apliko Tani
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hidden lg:block sticky top-24"
              >
                <button
                  onClick={handleApplyClick}
                  className={`w-full py-4 font-bold rounded-xl shadow-xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-3 text-lg ${
                    isSponsorActive
                      ? "bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-slate-900 shadow-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/70"
                      : "bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white shadow-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/50"
                  }`}
                >
                  Apliko Tani
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
              >
                <h3 className="text-lg font-bold text-white mb-4">
                  Detaje të Ofertës
                </h3>
                <div className="space-y-4">
                  {job.type && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Tipi i Punës</p>
                        <p className="text-sm font-semibold text-white">
                          {job.type}
                        </p>
                      </div>
                    </div>
                  )}

                  {job.category && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Kategoria</p>
                        <p className="text-sm font-semibold text-white">
                          {job.category}
                        </p>
                      </div>
                    </div>
                  )}

                  {job.postedDate && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-orange-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Publikuar më</p>
                        <p className="text-sm font-semibold text-white">
                          {new Date(job.postedDate).toLocaleDateString(
                            "sq-AL",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            }
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {job.location && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-500/10 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-pink-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Lokacioni</p>
                        <p className="text-sm font-semibold text-white">
                          {job.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
              >
                <h3 className="text-lg font-bold text-white mb-4">
                  Rreth Kompanisë
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Emri</p>
                      <p className="text-sm font-semibold text-white">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="text-sm font-semibold text-white">
                        {job.employerEmail || "info@company.com"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-pink-500/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-pink-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Kontakto</p>
                      <p className="text-sm font-semibold text-white">
                        {job.phone || "-"}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {applyModalJob && user && (
        <ImprovedApplyModal
          job={applyModalJob}
          onClose={handleCloseModal}
          userId={String(user.id)}
          userEmail={user.email || ""}
          onSuccess={() => {
            console.log("Aplikimi u dërgua me sukses nga JobDetailPage!");
          }}
        />
      )}
    </>
  );
};

export default JobDetailPage;
