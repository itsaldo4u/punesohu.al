// src/components/admin/OverviewTab.tsx - FIXED VERSION
import React from "react";
import {
  Users,
  Briefcase,
  FileText,
  DollarSign,
  Crown,
  Megaphone,
} from "lucide-react";
import type { Statistics } from "../../types";

interface OverviewTabProps {
  stats: Statistics;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ stats }) => {
  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Users */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <Users className="h-8 w-8 opacity-80" />
            <span className="text-3xl font-bold">{stats.totalUsers}</span>
          </div>
          <div className="text-blue-100 text-sm font-medium">
            Total Përdorues
          </div>
          <div className="mt-2 text-xs opacity-80">
            {stats.activeUsers} aktiv
          </div>
        </div>

        {/* Jobs */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <Briefcase className="h-8 w-8 opacity-80" />
            <span className="text-3xl font-bold">{stats.totalJobs}</span>
          </div>
          <div className="text-green-100 text-sm font-medium">
            Ofertat e Punës
          </div>
          <div className="mt-2 text-xs opacity-80">
            {stats.pendingJobs} në pritje
          </div>
        </div>

        {/* Applications */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <FileText className="h-8 w-8 opacity-80" />
            <span className="text-3xl font-bold">
              {stats.totalApplications}
            </span>
          </div>
          <div className="text-purple-100 text-sm font-medium">Aplikimet</div>
          <div className="mt-2 text-xs opacity-80">
            {stats.newApplications} të reja
          </div>
        </div>

        {/* Revenue */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="h-8 w-8 opacity-80" />
            <span className="text-3xl font-bold">{stats.revenue}€</span>
          </div>
          <div className="text-orange-100 text-sm font-medium">Të ardhura</div>
          <div className="mt-2 text-xs opacity-80">nga VIP ofertat</div>
        </div>
      </div>

      {/* Secondary Stats - VIP & Ads */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* VIP Jobs */}
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Crown className="h-8 w-8 opacity-80" />
            <span className="text-3xl font-bold">{stats.sponsoredJobs}</span>
          </div>
          <div className="text-yellow-100 text-sm font-medium">
            VIP Ofertat Aktive
          </div>
          <div className="mt-2 text-xs opacity-80">
            {stats.revenue / 29} totale të paguara
          </div>
        </div>

        {/* Total Ads */}
        <div className="bg-gradient-to-br from-pink-500 to-purple-500 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Megaphone className="h-8 w-8 opacity-80" />
            <span className="text-3xl font-bold">{stats.totalAds}</span>
          </div>
          <div className="text-pink-100 text-sm font-medium">
            Reklamat Totale
          </div>
          <div className="mt-2 text-xs opacity-80">
            {stats.activeAds} aktive
          </div>
        </div>

        {/* Pending Ads */}
        <div className="bg-gradient-to-br from-red-500 to-pink-500 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <FileText className="h-8 w-8 opacity-80" />
            <span className="text-3xl font-bold">{stats.pendingAds}</span>
          </div>
          <div className="text-red-100 text-sm font-medium">
            Reklama në Pritje
          </div>
          <div className="mt-2 text-xs opacity-80">për aprovim</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Veprime të Shpejta
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 rounded-lg text-white font-medium transition">
            Shqyrto Ofertat
            {stats.pendingJobs > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {stats.pendingJobs}
              </span>
            )}
          </button>
          <button className="p-4 bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-400/30 rounded-lg text-white font-medium transition">
            Aprovo VIP
          </button>
          <button className="p-4 bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/30 rounded-lg text-white font-medium transition">
            Shqyrto Reklamat
            {stats.pendingAds > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {stats.pendingAds}
              </span>
            )}
          </button>
          <button className="p-4 bg-green-500/20 hover:bg-green-500/30 border border-green-400/30 rounded-lg text-white font-medium transition">
            Eksporto Raport
          </button>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Gjendja e Sistemit
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Server Status</span>
            <span className="flex items-center gap-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Online
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Database</span>
            <span className="flex items-center gap-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Connected
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Last Backup</span>
            <span className="text-gray-400">2 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
