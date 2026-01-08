// src/testing/components/HorizontalAdBanner.tsx
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Ad, AdAnalytics } from "../../types"; // Importo type-t zyrtare

const API_BASE = "http://localhost:5000";

// Koha që qëndron çdo reklamë (në ms)
const SLIDE_DURATION = 10000; // 10 sekonda

const HorizontalAdBanner: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Track impressions për çdo ad (vetëm një herë për sesion)
  const impressionTracked = useRef<Set<string>>(new Set());

  // Ngarko reklamat aktive
  useEffect(() => {
    const fetchActiveAds = async () => {
      try {
        const res = await fetch(`${API_BASE}/ads`);
        if (!res.ok) throw new Error("Failed to fetch ads");

        const allAds: Ad[] = await res.json();

        const now = new Date();
        const activeAds = allAds.filter(
          (ad) => ad.status === "active" && new Date(ad.expiresAt) > now
        );

        if (activeAds.length > 0) {
          setAds(activeAds);
          // Track impression për reklamën e parë menjëherë
          trackImpression(activeAds[0].id);
          impressionTracked.current.add(activeAds[0].id);
        }
      } catch (err) {
        console.error("Error loading ads:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchActiveAds();
  }, []);

  // Auto-rotate slider (vetëm nëse ka më shumë se një reklamë)
  useEffect(() => {
    if (ads.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, [ads.length]);

  // Track impression kur ndryshon reklama
  useEffect(() => {
    if (ads.length === 0) return;

    const currentAd = ads[currentIndex];
    if (!impressionTracked.current.has(currentAd.id)) {
      trackImpression(currentAd.id);
      impressionTracked.current.add(currentAd.id);
    }
  }, [currentIndex, ads]);

  const trackImpression = async (adId: string) => {
    try {
      const res = await fetch(`${API_BASE}/adAnalytics?adId=${adId}`);
      if (!res.ok) return;

      const data: AdAnalytics[] = await res.json();
      if (data.length === 0) return;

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
    } catch (err) {
      console.error("Impression tracking failed:", err);
    }
  };

  const trackClick = async (adId: string) => {
    try {
      const res = await fetch(`${API_BASE}/adAnalytics?adId=${adId}`);
      if (!res.ok) return;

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
    } catch (err) {
      console.error("Click tracking failed:", err);
    }
  };

  const handleClick = () => {
    if (ads.length === 0) return;

    const currentAd = ads[currentIndex];
    trackClick(currentAd.id);

    if (currentAd.linkUrl) {
      window.open(currentAd.linkUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="w-full h-32 bg-white/5 backdrop-blur-md rounded-lg animate-pulse" />
    );
  }

  // No active ads
  if (ads.length === 0) {
    return (
      <div className="w-full h-32 bg-white/5 backdrop-blur-md border-t border-b border-white/10 flex items-center justify-center">
        <p className="text-white/40 text-sm tracking-wider font-medium">
          HAPËSIRË PËR REKLAMË
        </p>
      </div>
    );
  }

  const currentAd = ads[currentIndex];

  return (
    <div
      className="relative w-full h-32 overflow-hidden cursor-pointer group"
      onClick={handleClick}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentAd.id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 bg-white/5 backdrop-blur-md border-t border-b border-white/10"
        >
          {/* Background Image */}
          {currentAd.imageUrl && (
            <div className="absolute inset-0">
              <img
                src={currentAd.imageUrl}
                alt={currentAd.title}
                className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-black/80" />
            </div>
          )}

          {/* Content */}
          <div className="relative h-full flex items-center justify-between px-8 md:px-12">
            <div className="max-w-2xl">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white drop-shadow-2xl">
                {currentAd.title}
              </h3>
              <p className="text-sm md:text-lg text-cyan-300 mt-2 drop-shadow-lg font-medium">
                {currentAd.company}
              </p>
            </div>

            <div className="flex items-center opacity-70 group-hover:opacity-100 transition-opacity duration-500">
              <div className="bg-white/20 backdrop-blur-md rounded-full p-4 shadow-2xl">
                <ExternalLink className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots indicator (opsionale – aktivizo nëse do) */}
      {ads.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {ads.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === currentIndex ? "w-8 bg-cyan-400" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HorizontalAdBanner;
