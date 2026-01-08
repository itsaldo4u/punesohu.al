// src/accounts/advertiser/AdvertiserDashboard.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Megaphone,
  Plus,
  CreditCard,
  TrendingUp,
  LogOut,
  Menu,
  X,
  Loader2,
  Eye,
  MousePointer,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAdvertiser } from "../../context/AdvertiserContext";
import CreateAdForm from "./CreateAdForm";
import SubscriptionManager from "./SubscriptionManager";
import AnalyticsDashboard from "./AnalyticsDashboard";

const AdvertiserDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { ads, subscription, analytics, plans, loading } = useAdvertiser();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      icon: <BarChart3 className="w-5 h-5" />,
    },
    {
      id: "my-ads",
      label: "Reklamat e Mia",
      icon: <Megaphone className="w-5 h-5" />,
    },
    {
      id: "create-ad",
      label: "Shto Reklamë",
      icon: <Plus className="w-5 h-5" />,
    },
    {
      id: "subscription",
      label: "Abonimi",
      icon: <CreditCard className="w-5 h-5" />,
    },
    {
      id: "analytics",
      label: "Statistika",
      icon: <TrendingUp className="w-5 h-5" />,
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  // Calculate stats
  const totalImpressions = analytics.reduce((sum, a) => sum + a.impressions, 0);
  const totalClicks = analytics.reduce((sum, a) => sum + a.clicks, 0);
  const avgCTR =
    analytics.length > 0
      ? (
          analytics.reduce((sum, a) => sum + a.ctr, 0) / analytics.length
        ).toFixed(2)
      : "0";

  const currentPlan = plans.find((p) => p.id === subscription?.planId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 pt-20">
      {/* Grid Background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative flex">
        {/* SIDEBAR */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{
            x: sidebarOpen
              ? 0
              : typeof window !== "undefined" && window.innerWidth >= 1024
              ? 0
              : -300,
          }}
          className="fixed inset-y-0 left-0 z-50 w-64 bg-white/5 backdrop-blur-2xl border-r border-white/10 lg:relative lg:translate-x-0"
        >
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Megaphone className="w-7 h-7 text-pink-400" />
              <h2 className="text-lg font-bold text-white">Reklamues</h2>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border border-pink-500/30"
                    : "text-gray-400 hover:bg-white/5"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="absolute bottom-0 w-full p-4 border-t border-white/10">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-red-400 hover:bg-white/5 rounded-xl text-sm"
            >
              <LogOut className="w-4 h-4" />
              Dil
            </button>
          </div>
        </motion.aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-4 lg:p-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden fixed top-5 left-5 z-40 p-2.5 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20"
          >
            <Menu className="w-5 h-5 text-cyan-300" />
          </button>

          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Mirë se erdhe, {user?.fullName}!
              </h1>
              <p className="text-gray-400 text-sm mt-1">{user?.email}</p>
            </div>

            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-400 text-sm">Reklama Aktive</p>
                      <Megaphone className="w-5 h-5 text-pink-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">
                      {ads.filter((a) => a.status === "active").length}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      nga {currentPlan?.maxAds || 0} totale
                    </p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-400 text-sm">Total Impressions</p>
                      <Eye className="w-5 h-5 text-cyan-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">
                      {totalImpressions.toLocaleString()}
                    </p>
                    <p className="text-xs text-green-400 mt-1">
                      +12% këtë javë
                    </p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-400 text-sm">Total Clicks</p>
                      <MousePointer className="w-5 h-5 text-purple-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">
                      {totalClicks.toLocaleString()}
                    </p>
                    <p className="text-xs text-green-400 mt-1">+8% këtë javë</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-400 text-sm">Avg. CTR</p>
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">{avgCTR}%</p>
                    <p className="text-xs text-gray-500 mt-1">mesatare</p>
                  </div>
                </div>

                {/* Subscription Status */}
                {subscription ? (
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">
                          Plani {currentPlan?.name}
                        </h3>
                        <p className="text-gray-300 text-sm">
                          Status:{" "}
                          <span
                            className={`font-semibold ${
                              subscription.status === "active"
                                ? "text-green-400"
                                : "text-yellow-400"
                            }`}
                          >
                            {subscription.status === "active"
                              ? "Aktive"
                              : "Në pritje"}
                          </span>
                        </p>
                      </div>
                      <CreditCard className="w-12 h-12 text-purple-300" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">Fillon:</p>
                        <p className="text-white font-medium">
                          {subscription.startDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Përfundon:</p>
                        <p className="text-white font-medium">
                          {subscription.endDate}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
                    <p className="text-gray-400 mb-4">
                      Nuk ke asnjë subscription aktive
                    </p>
                    <button
                      onClick={() => setActiveTab("subscription")}
                      className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl hover:shadow-xl transition"
                    >
                      Zgjedh një Plan
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* MY ADS TAB */}
            {activeTab === "my-ads" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-6">
                  Reklamat e Mia
                </h2>
                {ads.length === 0 ? (
                  <p className="text-center text-gray-400 py-12">
                    Nuk ke asnjë reklamë akoma
                  </p>
                ) : (
                  <div className="space-y-4">
                    {ads.map((ad) => {
                      const adAnalytics = analytics.find(
                        (a) => a.adId === ad.id
                      );
                      return (
                        <div
                          key={ad.id}
                          className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4"
                        >
                          {ad.imageUrl && (
                            <img
                              src={ad.imageUrl}
                              alt={ad.title}
                              className="w-24 h-24 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-white">
                              {ad.title}
                            </h3>
                            <p className="text-sm text-gray-400">
                              {ad.company}
                            </p>
                            <div className="flex gap-4 mt-2 text-xs text-gray-500">
                              <span>
                                {adAnalytics?.impressions || 0} impressions
                              </span>
                              <span>{adAnalytics?.clicks || 0} clicks</span>
                              <span>
                                {adAnalytics?.ctr.toFixed(2) || 0}% CTR
                              </span>
                            </div>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              ad.status === "active"
                                ? "bg-green-500/20 text-green-300"
                                : ad.status === "pending"
                                ? "bg-yellow-500/20 text-yellow-300"
                                : "bg-red-500/20 text-red-300"
                            }`}
                          >
                            {ad.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* CREATE AD TAB */}
            {activeTab === "create-ad" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <CreateAdForm />
              </motion.div>
            )}

            {/* SUBSCRIPTION TAB */}
            {activeTab === "subscription" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <SubscriptionManager />
              </motion.div>
            )}

            {/* ANALYTICS TAB */}
            {activeTab === "analytics" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <AnalyticsDashboard />
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdvertiserDashboard;
