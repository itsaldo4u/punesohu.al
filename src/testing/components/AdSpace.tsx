// src/testing/components/AdSpace.tsx
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Ad, AdAnalytics } from "../../types"; // Importo type-t zyrtare

const API_BASE = "http://localhost:5000";

const AdSpace: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);

  // Track impressions (vetëm një herë për sesion për çdo ad)
  const impressionTracked = useRef<Set<string>>(new Set());

  // Fetch ads çdo 60 sekonda
  useEffect(() => {
    fetchActiveAds();

    const interval = setInterval(fetchActiveAds, 60000);
    return () => clearInterval(interval);
  }, []);

  const fetchActiveAds = async () => {
    try {
      const res = await fetch(`${API_BASE}/ads`);
      if (!res.ok) throw new Error("Failed to fetch ads");

      const allAds: Ad[] = await res.json();

      const now = new Date();
      const activeAds = allAds.filter(
        (ad) => ad.status === "active" && new Date(ad.expiresAt) > now
      );

      setAds(activeAds);

      // Track impressions për reklamat e reja (vetëm një herë)
      activeAds.forEach((ad) => {
        if (!impressionTracked.current.has(ad.id)) {
          trackImpression(ad.id);
          impressionTracked.current.add(ad.id);
        }
      });
    } catch (error) {
      console.error("Error fetching ads:", error);
      setAds([]);
    } finally {
      setLoading(false);
    }
  };

  // Track impression (shikohet një herë)
  const trackImpression = async (adId: string) => {
    try {
      const res = await fetch(`${API_BASE}/adAnalytics?adId=${adId}`);
      const data: AdAnalytics[] = await res.json();

      if (data.length > 0) {
        const analytics = data[0];
        const newImpressions = analytics.impressions + 1;
        const newCTR =
          analytics.clicks > 0 ? (analytics.clicks / newImpressions) * 100 : 0;

        await fetch(`${API_BASE}/adAnalytics/${analytics.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            impressions: newImpressions,
            ctr: parseFloat(newCTR.toFixed(2)),
            lastUpdated: new Date().toISOString(),
          }),
        });
      } else {
        // Krijo entry të re nëse nuk ekziston
        await fetch(`${API_BASE}/adAnalytics`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            adId,
            impressions: 1,
            clicks: 0,
            ctr: 0,
            lastUpdated: new Date().toISOString(),
          }),
        });
      }
    } catch (error) {
      console.error("Error tracking impression:", error);
    }
  };

  // Track click
  const trackClick = async (adId: string) => {
    try {
      const res = await fetch(`${API_BASE}/adAnalytics?adId=${adId}`);
      const data: AdAnalytics[] = await res.json();

      if (data.length === 0) return;

      const analytics = data[0];
      const newClicks = analytics.clicks + 1;
      const newCTR =
        analytics.impressions > 0
          ? (newClicks / analytics.impressions) * 100
          : 0;

      await fetch(`${API_BASE}/adAnalytics/${analytics.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clicks: newClicks,
          ctr: parseFloat(newCTR.toFixed(2)),
          lastUpdated: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error("Error tracking click:", error);
    }
  };

  const handleAdClick = async (ad: Ad) => {
    await trackClick(ad.id);

    if (ad.linkUrl) {
      window.open(ad.linkUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Numri maksimal i reklamave për të shfaqur (p.sh. 6)
  const MAX_ADS = 6;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="bg-gradient-to-br from-purple-600/20 to-cyan-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
    >
      <h3 className="text-lg font-semibold text-cyan-400 mb-5 tracking-wide">
        Reklama
      </h3>

      <div className="space-y-4">
        {loading ? (
          // Loading skeleton
          Array.from({ length: MAX_ADS }).map((_, i) => (
            <div
              key={i}
              className="h-32 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl animate-pulse"
            />
          ))
        ) : ads.length === 0 ? (
          // Asnjë reklamë – shfaqi placeholders
          Array.from({ length: MAX_ADS }).map((_, i) => (
            <motion.div
              key={`placeholder-${i}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="h-32 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center text-white/50 text-sm font-medium backdrop-blur-sm border border-white/10 cursor-default"
            >
              Hapësirë për Reklamë
            </motion.div>
          ))
        ) : (
          <>
            {/* Reklamat reale */}
            {ads.slice(0, MAX_ADS).map((ad, index) => (
              <motion.div
                key={ad.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAdClick(ad)}
                className="relative h-32 rounded-xl overflow-hidden cursor-pointer group shadow-md hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300"
              >
                {/* Background image */}
                {ad.imageUrl && (
                  <img
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
                    loading="lazy"
                  />
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                  <p className="font-bold text-base md:text-lg text-white drop-shadow-2xl">
                    {ad.title}
                  </p>
                  <p className="text-sm text-cyan-300 mt-1 drop-shadow-lg font-medium">
                    {ad.company}
                  </p>
                </div>

                {/* External link icon */}
                {ad.linkUrl && (
                  <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-4 h-4 text-white" />
                  </div>
                )}
              </motion.div>
            ))}

            {/* Plotëso me placeholders nëse ka më pak se MAX_ADS reklama */}
            {ads.length < MAX_ADS &&
              Array.from({ length: MAX_ADS - ads.length }).map((_, i) => (
                <motion.div
                  key={`extra-placeholder-${i}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="h-32 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center text-white/50 text-sm font-medium backdrop-blur-sm border border-white/10 cursor-default"
                >
                  Hapësirë për Reklamë
                </motion.div>
              ))}
          </>
        )}
      </div>
    </motion.div>
  );
};

export default AdSpace;
