// src/testing/components/JobCard.tsx - FIXED VERSION
import React, { useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Clock,
  Building2,
  Calendar,
  TrendingUp,
  ArrowRight,
  Heart,
} from "lucide-react";
import type { JobOffer } from "../../types";
import { useUser } from "../../context/UserContext";
import { useAuth } from "../../context/AuthContext";

interface JobCardProps {
  offer: JobOffer;
  onClick?: () => void;
}

const API_BASE = "http://localhost:5000";

const CardStyles: React.FC = () => (
  <style id="dynamic-card-styles">
    {`
      @keyframes gradient-xy {
        0%, 100% { background-position: 0% 0%; }
        25% { background-position: 100% 0%; }
        50% { background-position: 100% 100%; }
        75% { background-position: 0% 100%; }
      }
      
      @keyframes spin-slow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      
      @keyframes spin-slow-reverse {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }
      
      .animate-gradient-xy {
        background-size: 400% 400%;
        animation: gradient-xy 4s ease infinite;
      }
      
      .animate-spin-slow {
        animation: spin-slow 20s linear infinite;
      }
      
      .animate-spin-slow-reverse {
        animation: spin-slow-reverse 25s linear infinite;
      }
      
      .animate-pulse-delay {
        animation-delay: 0.75s;
      }
      
      .bg-radial-yellow {
        background: radial-gradient(circle at 30% 20%, rgba(251, 191, 36, 0.1), transparent 50%);
      }
      
      .bg-radial-orange {
        background: radial-gradient(circle at 70% 80%, rgba(249, 115, 22, 0.1), transparent 50%);
      }
    `}
  </style>
);

