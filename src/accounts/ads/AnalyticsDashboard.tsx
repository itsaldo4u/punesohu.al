// src/accounts/advertiser/AnalyticsDashboard.tsx
import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Eye,
  MousePointer,
  Activity,
  Calendar,
  Award,
  BarChart3,
} from "lucide-react";
import { useAdvertiser } from "../../context/AdvertiserContext";

const AnalyticsDashboard: React.FC = () => {
  const { ads, analytics } = useAdvertiser();

  // Calculate overall stats
  const totalImpressions = analytics.reduce((sum, a) => sum + a.impressions, 0);
  const totalClicks = analytics.reduce((sum, a) => sum + a.clicks, 0);
  const avgCTR =
    analytics.length > 0
      ? (
          analytics.reduce((sum, a) => sum + a.ctr, 0) / analytics.length
        ).toFixed(2)
      : "0";

  // Find best performing ad
  const bestAd = analytics.reduce((best, current) => {
    return current.ctr > (best?.ctr || 0) ? current : best;
  }, analytics[0]);

  const bestAdDetails = bestAd ? ads.find((a) => a.id === bestAd.adId) : null;

  // Calculate growth (mock data for demo - në realitet do bëhej krahasim me periudhën e kaluar)
  const impressionGrowth = 12; // +12%
  const clickGrowth = 8; // +8%

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Statistika e Detajuar
          </h2>
          <p className="text-gray-400 text-sm">
            Përmbledhje e performancës së reklamave tuaja
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
          <Calendar className="w-5 h-5 text-cyan-400" />
          <span className="text-white text-sm">Këtë muaj</span>
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Impressions */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-green-400 text-sm font-semibold flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />+{impressionGrowth}%
            </span>
          </div>
          <p className="text-gray-300 text-sm mb-1">Total Impressions</p>
          <p className="text-3xl font-bold text-white">
            {totalImpressions.toLocaleString()}
          </p>
        </motion.div>

        {/* Total Clicks */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <MousePointer className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-green-400 text-sm font-semibold flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />+{clickGrowth}%
            </span>
          </div>
          <p className="text-gray-300 text-sm mb-1">Total Clicks</p>
          <p className="text-3xl font-bold text-white">
            {totalClicks.toLocaleString()}
          </p>
        </motion.div>

        {/* Average CTR */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <p className="text-gray-300 text-sm mb-1">Mesatare CTR</p>
          <p className="text-3xl font-bold text-white">{avgCTR}%</p>
          <p className="text-xs text-gray-500 mt-1">Click-Through Rate</p>
        </motion.div>

        {/* Active Ads */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-400/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-orange-400" />
            </div>
          </div>
          <p className="text-gray-300 text-sm mb-1">Reklama Aktive</p>
          <p className="text-3xl font-bold text-white">
            {ads.filter((a) => a.status === "active").length}
          </p>
          <p className="text-xs text-gray-500 mt-1">nga {ads.length} totale</p>
        </motion.div>
      </div>

      {/* Best Performing Ad */}
      {bestAdDetails && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-yellow-500/20 to-amber-500/20 border border-yellow-400/30 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                Reklama më e Mirë
              </h3>
              <p className="text-sm text-gray-400">
                Me performancën më të lartë
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {bestAdDetails.imageUrl && (
              <img
                src={bestAdDetails.imageUrl}
                alt={bestAdDetails.title}
                className="w-24 h-24 object-cover rounded-xl border border-white/10"
              />
            )}
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-white mb-1">
                {bestAdDetails.title}
              </h4>
              <p className="text-sm text-gray-400 mb-2">
                {bestAdDetails.company}
              </p>
              <div className="flex gap-4 text-sm">
                <div>
                  <p className="text-gray-400">Impressions</p>
                  <p className="text-white font-bold">
                    {bestAd.impressions.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Clicks</p>
                  <p className="text-white font-bold">{bestAd.clicks}</p>
                </div>
                <div>
                  <p className="text-gray-400">CTR</p>
                  <p className="text-green-400 font-bold">
                    {bestAd.ctr.toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Individual Ad Performance */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">
          Performanca për Reklamë
        </h3>

        {ads.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            Nuk ka reklama për të shfaqur
          </p>
        ) : (
          <div className="space-y-4">
            {ads.map((ad) => {
              const adAnalytics = analytics.find((a) => a.adId === ad.id);
              if (!adAnalytics) return null;

              return (
                <div
                  key={ad.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="flex items-center gap-4 mb-3">
                    {ad.imageUrl && (
                      <img
                        src={ad.imageUrl}
                        alt={ad.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white">
                        {ad.title}
                      </h4>
                      <p className="text-sm text-gray-400">{ad.company}</p>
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

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-cyan-500/10 border border-cyan-400/20 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Eye className="w-4 h-4 text-cyan-400" />
                        <p className="text-xs text-gray-400">Impressions</p>
                      </div>
                      <p className="text-xl font-bold text-white">
                        {adAnalytics.impressions.toLocaleString()}
                      </p>
                    </div>

                    <div className="bg-purple-500/10 border border-purple-400/20 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <MousePointer className="w-4 h-4 text-purple-400" />
                        <p className="text-xs text-gray-400">Clicks</p>
                      </div>
                      <p className="text-xl font-bold text-white">
                        {adAnalytics.clicks}
                      </p>
                    </div>

                    <div className="bg-green-500/10 border border-green-400/20 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <p className="text-xs text-gray-400">CTR</p>
                      </div>
                      <p className="text-xl font-bold text-green-400">
                        {adAnalytics.ctr.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-blue-500/10 border border-blue-400/30 rounded-xl p-4">
        <h4 className="text-blue-400 font-semibold mb-2 flex items-center gap-2">
          💡 Tips për të Përmirësuar CTR:
        </h4>
        <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
          <li>
            Përdor imazhe tërheqëse dhe profesionale me ngjyra kontrastuese
          </li>
          <li>Shkruaj tituj të shkurtër dhe direkt në temë (5-10 fjalë)</li>
          <li>Testo versione të ndryshme të reklamës (A/B testing)</li>
          <li>Sigurohu që linku funksionon dhe faqja ngarkohet shpejt</li>
          <li>
            Monitoroji statistikat rregullisht dhe optimizo bazuar në rezultate
          </li>
        </ul>
      </div>
    </motion.div>
  );
};

export default AnalyticsDashboard;
