// src/accounts/user/UserDashboard.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  FileText,
  Briefcase,
  Folder,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useUser } from "../../context/UserContext";
import ProfileTab from "./ProfileTab";
import ApplicationsTab from "./ApplicationsTab";
import SavedJobsTab from "./SavedJobs";
import DocumentsTab from "./DocumentsTab";
import SettingsTab from "./SettingsTab";
import CVBuilderTab from "./cv/CvBuilderTab";
import { useAuth } from "../../context/AuthContext";

const UserDashboard: React.FC = () => {
  // Rikthe destrukturimin – tani përdoren në tab-e!
  useUser();
  const { logout } = useAuth();

  const [activeTab, setActiveTab] = useState("profile");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    { id: "profile", label: "Profili", icon: <User className="w-5 h-5" /> },
    {
      id: "applications",
      label: "Aplikimet",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      id: "saved",
      label: "Të Ruajturat",
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      id: "documents",
      label: "Dokumente",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      id: "cv-builder",
      label: "Ndërtuesi i CV-së",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      id: "settings",
      label: "Cilësimet",
      icon: <Settings className="w-5 h-5" />,
    },
  ];

  const renderTab = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileTab />;
      case "applications":
        return <ApplicationsTab />;
      case "saved":
        return <SavedJobsTab />;
      case "documents":
        return <DocumentsTab />;
      case "cv-builder":
        return <CVBuilderTab />;
      case "settings":
        return <SettingsTab />;
      default:
        return <ProfileTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 overflow-hidden pt-16 lg:pt-20">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(cyan 1px, transparent 1px),
              linear-gradient(90deg, cyan 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            animation: "grid-move 30s linear infinite reverse",
          }}
        />
      </div>

      <div className="relative flex">
        {/* SIDEBAR */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{
            x: sidebarOpen ? 0 : window.innerWidth >= 1024 ? 0 : -300,
          }}
          className="fixed inset-y-0 left-0 z-50 w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 lg:relative lg:translate-x-0"
        >
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Paneli Im
            </h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-400 hover:text-cyan-300"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="p-4 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 shadow-lg"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                {tab.icon}
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="absolute bottom-0 w-full p-4 border-t border-white/10">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 px-4 py-3 text-red-400 hover:bg-white/5 rounded-xl transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Dil</span>
            </button>
          </div>
        </motion.aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-6 lg:p-10">
          {/* Mobile menu button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden absolute top-6 left-6 z-40 p-2 rounded-lg bg-white/5 backdrop-blur-xl text-cyan-300"
          >
            <Menu className="w-6 h-6" />
          </button>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-5xl mx-auto"
          >
            {renderTab()}
          </motion.div>
        </main>
      </div>

      <style>{`
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
      `}</style>
    </div>
  );
};

export default UserDashboard;
