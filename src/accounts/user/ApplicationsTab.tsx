// src/accounts/user/tabs/ApplicationsTab.tsx
import React, { useMemo, useState, useEffect } from "react";
import { useUser } from "../../context/UserContext";
import { formatDistanceToNow } from "date-fns";
import { sq } from "date-fns/locale";
import {
  Clock,
  MessageSquare,
  CheckCircle,
  XCircle,
  MapPin,
  Briefcase,
  Calendar,
  Eye,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const statusInfo: Record<string, any> = {
  new: {
    label: "E re",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    icon: <Clock className="w-4 h-4" />,
  },
  reviewed: {
    label: "Shqyrtuar",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    icon: <MessageSquare className="w-4 h-4" />,
  },
  interview: {
    label: "Intervistë",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    icon: <MessageSquare className="w-4 h-4" />,
  },
  hired: {
    label: "Pranuar",
    color: "text-green-400",
    bg: "bg-green-400/10",
    icon: <CheckCircle className="w-4 h-4" />,
  },
  rejected: {
    label: "Refuzuar",
    color: "text-red-400",
    bg: "bg-red-400/10",
    icon: <XCircle className="w-4 h-4" />,
  },
};

const ApplicationsTab: React.FC = () => {
  const { applications: allApplications, jobs } = useUser();
  const { user } = useAuth();
  const [filter, setFilter] = useState("all");
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  // FILTRIMI I VETËM PËR PËRDORUESIN E LOGUAR
  const myApplications = useMemo(() => {
    if (!user?.id) return [];
    return allApplications.filter(
      (app) => app.userId === user.id || app.candidateEmail === user.email
    );
  }, [allApplications, user?.id, user?.email]);

  // AUTO-REFRESH çdo 8 sekonda
  useEffect(() => {
    const refresh = async () => {
      try {
        const res = await fetch("http://localhost:5000/applications");
        if (res.ok) {
          setLastRefresh(new Date());
        }
      } catch {}
    };
    refresh();
    const interval = setInterval(refresh, 8000);
    return () => clearInterval(interval);
  }, []);

  const filtered = useMemo(() => {
    if (filter === "all") return myApplications;
    return myApplications.filter((a) => a.status === filter);
  }, [myApplications, filter]);

  const getJobById = (jobId: string | number) => {
    return jobs.find((j) => j.id === Number(jobId) || j.id === jobId);
  };

  // EMPTY STATE
  if (myApplications.length === 0) {
    return (
      <div className="text-center py-16">
        <Briefcase className="w-16 h-16 mx-auto text-gray-600 mb-4" />
        <p className="text-lg text-gray-400">Nuk ke bërë asnjë aplikim ende.</p>
        <Link
          to="/jobs"
          className="mt-5 inline-block px-7 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-full text-sm font-medium hover:opacity-90 transition"
        >
          Shiko Shpalljet
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Aplikimet e Mia ({myApplications.length})
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Përditësuar{" "}
            {formatDistanceToNow(lastRefresh, { addSuffix: true, locale: sq })}
          </p>
        </div>

        {/* FILTER BUTTONS – tani përputhen me statuset reale */}
        <div className="flex flex-wrap gap-2">
          {["all", "new", "reviewed", "interview", "hired", "rejected"].map(
            (st) => {
              const count = myApplications.filter(
                (a) => a.status === st
              ).length;
              return (
                <button
                  key={st}
                  onClick={() => setFilter(st)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    filter === st
                      ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-md"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {st === "all" ? "Të Gjitha" : statusInfo[st]?.label}{" "}
                  {st !== "all" && `(${count})`}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* LISTA E APLIKIMEVE */}
      <div className="space-y-3">
        {filtered.map((app) => {
          const job = getJobById(app.jobId);
          const status = statusInfo[app.status] || statusInfo.new; // fallback i saktë

          return (
            <motion.div
              key={app.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:bg-white/8 transition-all group"
            >
              <div className="flex items-center justify-between gap-4">
                {/* INFO KRYESORE */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {job?.company?.[0] || "C"}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-white truncate">
                        {app.jobTitle}
                      </h3>
                      <p className="text-sm text-cyan-400">
                        {job?.company || "Kompania nuk u gjet"}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDistanceToNow(new Date(app.appliedDate), {
                            addSuffix: true,
                            locale: sq,
                          })}
                        </span>
                        {job?.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {job.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* STATUS + VEPRIME */}
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${status.bg} ${status.color}`}
                  >
                    {status.icon}
                    {status.label}
                    {app.status === "hired" && " 🎉"}
                    {app.status === "rejected" && " 😔"}
                  </span>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                    <Link
                      to={`/jobs/${app.jobId}`}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg"
                    >
                      <Eye className="w-4 h-4 text-gray-400" />
                    </Link>

                    {/* Butoni "Tërhiq" shfaqet vetëm për aplikime të reja */}
                    {app.status === "new" && (
                      <button
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg"
                        title="Tërhiq aplikimin"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ApplicationsTab;
