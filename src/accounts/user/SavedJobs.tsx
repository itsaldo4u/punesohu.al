// src/accounts/user/tabs/SavedJobsTab.tsx - UPDATED
import React, { useState } from "react";
import { useUser } from "../../context/UserContext";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Bookmark,
  MapPin,
  Clock,
  Building,
  ArrowRight,
  FileText,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import ImprovedApplyModal from "./ImprovedApplyModal";

const SavedJobsTab: React.FC = () => {
  const { jobs, savedJobs, toggleSavedJob } = useUser();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applyModal, setApplyModal] = useState<any | null>(null);

  const saved = jobs.filter((j) => savedJobs.includes(String(j.id)));

  const handleJobClick = (id: string) => {
    navigate(`/job-info/${id}`);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
        Punët e Ruajtura
      </h1>

      {saved.length === 0 ? (
        <p className="text-center text-gray-400 py-12">
          Nuk ke ruajtur ndonjë punë ende.
        </p>
      ) : (
        <div className="grid gap-5">
          {saved.map((job) => {
            const isSaved = savedJobs.includes(String(job.id));

            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-cyan-500/30 transition-all cursor-pointer"
                onClick={() => handleJobClick(String(job.id))}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-200 group-hover:text-cyan-300 transition">
                      {job.title}
                    </h3>

                    <div className="flex items-center gap-1 text-sm text-gray-400 mt-1">
                      <Building className="w-4 h-4" />
                      <span>{job.company}</span>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-2 text-sm">
                      <span className="flex items-center gap-1 text-cyan-300">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1 text-purple-300">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>

                    {job.salary && (
                      <p className="mt-2 text-green-400 font-medium">
                        {job.salary}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Bookmark */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSavedJob(String(job.id));
                      }}
                      className={`p-2 rounded-full transition-all ${
                        isSaved
                          ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                          : "bg-white/10 text-gray-400 hover:text-red-400"
                      }`}
                    >
                      <Bookmark
                        className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`}
                      />
                    </button>

                    {/* Apliko */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setApplyModal(job);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-green-500/50 active:scale-95 transition-all"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Apliko
                    </button>

                    {/* Shiko */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJobClick(String(job.id));
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-cyan-500/50 active:scale-95 transition-all"
                    >
                      Shiko
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 👇 MODAL I RI */}
      {applyModal && user && (
        <ImprovedApplyModal
          job={applyModal}
          onClose={() => setApplyModal(null)}
          userId={String(user.id)}
          userEmail={user.email || ""}
          onSuccess={() => {
            console.log("✅ Aplikimi u dërgua me sukses!");
            // Opsionale: Refresh aplikacionet
          }}
        />
      )}
    </div>
  );
};

export default SavedJobsTab;
