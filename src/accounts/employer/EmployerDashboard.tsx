import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  Briefcase,
  Plus,
  Users,
  BarChart3,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useEmployer } from "../../context/EmployerContext";
import EmployerProfile from "./EmployerProfile";
import JobPostsList from "./JobPostsList";
import PostJobForm from "./PostJobForm";
import JobApplications from "./JobApplications";
import Insights from "./Insights";

const EmployerDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { jobs, applications, loading, refetch } = useEmployer();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const tabFromUrl = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(tabFromUrl || "profile");

  useEffect(() => {
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  const changeTab = (newTab: string) => {
    setActiveTab(newTab);
    setSearchParams({ tab: newTab });
    setSidebarOpen(false);
  };

  const handleDelete = async (id: number | string) => {
    if (
      window.confirm(
        "Je i sigurt që do ta fshish këtë ofertë pune përgjithmonë?"
      )
    ) {
      try {
        await fetch(`http://localhost:5000/jobOffers/${id}`, {
          method: "DELETE",
        });
        refetch();
      } catch (err) {
        console.error("Gabim gjatë fshirjes:", err);
        alert("Gabim gjatë fshirjes. Provo përsëri.");
      }
    }
  };

  const tabs = [
    {
      id: "profile",
      label: "Profili",
      icon: <Building2 className="w-4 h-4" />,
    },
    { id: "jobs", label: "Postimet", icon: <Briefcase className="w-4 h-4" /> },
    {
      id: "post-job",
      label: "Shto Ofertë",
      icon: <Plus className="w-4 h-4" />,
    },
    {
      id: "applications",
      label: "Aplikimet",
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: "insights",
      label: "Statistika",
      icon: <BarChart3 className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-hidden pt-16 lg:pt-20">
      <div className="fixed inset-0 opacity-10 pointer-events-none -z-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
            animation: "grid-move 40s linear infinite reverse",
          }}
        />
      </div>

      <div className="relative flex">
        {/* SIDEBAR - Reduced width and padding */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{
            x: sidebarOpen ? 0 : window.innerWidth >= 1024 ? 0 : -300,
          }}
          className="fixed inset-y-0 left-0 z-50 w-56 bg-white/5 backdrop-blur-2xl border-r border-white/10 lg:relative lg:translate-x-0"
        >
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-cyan-400" />
              <h2 className="text-base font-bold text-white">Punëdhënës</h2>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <nav className="p-2 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => changeTab(tab.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30"
                    : "text-gray-400 hover:bg-white/5"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="absolute bottom-0 w-full p-3 border-t border-white/10">
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-3 py-2 text-red-400 hover:bg-white/5 rounded-lg text-sm"
            >
              <LogOut className="w-4 h-4" />
              Dil
            </button>
          </div>
        </motion.aside>

        {/* MAIN CONTENT - Reduced padding */}
        <main className="flex-1 p-3 lg:p-5">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden fixed top-5 left-5 z-40 p-2 bg-white/10 backdrop-blur-xl rounded-lg border border-white/20"
          >
            <Menu className="w-5 h-5 text-cyan-300" />
          </button>

          <div className="max-w-7xl mx-auto space-y-4">
            <div className="mb-4">
              <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Mirë se erdhe, {user?.fullName}!
              </h1>
              <p className="text-gray-400 text-sm mt-1">{user?.email}</p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center h-96">
                <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 lg:p-6 min-h-[calc(100vh-280px)]"
              >
                {activeTab === "profile" && <EmployerProfile />}
                {activeTab === "jobs" && (
                  <JobPostsList
                    jobs={jobs}
                    onEdit={(job) => {
                      setEditingJob(job);
                      setIsEditModalOpen(true);
                    }}
                    onDelete={handleDelete}
                  />
                )}
                {activeTab === "post-job" && (
                  <PostJobForm onSuccess={refetch} />
                )}
                {activeTab === "applications" && (
                  <JobApplications applications={applications} />
                )}
                {activeTab === "insights" && (
                  <Insights jobs={jobs} applications={applications} />
                )}
              </motion.div>
            )}
          </div>
        </main>
      </div>

      {/* EDIT MODAL */}
      {isEditModalOpen && editingJob && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 lg:p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Modifiko Ofertën
              </h2>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditingJob(null);
                }}
                className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <PostJobForm
              existingJob={editingJob}
              onSuccess={() => {
                setIsEditModalOpen(false);
                setEditingJob(null);
                refetch();
              }}
            />
          </motion.div>
        </div>
      )}

      <style>{`
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
      `}</style>
    </div>
  );
};

export default EmployerDashboard;