const JobCard: React.FC<JobCardProps> = ({ offer, onClick }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { savedJobs, toggleSavedJob } = useUser();
  const viewTracked = useRef(false);

  const isSaved = savedJobs.includes(String(offer.id));
  const isJobseeker = user?.userType === "jobseeker";

  const isSponsorActive =
    offer.isSponsored && offer.sponsoredPaid && offer.status === "approved";

  // Track view ONCE per component mount
  useEffect(() => {
    if (viewTracked.current) return;

    viewTracked.current = true;

    const trackView = async () => {
      try {
        await fetch(`${API_BASE}/jobOffers/${offer.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            views: (offer.views || 0) + 1,
          }),
        });
      } catch (err) {
        console.warn("Failed to track view:", err);
      }
    };

    trackView();
  }, []); // Empty deps - run once on mount

  const trackClick = async (jobId: string) => {
    try {
      const response = await fetch(`${API_BASE}/jobOffers/${jobId}`);
      const job = await response.json();

      await fetch(`${API_BASE}/jobOffers/${jobId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clicks: (job.clicks || 0) + 1,
        }),
      });
    } catch (err) {
      console.warn("Failed to track click:", err);
    }
  };

  const handleClick = useCallback(() => {
    trackClick(String(offer.id)).catch((err) =>
      console.warn("Failed to track click:", err)
    );
    navigate(`/job-info/${offer.id}`);
  }, [navigate, offer.id]);

  const handleFavorite = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!user || !isJobseeker) return;
      toggleSavedJob(String(offer.id));
    },
    [user, isJobseeker, offer.id, toggleSavedJob]
  );

  const stopProp = (e: React.MouseEvent) => e.stopPropagation();

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

  const getGradient = (name: string) => {
    const grads = [
      "from-cyan-500 to-blue-500",
      "from-purple-500 to-pink-500",
      "from-green-500 to-emerald-500",
      "from-orange-500 to-red-500",
      "from-indigo-500 to-purple-500",
      "from-rose-500 to-pink-500",
    ];
    return grads[name.length % grads.length];
  };

  // SPONSORED CARD
  if (isSponsorActive) {
    return (
      <div className="group relative cursor-pointer rounded-xl overflow-hidden shadow-2xl shadow-yellow-500/10 hover:shadow-yellow-500/30 transition-all duration-500">
        <CardStyles />
        <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400 rounded-xl opacity-75 blur-sm group-hover:opacity-100 transition-opacity animate-gradient-xy"></div>

        <div
          role="button"
          tabIndex={0}
          onClick={handleClick}
          onKeyDown={(e) => e.key === "Enter" && handleClick()}
          className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-3 border border-yellow-500/20 group-hover:border-yellow-400/50 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 shadow-[0_0_30px_rgba(251,191,36,0.15)] group-hover:shadow-[0_0_50px_rgba(251,191,36,0.3)]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
            <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent animate-spin-slow"></div>
            <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-orange-500/10 via-transparent to-transparent animate-spin-slow-reverse"></div>
            <div className="absolute inset-0 bg-radial-yellow"></div>
            <div className="absolute inset-0 bg-radial-orange"></div>
          </div>

          <div className="relative flex gap-3">
            <div className="flex-shrink-0 relative">
              {offer.logo ? (
                <img
                  src={offer.logo}
                  alt={offer.company}
                  className="relative w-12 h-12 rounded-lg object-cover shadow-xl ring-1 ring-yellow-400/50"
                />
              ) : (
                <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-slate-900 font-bold text-sm shadow-xl ring-1 ring-yellow-400/50">
                  {getInitials(offer.company)}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3
                  onClick={stopProp}
                  className="text-base font-bold bg-gradient-to-r from-yellow-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent line-clamp-1 group-hover:from-yellow-100 group-hover:to-white transition-all"
                >
                  {offer.title}
                </h3>
                <div className="flex items-center gap-1.5">
                  <div
                    onClick={stopProp}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 text-xs font-bold shadow-lg shadow-yellow-500/50 animate-pulse"
                  >
                    <span>Sponsored</span>
                  </div>
                  {user && isJobseeker && (
                    <button
                      onClick={handleFavorite}
                      className={`p-1 rounded-full transition-all ${
                        isSaved
                          ? "text-red-500 bg-red-500/20"
                          : "text-gray-400 hover:text-red-400 hover:bg-red-500/10"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                      />
                    </button>
                  )}
                </div>
              </div>

              <div
                onClick={stopProp}
                className="flex items-center gap-1.5 text-xs text-yellow-200/90 mb-1.5 font-medium"
              >
                <Building2 className="w-3.5 h-3.5 text-yellow-400" />
                <span className="truncate">{offer.company}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-2">
                <div
                  onClick={stopProp}
                  className="flex items-center gap-1 px-2 py-1 bg-cyan-500/20 to-blue-500/20 text-cyan-300 rounded-lg text-xs font-medium ring-1 ring-cyan-400/30 backdrop-blur-sm"
                >
                  <MapPin className="w-3 h-3" /> {offer.location}
                </div>
                <div
                  onClick={stopProp}
                  className="flex items-center gap-1 px-2 py-1 bg-purple-500/20 to-pink-500/20 text-purple-300 rounded-lg text-xs font-medium ring-1 ring-purple-400/30 backdrop-blur-sm"
                >
                  <Clock className="w-3 h-3" /> {offer.type}
                </div>
              </div>

              {offer.description && (
                <div className="relative mt-1 max-h-5 overflow-hidden">
                  <p
                    onClick={stopProp}
                    className="text-xs text-gray-300 leading-relaxed line-clamp-1 pr-8"
                  >
                    {offer.description}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between text-xs mt-1">
                <div className="flex items-center gap-3">
                  {offer.salary && (
                    <div
                      onClick={stopProp}
                      className="flex items-center gap-1 text-green-400 font-semibold"
                    >
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>{offer.salary}</span>
                    </div>
                  )}
                  {offer.postedDate && (
                    <div
                      onClick={stopProp}
                      className="flex items-center gap-1 text-gray-400"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>
                        {new Date(offer.postedDate).toLocaleDateString(
                          "sq-AL",
                          {
                            day: "numeric",
                            month: "short",
                          }
                        )}
                      </span>
                    </div>
                  )}
                </div>
                <div className="relative opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 z-20">
                  <button
                    onClick={handleClick}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 text-xs font-bold rounded-lg shadow-lg shadow-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/60 active:scale-95 transition-all"
                  >
                    Shiko
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // NORMAL CARD
  return (
    <div className="group relative cursor-pointer rounded-xl overflow-hidden shadow-lg shadow-slate-900/20">
      <CardStyles />

      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => e.key === "Enter" && handleClick()}
        className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-md rounded-xl p-3 border border-white/10 group-hover:border-cyan-500/40 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <div className="relative flex gap-3">
          <div className="flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
            {offer.logo ? (
              <img
                src={offer.logo}
                alt={offer.company}
                className="w-12 h-12 rounded-lg object-cover shadow-md"
              />
            ) : (
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getGradient(
                  offer.company
                )} flex items-center justify-center text-white font-bold text-sm shadow-lg`}
              >
                {getInitials(offer.company)}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3
                onClick={stopProp}
                className="text-base font-bold text-white line-clamp-1 group-hover:text-cyan-400 transition-colors"
              >
                {offer.title}
              </h3>
              {user && isJobseeker && (
                <button
                  onClick={handleFavorite}
                  className={`p-1 rounded-full transition-all ${
                    isSaved
                      ? "text-red-500 bg-red-500/20"
                      : "text-gray-400 hover:text-red-400 hover:bg-red-500/10"
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                  />
                </button>
              )}
            </div>

            <div
              onClick={stopProp}
              className="flex items-center gap-1 text-xs text-gray-400 mb-1.5"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span className="truncate">{offer.company}</span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-2">
              <div
                onClick={stopProp}
                className="flex items-center gap-1 px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded text-xs font-medium backdrop-blur-sm"
              >
                <MapPin className="w-3 h-3" />
                {offer.location}
              </div>
              <div
                onClick={stopProp}
                className="flex items-center gap-1 px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs font-medium backdrop-blur-sm"
              >
                <Clock className="w-3 h-3" />
                {offer.type}
              </div>
            </div>

            {offer.description && (
              <div className="relative mt-1 max-h-5 overflow-hidden">
                <p
                  onClick={stopProp}
                  className="text-xs text-gray-400 leading-relaxed line-clamp-1 pr-8"
                >
                  {offer.description}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between text-xs mt-1">
              <div className="flex items-center gap-3">
                {offer.salary && (
                  <div
                    onClick={stopProp}
                    className="flex items-center gap-1 text-green-400"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span className="font-medium">{offer.salary}</span>
                  </div>
                )}
                {offer.postedDate && (
                  <div
                    onClick={stopProp}
                    className="flex items-center gap-1 text-gray-500"
                  >
                    <Calendar className="w-3 h-3" />
                    <span>
                      {new Date(offer.postedDate).toLocaleDateString("sq-AL", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                )}
              </div>
              <div className="relative opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 z-20">
                <button
                  onClick={handleClick}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-medium rounded-lg shadow-lg hover:shadow-cyan-500/50 active:scale-95 transition-all"
                >
                  Shiko
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
