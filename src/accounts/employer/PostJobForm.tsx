import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Building2,
  AlertCircle,
  Loader2,
  Sparkles,
  Star,
  Crown,
  ShieldCheck,
  X,
  CreditCard,
  Lock,
  Zap,
  Rocket,
  ImageIcon,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useEmployer } from "../../context/EmployerContext";
import axios from "axios";
import type { AdPlan } from "../../types"; // ← Vetëm ky import i ri (ose "../../types")

// Ikonat që përdoren në paketat VIP
const iconMap = {
  Zap,
  Crown,
  Rocket,
};

interface Props {
  existingJob?: any;
  onSuccess?: () => void;
}

const PostJobForm: React.FC<Props> = ({ existingJob, onSuccess }) => {
  const { user } = useAuth();
  const { refetch } = useEmployer();
  const isEdit = !!existingJob;

  const [vipPackages, setVipPackages] = useState<AdPlan[]>([]); // ← Tani AdPlan
  const [loadingPackages, setLoadingPackages] = useState(true);

  const [companyProfile, setCompanyProfile] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    salary: "",
    description: "",
    category: "",
    logo: "",
    coverImage: "",
    phone: "",
  });

  const [requirements, setRequirements] = useState("");
  const [selectedVipPackage, setSelectedVipPackage] = useState<string | null>(
    null
  );
  const [showVipSelection, setShowVipSelection] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardHolder: "",
  });

  const selectedPackage = vipPackages.find((p) => p.id === selectedVipPackage);

  // Helper për ngjyrat – merr nga DB
  const getColorClasses = (pkg: AdPlan) => ({
    bg: pkg.bgColor || "bg-white/5",
    border: pkg.borderColor || "border-white/10",
    text: pkg.textColor || "text-white",
    gradient: `${pkg.gradientFrom} ${pkg.gradientTo}`,
  });

  // ========================================
  // FETCH VIP PACKAGES
  // ========================================
  useEffect(() => {
    const fetchVipPackages = async () => {
      try {
        setLoadingPackages(true);
        const res = await fetch("http://localhost:5000/vipPackages"); // ose /adPlans nëse e ke ribërë
        if (!res.ok) throw new Error("Failed to fetch VIP packages");
        const data: AdPlan[] = await res.json();
        setVipPackages(data);
      } catch (err) {
        console.error("Error fetching VIP packages:", err);
        alert("Gabim në ngarkimin e pakove VIP. Provo më vonë.");
      } finally {
        setLoadingPackages(false);
      }
    };

    fetchVipPackages();
  }, []);

  // ========================================
  // FETCH COMPANY PROFILE
  // ========================================
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      try {
        const res = await axios.get(
          `http://localhost:5000/employerProfiles?userId=${user.id}`
        );
        if (res.data.length > 0) {
          const profile = res.data[0];
          setCompanyProfile(profile);

          if (!isEdit) {
            setFormData((prev) => ({
              ...prev,
              company: profile.companyName || prev.company,
              location: profile.location || prev.location,
              logo: profile.logo || prev.logo,
              phone: profile.phone || prev.phone,
            }));
          }
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, [user, isEdit]);

  // Fill form për edit
  useEffect(() => {
    if (existingJob) {
      setFormData({
        title: existingJob.title || "",
        company: existingJob.company || "",
        location: existingJob.location || "",
        type: existingJob.type || "Full-time",
        salary: existingJob.salary || "",
        description: existingJob.description || "",
        category: existingJob.category || "",
        logo: existingJob.logo || "",
        coverImage: existingJob.coverImage || "",
        phone: existingJob.phone || "",
      });
      setRequirements(
        Array.isArray(existingJob.requirements)
          ? existingJob.requirements.join("\n")
          : ""
      );

      if (existingJob.isSponsored && existingJob.vipPackage) {
        setSelectedVipPackage(existingJob.vipPackage);
      }
    }
  }, [existingJob]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status !== "idle") setStatus("idle");
  };

  // ========================================
  // VIP TOGGLE & SELECTION
  // ========================================
  const handleVipToggle = () => {
    if (!selectedVipPackage) {
      setShowVipSelection(true);
    } else {
      setSelectedVipPackage(null);
      setShowVipSelection(false);
    }
  };

  const handlePackageSelect = (packageId: string) => {
    setSelectedVipPackage(packageId);
    setShowVipSelection(false);
  };

  // ========================================
  // SUBMIT & PAYMENT
  // ========================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedVipPackage && !existingJob?.sponsoredPaid) {
      setShowPayment(true);
      return;
    }

    await submitJob();
  };

  const handlePayment = async () => {
    if (!paymentData.cardNumber || !paymentData.expiry || !paymentData.cvv) {
      alert("Ju lutem plotësoni të gjitha fushat e pagesës");
      return;
    }

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000)); // simulim pagese
    setShowPayment(false);
    await submitJob(true);
  };

  const submitJob = async (paymentCompleted = false) => {
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const reqs = requirements
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean);

      const jobData: any = {
        ...formData,
        employerId: user?.id || existingJob?.employerId,
        employerEmail: user?.email || existingJob?.employerEmail,
        requirements: reqs.length > 0 ? reqs : undefined,
        postedDate: existingJob?.postedDate || new Date().toISOString(),
        updatedDate: new Date().toISOString(),
        status: isEdit ? existingJob.status : "pending",
        isSponsored: !!selectedVipPackage,
        vipPackage: selectedVipPackage || null,
        sponsoredRequestedAt: selectedVipPackage
          ? existingJob?.sponsoredRequestedAt || new Date().toISOString()
          : null,
        sponsoredPaid: paymentCompleted || existingJob?.sponsoredPaid || false,
        sponsoredUntil:
          paymentCompleted && selectedPackage
            ? new Date(
                Date.now() +
                  (selectedPackage.duration || 30) * 24 * 60 * 60 * 1000
              ).toISOString()
            : existingJob?.sponsoredUntil || null,
        views: existingJob?.views || 0,
        applicationsCount: existingJob?.applicationsCount || 0,
      };

      let res;
      if (isEdit && existingJob?.id) {
        res = await fetch(`http://localhost:5000/jobOffers/${existingJob.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(jobData),
        });
      } else {
        res = await fetch("http://localhost:5000/jobOffers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(jobData),
        });
      }

      if (!res.ok) throw new Error("Network response not ok");

      setStatus("success");
      refetch?.();
      onSuccess?.();

      if (!isEdit) {
        setTimeout(() => {
          setFormData({
            title: "",
            company: companyProfile?.companyName || "",
            location: companyProfile?.location || "",
            type: "Full-time",
            salary: "",
            description: "",
            category: "",
            logo: companyProfile?.logo || "",
            coverImage: "",
            phone: "",
          });
          setRequirements("");
          setSelectedVipPackage(null);
          setStatus("idle");
          setPaymentData({
            cardNumber: "",
            expiry: "",
            cvv: "",
            cardHolder: "",
          });
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading state
  if (loadingPackages) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center">
        <Loader2 className="w-10 h-10 animate-spin mx-auto text-cyan-400" />
        <p className="text-xl text-gray-400 mt-4">
          Duke ngarkuar paketat VIP...
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-4xl mx-auto space-y-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {isEdit ? "Modifiko Postimin" : "Publiko Postim të Ri"}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {isEdit
              ? "Ndrysho detajet dhe ruaj ndryshimet"
              : "Të gjitha ofertat aprovohen brenda 24 orëve"}
          </p>
        </div>

        {/* SUCCESS / ERROR */}
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 rounded-xl flex items-start gap-3"
          >
            <ShieldCheck className="w-6 h-6 text-emerald-400 mt-0.5" />
            <div>
              <span className="text-emerald-300 font-bold block">
                {isEdit
                  ? "Oferta e punës u përditësua me sukses!"
                  : selectedVipPackage
                  ? "Kërkesa VIP u dërgua! Sponsorizimi do aktivizohet pas aprovimit."
                  : "Postimi u dërgua për aprovim!"}
              </span>
              {!isEdit && (
                <p className="text-sm text-gray-300 mt-1">
                  {selectedVipPackage
                    ? "Admin do ta aprovoj brenda 24 orëve. Do të njoftohesh me email."
                    : "Do të rishikohet nga Admin brenda 24 orëve."}
                </p>
              )}
            </div>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg flex items-center gap-2"
          >
            <AlertCircle className="w-5 h-5 text-red-400" />
            <span className="text-red-300 text-sm font-medium">
              Gabim! Provo përsëri.
            </span>
          </motion.div>
        )}

        {/* MAIN FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-4"
        >
          {/* Logo */}
          <div className="grid md:grid-cols-2 gap-3 pb-4 border-b border-white/10">
            <div>
              <label className="flex items-center gap-2 text-cyan-300 text-sm font-medium mb-2">
                <Building2 className="w-4 h-4" />
                Logo
              </label>
              <input
                name="logo"
                value={formData.logo}
                onChange={handleChange}
                placeholder="https://example.com/logo.png"
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm"
              />
              {formData.logo && (
                <div className="relative w-16 h-16 mt-2 bg-white/5 rounded-lg overflow-hidden">
                  <img
                    src={formData.logo}
                    alt="Logo"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, logo: "" })}
                    className="absolute top-1 right-1 p-0.5 bg-red-500/80 rounded-full"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              )}
            </div>

            {/* Cover Image */}
            <div>
              <label className="flex items-center gap-2 text-purple-300 text-sm font-medium mb-2">
                <ImageIcon className="w-4 h-4" />
                Cover Image
              </label>
              <input
                name="coverImage"
                value={formData.coverImage}
                onChange={handleChange}
                placeholder="https://example.com/cover.jpg"
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm"
              />
              {formData.coverImage && (
                <div className="relative w-full h-20 mt-2 bg-white/5 rounded-lg overflow-hidden">
                  <img
                    src={formData.coverImage}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, coverImage: "" })}
                    className="absolute top-1 right-1 p-0.5 bg-red-500/80 rounded-full"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Titulli */}
          <div>
            <label className="flex items-center gap-2 text-cyan-300 text-sm font-medium mb-2">
              <Briefcase className="w-4 h-4" />
              Titulli *
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Senior React Developer"
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
            />
          </div>

          {/* Kompania + Lokacioni */}
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="text-purple-300 text-sm mb-2 block">
                Kompania *
              </label>
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="text-pink-300 text-sm mb-2 block">
                Lokacioni *
              </label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
              />
            </div>
          </div>

          {/* Tipi, Paga, Kategoria */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-indigo-300 text-sm mb-2 block">
                Tipi *
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>Internship</option>
              </select>
            </div>
            <div>
              <label className="text-green-300 text-sm mb-2 block">Paga</label>
              <input
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="€2500 - €3500"
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="text-orange-300 text-sm mb-2 block">
                Kategoria
              </label>
              <input
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="IT, Marketing..."
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
              />
            </div>
          </div>

          {/* Përshkrimi */}
          <div>
            <label className="text-blue-300 text-sm mb-2 block">
              Përshkrimi *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white resize-none text-sm"
            />
          </div>

          {/* Kërkesat */}
          <div>
            <label className="text-teal-300 text-sm mb-2 block">
              Kërkesat (një për rresht)
            </label>
            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              rows={3}
              placeholder="3+ vjet eksperiencë&#10;TypeScript&#10;React"
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white resize-none font-mono text-sm"
            />
          </div>

          {/* Nr. Kontakti */}
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="text-pink-300 text-sm mb-2 block">
                Nr.Kontakti *
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
              />
            </div>
          </div>

          {/* VIP TOGGLE */}
          <div className="p-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg">
                  <Crown className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-yellow-300">
                    {selectedPackage ? selectedPackage.name : "VIP Premium"}
                  </h3>
                  <p className="text-xs text-gray-300">
                    {selectedPackage
                      ? `${selectedPackage.duration} ditë në krye • ${selectedPackage.price}€`
                      : "Zgjedh një paketë VIP"}
                  </p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!selectedVipPackage}
                  disabled={existingJob?.sponsoredPaid === true}
                  onChange={handleVipToggle}
                  className="sr-only peer"
                />
                <div
                  className={`w-14 h-7 rounded-full transition-all ${
                    existingJob?.sponsoredPaid
                      ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                      : "bg-gray-700 peer-checked:bg-gradient-to-r peer-checked:from-yellow-400 peer-checked:to-orange-500"
                  } peer peer-checked:after:translate-x-7 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all`}
                />
              </label>
            </div>

            {selectedVipPackage && !existingJob?.sponsoredPaid && (
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                type="button"
                onClick={() => setShowVipSelection(true)}
                className="mt-3 w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white font-medium transition"
              >
                Ndrysho Paketën
              </motion.button>
            )}

            {existingJob?.sponsoredPaid && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500 rounded-lg"
              >
                <p className="text-green-300 text-sm font-bold flex items-center gap-2">
                  <Crown className="w-5 h-5" />
                  {selectedPackage?.name || "VIP"} AKTIVE deri më{" "}
                  {existingJob.sponsoredUntil
                    ? new Date(existingJob.sponsoredUntil).toLocaleDateString(
                        "sq-AL"
                      )
                    : "N/A"}
                </p>
              </motion.div>
            )}

            {selectedVipPackage && !existingJob?.sponsoredPaid && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 p-3 bg-black/30 rounded-lg border border-yellow-600/50 text-xs text-yellow-200"
              >
                <p className="flex items-start gap-2">
                  <Star className="w-4 h-4 fill-current mt-0.5 flex-shrink-0" />
                  <span>
                    Postimi do të shfaqet në krye për{" "}
                    {selectedPackage?.duration} ditë me badge VIP pas pagesës{" "}
                    {selectedPackage?.price}€
                  </span>
                </p>
              </motion.div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 font-bold rounded-lg flex items-center justify-center gap-2 transition ${
              selectedVipPackage
                ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black"
                : "bg-gradient-to-r from-cyan-500 to-purple-600 text-white"
            } disabled:opacity-60`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Duke dërguar...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                {isEdit
                  ? "Ruaj Ndryshimet"
                  : selectedVipPackage
                  ? `Vazhdo në Pagesë (${selectedPackage?.price}€)`
                  : "Publiko Falas"}
              </>
            )}
          </button>
        </form>
      </div>

      {/* VIP SELECTION MODAL */}
      <AnimatePresence>
        {showVipSelection && vipPackages.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowVipSelection(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Zgjedh Paketën VIP
                </h2>
                <p className="text-gray-400">
                  Rrit dukshmërinë e ofertës tënde
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {vipPackages.map((pkg) => {
                  const colors = getColorClasses(pkg);
                  const Icon = iconMap[pkg.icon || "Zap"];

                  return (
                    <motion.button
                      key={pkg.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePackageSelect(pkg.id)}
                      className={`relative p-5 rounded-xl border-2 transition-all ${
                        selectedVipPackage === pkg.id
                          ? `${colors.border} ${colors.bg} shadow-lg`
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                          POPULARE
                        </div>
                      )}

                      <div
                        className={`w-12 h-12 mx-auto mb-3 rounded-xl ${colors.bg} flex items-center justify-center`}
                      >
                        <Icon className={`w-6 h-6 ${colors.text}`} />
                      </div>

                      <h3 className={`text-lg font-bold mb-1 ${colors.text}`}>
                        {pkg.name}
                      </h3>
                      <p className="text-3xl font-bold text-white mb-1">
                        €{pkg.price}
                      </p>
                      <p className="text-xs text-gray-400 mb-4">
                        {pkg.duration} ditë
                      </p>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Star
                            className={`w-3 h-3 ${colors.text} fill-current`}
                          />
                          <span>{pkg.duration} ditë në krye</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Star
                            className={`w-3 h-3 ${colors.text} fill-current`}
                          />
                          <span>Dukshmëri e lartë</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Star
                            className={`w-3 h-3 ${colors.text} fill-current`}
                          />
                          <span>Badge VIP</span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <button
                onClick={() => setShowVipSelection(false)}
                className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition"
              >
                Mbyll
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PAYMENT MODAL */}
      <AnimatePresence>
        {showPayment && selectedPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-gradient-to-br from-slate-900 to-purple-900 border border-white/20 rounded-2xl p-6 max-w-md w-full"
            >
              <div className="text-center mb-5">
                <div
                  className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-r ${
                    getColorClasses(selectedPackage).gradient
                  } flex items-center justify-center`}
                >
                  {React.createElement(iconMap[selectedPackage.icon], {
                    className: "w-8 h-8 text-white",
                  })}
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  Aktivizo {selectedPackage.name}
                </h3>
                <p className="text-gray-300 text-sm">
                  {selectedPackage.duration} ditë në krye
                </p>
              </div>

              <div className="bg-black/30 rounded-lg p-4 mb-5 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">
                    {selectedPackage.name} ({selectedPackage.duration} ditë)
                  </span>
                  <span className="text-white font-bold">
                    {selectedPackage.price}.00€
                  </span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between">
                  <span className="text-white font-bold">Totali</span>
                  <span
                    className={`text-2xl font-bold ${
                      getColorClasses(selectedPackage).text
                    }`}
                  >
                    {selectedPackage.price}.00€
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center gap-2 mb-3">
                    <CreditCard className="w-5 h-5 text-cyan-400" />
                    <span className="text-white font-medium text-sm">
                      Kartë Krediti/Debiti
                    </span>
                  </div>
                  <input
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    onChange={(e) =>
                      setPaymentData({
                        ...paymentData,
                        cardNumber: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm mb-2"
                  />
                  <input
                    placeholder="Emri në kartë"
                    value={paymentData.cardHolder}
                    onChange={(e) =>
                      setPaymentData({
                        ...paymentData,
                        cardHolder: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm mb-2"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="MM/YY"
                      value={paymentData.expiry}
                      onChange={(e) =>
                        setPaymentData({
                          ...paymentData,
                          expiry: e.target.value,
                        })
                      }
                      className="px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm"
                    />
                    <input
                      placeholder="CVV"
                      value={paymentData.cvv}
                      onChange={(e) =>
                        setPaymentData({ ...paymentData, cvv: e.target.value })
                      }
                      className="px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Lock className="w-3 h-3" />
                  <span>Pagesa është e sigurt dhe e enkriptuar</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowPayment(false)}
                  disabled={isSubmitting}
                  className="flex-1 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition text-sm font-medium"
                >
                  Anulo
                </button>
                <button
                  onClick={handlePayment}
                  disabled={isSubmitting}
                  className={`flex-1 py-3 bg-gradient-to-r ${
                    getColorClasses(selectedPackage).gradient
                  } text-white rounded-lg font-bold hover:shadow-lg transition flex items-center justify-center gap-2`}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Paguaj {selectedPackage.price}€
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PostJobForm;
