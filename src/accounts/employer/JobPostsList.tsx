// ============================================
// JobPostsList.tsx - OPTIMIZED WITH REDUCED PADDING
// ============================================

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Edit,
  Trash2,
  Eye,
  Star,
  TrendingUp,
  Users,
  AlertCircle,
  Calendar,
} from "lucide-react";
import type { JobOffer } from "../../types";

interface Props {
  jobs: JobOffer[];
  onEdit?: (job: JobOffer) => void;
  onDelete?: (id: number | string) => Promise<void> | void;
}

const JobPostsList: React.FC<Props> = ({ jobs, onEdit, onDelete }) => {
  const handleDelete = async (id: number | string) => {
    if (
      window.confirm(
        "Je i sigurt që do ta fshish këtë ofertë pune përgjithmonë?"
      )
    ) {
      try {
        await onDelete?.(id);
      } catch (err) {
        console.error("Gabim gjatë fshirjes:", err);
        alert("Gabim gjatë fshirjes. Provo përsëri.");
      }
    }
  };

  if (!jobs || jobs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <div>
            <p className="text-lg text-gray-400 mb-1">
              Nuk ka asnjë ofertë për momentin.
            </p>
            <p className="text-sm text-gray-500">
              Kliko "Shto Ofertë" për të krijuar ofertën e parë!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Postimet e Mia ({jobs.length})
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            {jobs.filter((j) => j.status === "approved").length} të aproruara ·{" "}
            {jobs.filter((j) => j.status === "pending").length} në pritje
          </p>
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-3">
        {jobs.map((job, i) => {
          const views = job.views ?? 0;
          const applications = job.applicationsCount ?? 0;
          const isSponsored = job.isSponsored ?? false;
          const isPending = job.status === "pending";
          const isRejected = job.status === "rejected";

          return (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className={`group relative bg-white/5 backdrop-blur-xl border rounded-xl p-4 transition-all duration-300 ${
                isPending
                  ? "border-yellow-500/30 hover:border-yellow-500/50"
                  : isRejected
                  ? "border-red-500/30 hover:border-red-500/50"
                  : "border-white/10 hover:bg-white/8 hover:border-cyan-500/50"
              }`}
            >
              {/* Status Badges */}
              {((isSponsored && job.sponsoredPaid) ||
                isPending ||
                isRejected) && (
                <div className="absolute -top-2.5 left-4 flex gap-2">
                  {isSponsored && job.sponsoredPaid && (
                    <div className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold rounded-full flex items-center gap-1 shadow-lg">
                      <Star className="w-3 h-3 fill-current" /> VIP
                    </div>
                  )}
                  {isPending && (
                    <div className="px-3 py-1 bg-yellow-500/20 border border-yellow-500 text-yellow-300 text-xs font-bold rounded-full">
                      ⏳ NË PRITJE
                    </div>
                  )}
                  {isRejected && (
                    <div className="px-3 py-1 bg-red-500/20 border border-red-500 text-red-300 text-xs font-bold rounded-full">
                      ❌ REFUZUAR
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mt-2 lg:mt-0">
                {/* Job Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition truncate">
                    {job.title || "Pa titull"}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                    <span className="flex items-center gap-1 text-cyan-300">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location || "Pa lokacion"}
                    </span>
                    <span className="flex items-center gap-1 text-purple-300">
                      <Clock className="w-3.5 h-3.5" />
                      {job.type || "Pa tip"}
                    </span>
                    {job.salary && (
                      <span className="text-green-400 font-semibold bg-green-500/10 px-2 py-0.5 rounded-full">
                        {job.salary}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      {views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-purple-400" />
                      {applications}
                    </span>
                    {isSponsored && job.sponsoredPaid && (
                      <span className="flex items-center gap-1 text-yellow-400">
                        <TrendingUp className="w-3.5 h-3.5" />
                        +500%
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(
                        job.postedDate || Date.now()
                      ).toLocaleDateString("sq-AL", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>

                  <p className="mt-2 text-gray-400 text-xs line-clamp-2 leading-relaxed">
                    {job.description || "Pa përshkrim të shtuar."}
                  </p>

                  {/* VIP Request Pending */}
                  {isSponsored && !job.sponsoredPaid && (
                    <div className="mt-2 p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-xs text-yellow-300 flex items-start gap-2">
                      <Clock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                      <span>
                        VIP i kërkuar - Në pritje të konfirmimit nga Admin
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex lg:flex-col items-center gap-2">
                  <button
                    onClick={() => onEdit?.(job)}
                    className="p-2 bg-white/5 rounded-lg hover:bg-blue-500/20 text-blue-400 transition-all hover:scale-110"
                    title="Modifiko"
                  >
                    <Edit className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(job.id)}
                    className="p-2 bg-white/5 rounded-lg hover:bg-red-500/20 text-red-400 transition-all hover:scale-110"
                    title="Fshi"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <a
                    href={`/job-info/${job.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg text-white transition-all hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-110"
                    title="Shiko Ofertën"
                  >
                    <Eye className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default JobPostsList;
