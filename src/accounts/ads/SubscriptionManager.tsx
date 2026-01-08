// src/accounts/advertiser/SubscriptionManager.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Crown,
  Zap,
  Rocket,
  CreditCard,
  Upload,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useAdvertiser } from "../../context/AdvertiserContext";
import toast from "react-hot-toast";

const SubscriptionManager: React.FC = () => {
  const { subscription, plans, createSubscription, paymentHistory } =
    useAdvertiser();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [duration] = useState(1);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [paymentData, setPaymentData] = useState({
    bankReference: "",
    paymentProofUrl: "",
  });

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    setShowPaymentForm(true);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPlan) {
      toast.error("Zgjedh një plan!");
      return;
    }

    if (!paymentData.bankReference) {
      toast.error("Shkruaj referencën e pagesës!");
      return;
    }

    try {
      setLoading(true);

      await createSubscription(selectedPlan, duration, {
        method: "bank_transfer",
        bankReference: paymentData.bankReference,
        paymentProof: paymentData.paymentProofUrl || undefined,
      });

      toast.success(
        "Kërkesa për subscription u dërgua! Pasi admin të konfirmojë pagesën, do të aktivizohet."
      );

      setShowPaymentForm(false);
      setSelectedPlan(null);
      setPaymentData({ bankReference: "", paymentProofUrl: "" });
    } catch (error: any) {
      console.error("Payment error:", error);
      toast.error(error.message || "Gabim gjatë procesimit të pagesës!");
    } finally {
      setLoading(false);
    }
  };

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case "basic":
        return <Zap className="w-6 h-6" />;
      case "premium":
        return <Crown className="w-6 h-6" />;
      case "enterprise":
        return <Rocket className="w-6 h-6" />;
      default:
        return <Zap className="w-6 h-6" />;
    }
  };

  const selectedPlanDetails = plans.find((p) => p.id === selectedPlan);
  const totalAmount = selectedPlanDetails
    ? selectedPlanDetails.price * duration
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Current Subscription */}
      {subscription && (
        <div
          className={`border rounded-2xl p-6 ${
            subscription.status === "active"
              ? "bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/30"
              : "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-400/30"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-white">
                Subscription Aktual
              </h3>
              <p className="text-sm text-gray-300">
                Plani:{" "}
                {plans.find((p) => p.id === subscription.planId)?.name ||
                  subscription.planId}
              </p>
            </div>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                subscription.status === "active"
                  ? "bg-green-500/20 text-green-300"
                  : subscription.status === "pending"
                  ? "bg-yellow-500/20 text-yellow-300"
                  : "bg-red-500/20 text-red-300"
              }`}
            >
              {subscription.status === "active"
                ? "Aktive"
                : subscription.status === "pending"
                ? "Në pritje"
                : "Expired"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Fillon:</p>
              <p className="text-white font-medium">{subscription.startDate}</p>
            </div>
            <div>
              <p className="text-gray-400">Përfundon:</p>
              <p className="text-white font-medium">{subscription.endDate}</p>
            </div>
            <div>
              <p className="text-gray-400">Pagesa:</p>
              <p className="text-white font-medium">
                €{subscription.amount} {subscription.currency}
              </p>
            </div>
            <div>
              <p className="text-gray-400">Status Pagese:</p>
              <p
                className={`font-medium ${
                  subscription.paymentStatus === "confirmed"
                    ? "text-green-400"
                    : "text-yellow-400"
                }`}
              >
                {subscription.paymentStatus === "confirmed"
                  ? "Konfirmuar"
                  : "Në pritje"}
              </p>
            </div>
          </div>

          {subscription.paymentStatus === "pending" && (
            <div className="mt-4 flex items-start gap-2 bg-yellow-500/10 border border-yellow-400/30 rounded-lg p-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-300">
                Pagesa juaj është në pritje për konfirmim nga admin. Do të
                njoftoheni kur të aktivizohet.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Plans */}
      {!showPaymentForm && (
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Zgjedh Planin</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                whileHover={{ scale: 1.02 }}
                className={`bg-white/5 backdrop-blur-xl border rounded-2xl p-6 relative ${
                  plan.popular
                    ? "border-purple-400/50 shadow-xl shadow-purple-500/20"
                    : "border-white/10"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                    MË E ZGJEDHUR
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      plan.id === "basic"
                        ? "bg-cyan-500/20 text-cyan-400"
                        : plan.id === "premium"
                        ? "bg-purple-500/20 text-purple-400"
                        : "bg-pink-500/20 text-pink-400"
                    }`}
                  >
                    {getPlanIcon(plan.id)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {plan.maxAds === 999 ? "Unlimited" : plan.maxAds}{" "}
                      reklama/muaj
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-4xl font-bold text-white">€{plan.price}</p>
                  <p className="text-sm text-gray-400">/ muaj</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePlanSelect(plan.id)}
                  disabled={
                    subscription?.planId === plan.id &&
                    subscription.status === "active"
                  }
                  className={`w-full py-3 rounded-xl font-semibold transition ${
                    subscription?.planId === plan.id &&
                    subscription.status === "active"
                      ? "bg-white/5 text-gray-500 cursor-not-allowed"
                      : plan.popular
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-xl"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {subscription?.planId === plan.id &&
                  subscription.status === "active"
                    ? "Plan Aktual"
                    : "Zgjedh Planin"}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Payment Form */}
      {/* =================== FORMA E PAGESËS – SUPER PROFESIONALE TANI =================== */}
      {showPaymentForm && selectedPlanDetails && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Konfirmo Pagesën</h2>
            <button
              onClick={() => {
                setShowPaymentForm(false);
                setSelectedPlan(null);
              }}
              className="text-gray-400 hover:text-white text-sm"
            >
              Anulo
            </button>
          </div>

          {/* PLANI I ZGJEDHUR */}
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-300">Plani i Zgjedhur:</p>
                <p className="text-2xl font-bold text-white">
                  {selectedPlanDetails.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-white">€{totalAmount}</p>
                <p className="text-gray-400">për {duration} muaj</p>
              </div>
            </div>
          </div>

          {/* KODI UNIK I PAGESËS – KY ËSHTË ÇELËSI! */}
          <div className="mb-6 bg-gradient-to-r from-orange-600/20 to-red-600/20 border-2 border-orange-400/50 rounded-2xl p-6 text-center">
            <p className="text-orange-300 font-bold text-lg mb-2">
              PËRDORE KËTË KOD NË PËRSHKRIMIN E PAGESËS
            </p>
            <div className="flex items-center justify-center gap-4">
              <code className="text-3xl font-bold text-white tracking-wider bg-black/40 px-6 py-4 rounded-xl">
                AD{new Date().getFullYear()}
                {String(new Date().getMonth() + 1).padStart(2, "0")}-
                {selectedPlanDetails.id.toUpperCase()}
              </code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    `AD${new Date().getFullYear()}${String(
                      new Date().getMonth() + 1
                    ).padStart(2, "0")}-${selectedPlanDetails.id.toUpperCase()}`
                  );
                  toast.success("Kodi u kopjua!");
                }}
                className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-2"
              >
                <Upload className="w-5 h-5" /> Kopjo
              </button>
            </div>
            <p className="text-xs text-orange-200 mt-3">
              Pa këtë kod, pagesa nuk mund të identifikohet automatikisht.
            </p>
          </div>

          {/* DETAJET BANKARE ME COPY BUTTONS */}
          <div className="bg-gradient-to-r from-cyan-600/10 to-blue-600/10 border border-cyan-400/40 rounded-2xl p-6 mb-6 space-y-5">
            <h3 className="text-xl font-bold text-cyan-300 mb-4 flex items-center gap-3">
              <CreditCard className="w-7 h-7" />
              Transfertë Bankare – Detajet
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-black/30 rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-gray-400">Përfituesi</p>
                  <p className="text-white font-bold">
                    JobPortal Albania Sh.pk
                  </p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText("JobPortal Albania Sh.pk");
                    toast.success("U kopjua!");
                  }}
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  <Upload className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-black/30 rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-gray-400">IBAN</p>
                  <p className="text-white font-mono text-lg">
                    AL35 2021 1109 0000 0000 0123 4567
                  </p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      "AL35202111090000000001234567"
                    );
                    toast.success("U kopjua!");
                  }}
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  <Upload className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-gray-400">Banka</p>
                <p className="text-white font-bold">Raiffeisen Bank Albania</p>
              </div>

              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-gray-400">SWIFT/BIC</p>
                <p className="text-white font-mono">SGSBALTX</p>
              </div>
            </div>
          </div>

          {/* INPUTET E PAGESËS */}
          <form onSubmit={handlePaymentSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Referenca nga banka juaj <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={paymentData.bankReference}
                onChange={(e) =>
                  setPaymentData({
                    ...paymentData,
                    bankReference: e.target.value,
                  })
                }
                placeholder="p.sh. REF20251215001 ose 123456789"
                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white text-lg placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                required
              />
              <p className="text-xs text-gray-400 mt-2">
                Shkruaj numrin që të shfaqet në aplikacionin e bankës pas
                pagesës
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Link i screenshot-it të pagesës (opsionale)
              </label>
              <input
                type="url"
                value={paymentData.paymentProofUrl}
                onChange={(e) =>
                  setPaymentData({
                    ...paymentData,
                    paymentProofUrl: e.target.value,
                  })
                }
                placeholder="https://i.imgur.com/abc123.jpg"
                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xl font-bold rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all disabled:opacity-60 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  Duke dërguar... <Loader2 className="w-6 h-6 animate-spin" />
                </>
              ) : (
                <>
                  Dërgo Pagesën dhe Aktivizo Planin{" "}
                  <Upload className="w-6 h-6" />
                </>
              )}
            </button>
          </form>

          {/* MESAZHI FINAL */}
          <div className="mt-6 bg-gradient-to-r from-green-600/10 to-emerald-600/10 border border-green-400/40 rounded-2xl p-6 text-center">
            <p className="text-green-300 font-medium">
              Pasi të paguash me{" "}
              <strong className="text-white">
                kodin e mësipërm në përshkrim
              </strong>
              ,<br />
              subscription-i yt do të aktivizohet{" "}
              <strong>brenda 24 orëve</strong>.
            </p>
          </div>
        </motion.div>
      )}

      {/* Payment History */}
      {paymentHistory.length > 0 && (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">
            Historiku i Pagesave
          </h3>
          <div className="space-y-3">
            {paymentHistory.map((payment) => (
              <div
                key={payment.id}
                className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-white font-medium">
                    €{payment.amount} {payment.currency}
                  </p>
                  <p className="text-sm text-gray-400">
                    {new Date(payment.createdAt).toLocaleDateString("sq-AL")}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    payment.status === "completed"
                      ? "bg-green-500/20 text-green-300"
                      : payment.status === "pending"
                      ? "bg-yellow-500/20 text-yellow-300"
                      : "bg-red-500/20 text-red-300"
                  }`}
                >
                  {payment.status === "completed"
                    ? "Kompletuar"
                    : payment.status === "pending"
                    ? "Në pritje"
                    : "Dështuar"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default SubscriptionManager;
