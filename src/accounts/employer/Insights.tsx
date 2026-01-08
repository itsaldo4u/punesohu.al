// src/accounts/employer/Insights.tsx - ENHANCED
import React from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Users,
  TrendingUp,
  Briefcase,
  Clock,
  Award,
  Activity,
  Star,
  Target,
  MousePointer,
} from "lucide-react";

interface Props {
  jobs: any[];
  applications: any[];
}

const Insights: React.FC<Props> = ({ jobs, applications }) => {
  // Basic stats
  const totalViews = jobs.reduce((a, j) => a + (j.views || 0), 0);
  const totalApplications = applications.length;
  const activeJobs = jobs.filter((j) => j.status === "approved").length;
  const pendingJobs = jobs.filter((j) => j.status === "pending").length;
  const vipJobs = jobs.filter((j) => j.sponsoredPaid).length;

  // Advanced stats
  const avgViewsPerJob =
    jobs.length > 0 ? Math.round(totalViews / jobs.length) : 0;
  const avgAppsPerJob =
    jobs.length > 0 ? Math.round(totalApplications / jobs.length) : 0;
  const conversionRate =
    totalViews > 0 ? ((totalApplications / totalViews) * 100).toFixed(2) : "0";

  // Application status breakdown
  const pendingApps = applications.filter((a) => a.status === "pending").length;
  const reviewedApps = applications.filter(
    (a) => a.status === "reviewed"
  ).length;
  const interviewApps = applications.filter(
    (a) => a.status === "interview"
  ).length;
  const approvedApps = applications.filter(
    (a) => a.status === "approved"
  ).length;

  // Top performing jobs (by views)
  const topJobsByViews = [...jobs]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  // Top performing jobs (by applications)
  const topJobsByApps = [...jobs]
    .sort((a, b) => (b.applicationsCount || 0) - (a.applicationsCount || 0))
    .slice(0, 5);

  // Recent activity
  const recentApplications = [...applications]
    .sort(
      (a, b) =>
        new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()
    )
    .slice(0, 5);

  const stats = [
    {
      label: "Shikime Totale",
      value: totalViews,
      icon: Eye,
      color: "from-cyan-500 to-blue-500",
      bg: "from-cyan-500/20 to-blue-500/20",
      border: "border-cyan-500/30",
    },
    {
      label: "Aplikime Totale",
      value: totalApplications,
      icon: Users,
      color: "from-purple-500 to-pink-500",
      bg: "from-purple-500/20 to-pink-500/20",
      border: "border-purple-500/30",
    },
    {
      label: "Oferta Aktive",
      value: activeJobs,
      icon: Briefcase,
      color: "from-green-500 to-emerald-500",
      bg: "from-green-500/20 to-emerald-500/20",
      border: "border-green-500/30",
    },
    {
      label: "Oferta VIP",
      value: vipJobs,
      icon: Star,
      color: "from-yellow-500 to-orange-500",
      bg: "from-yellow-500/20 to-orange-500/20",
      border: "border-yellow-500/30",
    },
    {
      label: "Mesatare Shikime",
      value: avgViewsPerJob,
      icon: Activity,
      color: "from-indigo-500 to-purple-500",
      bg: "from-indigo-500/20 to-purple-500/20",
      border: "border-indigo-500/30",
    },
    {
      label: "Mesatare Aplikime",
      value: avgAppsPerJob,
      icon: Target,
      color: "from-pink-500 to-rose-500",
      bg: "from-pink-500/20 to-rose-500/20",
      border: "border-pink-500/30",
    },
    {
      label: "Konvertimi",
      value: `${conversionRate}%`,
      icon: TrendingUp,
      color: "from-teal-500 to-cyan-500",
      bg: "from-teal-500/20 to-cyan-500/20",
      border: "border-teal-500/30",
    },
    {
      label: "Në Pritje",
      value: pendingJobs,
      icon: Clock,
      color: "from-orange-500 to-red-500",
      bg: "from-orange-500/20 to-red-500/20",
      border: "border-orange-500/30",
    },
  ];

  const applicationStats = [
    { label: "Në Pritje", value: pendingApps, color: "text-yellow-400" },
    { label: "Shqyrtuar", value: reviewedApps, color: "text-blue-400" },
    { label: "Intervistë", value: interviewApps, color: "text-purple-400" },
    { label: "Pranuar", value: approvedApps, color: "text-green-400" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Statistika e Performancës
        </h2>
        <p className="text-gray-400 text-sm mt-1">
          Të dhëna të detajuara për ofertat dhe aplikimet tuaja
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-gradient-to-br ${stat.bg} backdrop-blur-xl border ${stat.border} rounded-xl p-4 hover:scale-105 transition-transform`}
          >
            <div
              className={`w-10 h-10 mb-3 rounded-lg bg-gradient-to-r ${stat.color} p-2 flex items-center justify-center`}
            >
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Application Status Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-400" />
          Gjendja e Aplikimeve
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {applicationStats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        {totalApplications > 0 && (
          <div className="mt-5">
            <div className="h-2 bg-white/10 rounded-full overflow-hidden flex">
              <div
                className="bg-yellow-500"
                style={{ width: `${(pendingApps / totalApplications) * 100}%` }}
              />
              <div
                className="bg-blue-500"
                style={{
                  width: `${(reviewedApps / totalApplications) * 100}%`,
                }}
              />
              <div
                className="bg-purple-500"
                style={{
                  width: `${(interviewApps / totalApplications) * 100}%`,
                }}
              />
              <div
                className="bg-green-500"
                style={{
                  width: `${(approvedApps / totalApplications) * 100}%`,
                }}
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Top Jobs by Views */}
      {topJobsByViews.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-cyan-400" />
            Ofertat më të Shikuara
          </h3>
          <div className="space-y-3">
            {topJobsByViews.map((job, i) => (
              <div
                key={job.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/8 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    #{i + 1}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">
                      {job.title}
                    </p>
                    <p className="text-gray-400 text-xs">{job.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Eye className="w-3 h-3" />
                    {job.views || 0}
                  </span>
                  <span className="flex items-center gap-1 text-purple-400">
                    <Users className="w-3 h-3" />
                    {job.applicationsCount || 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Top Jobs by Applications */}
      {topJobsByApps.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            Ofertat me më Shumë Aplikime
          </h3>
          <div className="space-y-3">
            {topJobsByApps.map((job, i) => (
              <div
                key={job.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/8 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                    #{i + 1}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">
                      {job.title}
                    </p>
                    <p className="text-gray-400 text-xs">{job.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Eye className="w-3 h-3" />
                    {job.views || 0}
                  </span>
                  <span className="flex items-center gap-1 text-purple-400">
                    <Users className="w-3 h-3" />
                    {job.applicationsCount || 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Recent Activity */}
      {recentApplications.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-400" />
            Aktivitet i Fundit
          </h3>
          <div className="space-y-3">
            {recentApplications.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                    {app.candidate?.charAt(0) || "A"}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">
                      {app.candidate}
                    </p>
                    <p className="text-gray-400 text-xs">{app.jobTitle}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">
                    {new Date(app.appliedDate).toLocaleDateString("sq-AL", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Performance Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-xl p-5"
      >
        <h3 className="text-base font-bold text-purple-300 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          💡 Këshilla për Performancë më të Mirë
        </h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 mt-1">•</span>
            <span>
              Ofertat me foto profesionale dhe përshkrime të detajuara marrin 3x
              më shumë aplikime
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 mt-1">•</span>
            <span>
              VIP ofertat kanë +500% dukshmëri dhe konvertim dramatikisht më të
              lartë
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 mt-1">•</span>
            <span>
              Përditëso ofertat çdo 2-3 ditë për të mbetur në krye të
              rezultateve
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 mt-1">•</span>
            <span>
              Përgjigju aplikimeve brenda 48 orëve për sukses maksimal
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 mt-1">•</span>
            <span>
              Analizon CTR (Click-Through Rate) për të përmirësuar titujt dhe
              përshkrimet
            </span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default Insights;
