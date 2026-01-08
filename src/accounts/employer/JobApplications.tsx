// ============================================
// JobApplications.tsx - IMPROVED STATUS MANAGEMENT
// ============================================

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Search,
  Mail,
  Loader2,
  User,
  Briefcase,
  Eye,
  MessageSquare,
  ChevronDown,
  Calendar,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import type { Application } from "../../types";

interface Props {
  applications: Application[];
}

type Status = "pending" | "reviewed" | "interview" | "approved" | "rejected";

const statusConfig: Record<Status, any> = {
  pending: {
    label: "Në Pritje",
    color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
    icon: <Clock className="w-4 h-4" />,
    description: "Aplikimi i ri, nuk është shqyrtuar ende",
  },
  reviewed: {
    label: "Shqyrtuar",
    color: "bg-blue-500/20 text-blue-400 border-blue-500/40",
    icon: <Eye className="w-4 h-4" />,
    description: "CV-ja është shqyrtuar",
  },
  interview: {
    label: "Intervistë",
    color: "bg-purple-500/20 text-purple-400 border-purple-500/40",
    icon: <Calendar className="w-4 h-4" />,
    description: "Kandidati është ftuar për intervistë",
  },
  approved: {
    label: "Pranuar",
    color: "bg-green-500/20 text-green-400 border-green-500/40",
    icon: <CheckCircle className="w-4 h-4" />,
    description: "Kandidati është pranuar për pozicionin",
  },
  rejected: {
    label: "Refuzuar",
    color: "bg-red-500/20 text-red-400 border-red-500/40",
    icon: <XCircle className="w-4 h-4" />,
    description: "Aplikimi është refuzuar",
  },
};

// Status workflow steps
const statusWorkflow: Status[] = [
  "pending",
  "reviewed",
  "interview",
  "approved",
];

