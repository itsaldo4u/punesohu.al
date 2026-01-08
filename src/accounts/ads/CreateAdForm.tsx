// src/accounts/advertiser/CreateAdForm.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Image,
  Link as LinkIcon,
  Building2,
  Type,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useAdvertiser } from "../../context/AdvertiserContext";
import toast from "react-hot-toast";

const CreateAdForm: React.FC = () => {
  const { subscription, plans, createAd, ads } = useAdvertiser();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    imageUrl: "",
    linkUrl: "",
  });

  const currentPlan = plans.find((p) => p.id === subscription?.planId);
  const canCreateMore = currentPlan
    ? ads.filter((a) => a.status !== "rejected").length < currentPlan.maxAds
    : false;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.company) {
      toast.error("Plotëso të paktën Titullin dhe Kompanisë!");
      return;
    }

    if (!subscription) {
      toast.error("Nuk ke subscription aktive!");
      return;
    }

    if (!canCreateMore) {
      toast.error(
        `Ke arritur limitin e ${currentPlan?.maxAds} reklamave për planin ${currentPlan?.name}`
      );
      return;
    }

    try {
      setLoading(true);

      const endDate = new Date(subscription.endDate);

      await createAd({
        title: formData.title,
        company: formData.company,
        imageUrl: formData.imageUrl || undefined,
        linkUrl: formData.linkUrl || undefined,
        subscriptionId: subscription.id,
        expiresAt: endDate.toISOString().split("T")[0],
      });

      toast.success("Reklama u krijua! Në pritje për aprovim nga admin.");
      setFormData({
        title: "",
        company: "",
        imageUrl: "",
        linkUrl: "",
      });
    } catch (error: any) {
      console.error("Error creating ad:", error);
      toast.error(error.message || "Gabim gjatë krijimit të reklamës!");
    } finally {
      setLoading(false);
    }
  };

  if (
    !subscription ||
    (subscription.status !== "active" && subscription.status !== "pending")
  ) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Building2 className="w-10 h-10 text-pink-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Nuk ke Subscription Aktive
        </h3>
        <p className="text-gray-400 mb-6">
          Për të krijuar reklama, duhet të kesh një subscription aktive.
        </p>
        <button
          onClick={() => {
            toast("Shkoni te tab 'Abonimi' për të zgjedhur një plan", {
              icon: "ℹ️",
            });
          }}
          className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl hover:shadow-xl transition"
        >
          Zgjedh një Plan
        </button>
      </motion.div>
    );
  }

  // Show pending payment message if subscription is pending
  const isPending = subscription.status === "pending";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Info Card */}
      <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              Plani: {currentPlan?.name}
            </h3>
            <p className="text-gray-300 text-sm">
              {ads.filter((a) => a.status !== "rejected").length} /{" "}
              {currentPlan?.maxAds} reklama të krijuara
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Përfundon më:</p>
            <p className="text-white font-medium">{subscription.endDate}</p>
          </div>
        </div>

        {/* Pending payment warning */}
        {isPending && (
          <div className="mt-4 flex items-start gap-2 bg-yellow-500/10 border border-yellow-400/30 rounded-lg p-3">
            <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-300">
              <p className="font-semibold mb-1">Pagesa në pritje</p>
              <p>
                Mund të krijoni reklama tani, por do të aktivizohen vetëm pasi
                admin të konfirmojë pagesën tuaj.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Form */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-white mb-6">
          Krijo Reklamë të Re
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Titulli <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="p.sh. Shijo Magjine e Festave!"
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
                maxLength={100}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {formData.title.length}/100 karaktere
            </p>
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Kompania <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="p.sh. Coca Cola Albania"
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
                maxLength={50}
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              URL e Imazhit (opsionale)
            </label>
            <div className="relative">
              <Image className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/banner.jpg"
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Rekomandohet: 600x400px ose më e madhe
            </p>
          </div>

          {/* Link URL */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Link URL (opsionale)
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="url"
                name="linkUrl"
                value={formData.linkUrl}
                onChange={handleChange}
                placeholder="https://example.com"
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Ku do të dërgohen përdoruesit kur klikojnë reklamën
            </p>
          </div>

          {/* Preview */}
          {(formData.title || formData.imageUrl) && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Preview
              </label>
              <div className="relative h-32 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl flex flex-col items-center justify-center text-white backdrop-blur-sm border border-white/10 overflow-hidden">
                {formData.imageUrl && (
                  <img
                    src={formData.imageUrl}
                    alt="Preview"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
                <div className="relative z-10 text-center px-4">
                  <p className="font-bold text-sm mb-1 drop-shadow-lg">
                    {formData.title || "Titulli këtu..."}
                  </p>
                  <p className="text-xs text-cyan-300 drop-shadow-md">
                    {formData.company || "Kompania këtu..."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !canCreateMore}
            className="w-full py-3.5 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Duke krijuar...
              </>
            ) : (
              "Krijo Reklamën"
            )}
          </button>

          {!canCreateMore && (
            <p className="text-center text-red-400 text-sm">
              Ke arritur limitin e reklamave për këtë plan. Upgrade për më
              shumë.
            </p>
          )}
        </form>
      </div>

      {/* Tips */}
      <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-xl p-4">
        <h4 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
          💡 Tips për Reklama më të Mira:
        </h4>
        <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
          <li>Përdor tituj të shkurtër dhe tërheqës (max 100 karaktere)</li>
          <li>Zgjedh imazhe të qarta dhe profesionale (600x400px+)</li>
          <li>Sigurohu që linku funksionon dhe drejtohet ku duhet</li>
          <li>Reklama do të shqyrtohet nga admin para aktivizimit</li>
        </ul>
      </div>
    </motion.div>
  );
};

export default CreateAdForm;