const JobApplications: React.FC<Props> = ({ applications: propApps }) => {
  const { user } = useAuth();
  const [applications, setApplications] = useState(propApps);
  const [filterStatus, setFilterStatus] = useState<Status | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [updatingId, setUpdatingId] = useState<string | number | null>(null);
  const [myJobIds, setMyJobIds] = useState<string[]>([]);
  const [selectedApp, setSelectedApp] = useState<string | number | null>(null);

  // Fetch my job IDs
  useEffect(() => {
    const fetchMyJobs = async () => {
      if (!user) return;

      try {
        const res = await fetch("http://localhost:5000/jobOffers");
        if (!res.ok) return;

        const allJobs = await res.json();
        const myJobs = allJobs.filter((job: any) => {
          const matchesId = String(job.employerId) === String(user.id);
          const matchesEmail =
            (job.employerEmail || "").toLowerCase() ===
            (user.email || "").toLowerCase();
          return matchesId || matchesEmail;
        });

        const jobIds = myJobs.map((job: any) => String(job.id));
        setMyJobIds(jobIds);
      } catch (err) {
        console.error("Error fetching my jobs:", err);
      }
    };

    fetchMyJobs();
  }, [user]);

  // Auto-refresh applications
  useEffect(() => {
    if (myJobIds.length === 0) return;

    const refresh = async () => {
      try {
        const res = await fetch("http://localhost:5000/applications");
        if (!res.ok) return;

        const allApps = await res.json();
        const myApps = allApps.filter((app: Application) =>
          myJobIds.includes(String(app.jobId))
        );

        setApplications(myApps);
      } catch (err) {
        console.log("Auto-refresh failed:", err);
      }
    };

    refresh();
    const interval = setInterval(refresh, 8000);
    return () => clearInterval(interval);
  }, [myJobIds]);

  const filteredApps = applications.filter((app) => {
    const status = (app.status as Status) || "pending";
    const matchesStatus = filterStatus === "all" || status === filterStatus;

    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      (app.jobTitle || "").toLowerCase().includes(searchLower) ||
      (app.candidate || "").toLowerCase().includes(searchLower) ||
      (app.candidateEmail || "").toLowerCase().includes(searchLower);

    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (id: string | number, newStatus: Status) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`http://localhost:5000/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("PATCH failed");

      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
      );
      setSelectedApp(null); // Close dropdown after selection
    } catch (err) {
      alert("Gabim! Statusi nuk u përditësua.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getCandidateName = (app: Application) => {
    if (app.candidate) return app.candidate;
    if (app.candidateEmail) return app.candidateEmail.split("@")[0];
    if (app.userId) return `Kandidat ${app.userId.slice(0, 6)}`;
    return "Anonim";
  };

  const getNextStatus = (currentStatus: Status): Status | null => {
    const currentIndex = statusWorkflow.indexOf(currentStatus);
    if (currentIndex === -1 || currentIndex === statusWorkflow.length - 1) {
      return null;
    }
    return statusWorkflow[currentIndex + 1];
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Aplikimet ({applications.length})
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Menaxho kandidatët për ofertat tuaja
          </p>
        </div>

        <div className="flex gap-2 flex-wrap w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Kërko..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm placeholder-gray-500 focus:border-cyan-400 transition w-full sm:w-52"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm appearance-none cursor-pointer"
          >
            <option value="all">Të Gjitha</option>
            {Object.entries(statusConfig).map(([key, val]) => (
              <option key={key} value={key}>
                {val.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-3">
        {filteredApps.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">Nuk ka aplikime ende për punët tuaja.</p>
            {searchTerm && (
              <p className="text-xs mt-1">
                Provo të heqësh filtrat e kërkimit.
              </p>
            )}
          </div>
        ) : (
          filteredApps.map((app) => {
            const status = (app.status as Status) || "pending";
            const config = statusConfig[status];
            const nextStatus = getNextStatus(status);

            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex flex-col lg:flex-row justify-between gap-4">
                  {/* Candidate Info */}
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {getCandidateName(app).charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-white">
                        {getCandidateName(app)}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mt-1">
                        {app.candidateEmail && (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">
                              {app.candidateEmail}
                            </span>
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3 flex-shrink-0" />
                          <span className="text-cyan-300">
                            {app.jobTitle || "Punë pa titull"}
                          </span>
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(app.appliedDate).toLocaleDateString("sq-AL", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Status Management */}
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    {/* Current Status Badge */}
                    <div
                      className={`px-2.5 py-1.5 rounded-lg border ${config.color} flex items-center gap-2`}
                    >
                      {updatingId === app.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        config.icon
                      )}
                      <div className="flex-1">
                        <p className="text-xs font-semibold">{config.label}</p>
                        <p className="text-[10px] opacity-75 leading-tight">
                          {config.description}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-1.5">
                      {/* Next Step Button (if applicable) */}
                      {nextStatus &&
                        status !== "approved" &&
                        status !== "rejected" && (
                          <button
                            onClick={() =>
                              handleStatusChange(app.id, nextStatus)
                            }
                            disabled={updatingId === app.id}
                            className="flex-1 px-2.5 py-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-xs font-semibold rounded-lg hover:shadow-lg disabled:opacity-50 transition flex items-center justify-center gap-1"
                          >
                            {updatingId === app.id ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <>
                                <CheckCircle className="w-3 h-3" />
                                {statusConfig[nextStatus].label}
                              </>
                            )}
                          </button>
                        )}

                      {/* Status Dropdown */}
                      <div className="relative z-50">
                        <button
                          onClick={() =>
                            setSelectedApp(
                              selectedApp === app.id ? null : app.id
                            )
                          }
                          disabled={updatingId === app.id}
                          className="px-2.5 py-1.5 bg-white/5 border border-white/10 text-white text-xs font-medium rounded-lg hover:bg-white/10 disabled:opacity-50 transition flex items-center gap-1"
                        >
                          <span>Ndrysho</span>
                          <ChevronDown className="w-3 h-3" />
                        </button>

                        {/* Dropdown Menu */}

                        <AnimatePresence>
                          {selectedApp === app.id && (
                            <>
                              {/* Backdrop për të mbyllur dropdown-in */}
                              <div
                                className="fixed inset-0 z-40"
                                onClick={() => setSelectedApp(null)}
                              />

                              {/* Dropdown */}
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                className="absolute right-0 top-full mt-2 w-64 bg-slate-900/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl z-50 overflow-hidden"
                                style={{
                                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
                                  border: "1px solid rgba(100, 100, 255, 0.3)",
                                }}
                              >
                                <div className="p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-white/10">
                                  <p className="text-xs font-semibold text-purple-300 text-center">
                                    Ndrysho Statusin e Aplikimit
                                  </p>
                                </div>

                                {Object.entries(statusConfig).map(
                                  ([key, val]) => {
                                    const isCurrentStatus = key === status;
                                    const statusKey = key as Status;

                                    return (
                                      <button
                                        key={key}
                                        onClick={() => {
                                          handleStatusChange(app.id, statusKey);
                                          setSelectedApp(null);
                                        }}
                                        disabled={
                                          isCurrentStatus ||
                                          updatingId === app.id
                                        }
                                        className={`w-full px-4 py-3 text-left flex items-center gap-3 transition-all ${
                                          isCurrentStatus
                                            ? "bg-white/5  cursor-not-allowed"
                                            : "hover:bg-white/10 hover:shadow-lg"
                                        } ${
                                          updatingId === app.id
                                            ? "opacity-70"
                                            : ""
                                        }`}
                                      >
                                        <div
                                          className={`w-10 h-10 rounded-xl ${
                                            val.color.split(" ")[0]
                                          } flex items-center justify-center flex-shrink-0`}
                                        >
                                          {React.cloneElement(val.icon, {
                                            className: "w-5 h-5",
                                          })}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <p className="font-semibold text-white text-sm">
                                            {val.label}
                                            {isCurrentStatus && " (Aktual)"}
                                          </p>
                                          <p className="text-xs text-gray-400 leading-tight">
                                            {val.description}
                                          </p>
                                        </div>
                                        {isCurrentStatus && (
                                          <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                                        )}
                                        {updatingId === app.id && (
                                          <Loader2 className="w-5 h-5 animate-spin text-cyan-400 flex-shrink-0" />
                                        )}
                                      </button>
                                    );
                                  }
                                )}
                              </motion.div>
                            </>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Download CV */}
                      {app.cvId && (
                        <a
                          href={`/cv/${app.cvId}.pdf`}
                          download
                          className="p-1.5 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 text-cyan-400 transition flex items-center justify-center"
                          title="Shkarko CV"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Cover Letter */}
                {app.coverLetter && (
                  <details className="mt-3 pt-3 border-t border-white/10">
                    <summary className="text-xs text-cyan-300 cursor-pointer hover:underline flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" />
                      Lexo letrën e motivimit
                    </summary>
                    <p className="mt-2 text-xs text-gray-300 bg-white/5 p-3 rounded-lg leading-relaxed">
                      {app.coverLetter}
                    </p>
                  </details>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default JobApplications;
