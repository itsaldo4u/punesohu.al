// src/components/admin/AdsTab.tsx - UPDATED WITH PAYMENT CONFIRMATION
import { useState, useEffect } from "react";
import {
  Trash2,
  CheckCircle,
  XCircle,
  ExternalLink,
  Eye,
  DollarSign,
  TrendingUp,
  MousePointer,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import type { Ad, AdSubscription, AdAnalytics, AdPlan } from "../../types";

interface AdsTabProps {
  onModalOpen?: (
    type: "approve" | "reject" | "delete" | "edit",
    id: string
  ) => void;
  onRefresh?: () => void;
}

export default function AdsTab({ onRefresh }: AdsTabProps) {
  const [ads, setAds] = useState<Ad[]>([]);
  const [subscriptions, setSubscriptions] = useState<AdSubscription[]>([]);
  const [analytics, setAnalytics] = useState<AdAnalytics[]>([]);
  const [plans, setPlans] = useState<AdPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewingPayment, setViewingPayment] = useState<AdSubscription | null>(
    null
  );

  useEffect(() => {
    fetchAll();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchAll, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [adsRes, subsRes, analyticsRes, plansRes] = await Promise.all([
        fetch("http://localhost:5000/ads"),
        fetch("http://localhost:5000/adSubscriptions"),
        fetch("http://localhost:5000/adAnalytics"),
        fetch("http://localhost:5000/adPlans"),
      ]);

      const adsData = await adsRes.json();
      const subsData = await subsRes.json();
      const analyticsData = await analyticsRes.json();
      const plansData = await plansRes.json();

      setAds(adsData);
      setSubscriptions(subsData);
      setAnalytics(analyticsData);
      setPlans(plansData);

      // Notify parent about pending payments
      if (onRefresh) {
        const pendingCount = subsData.filter(
          (s: AdSubscription) => s.paymentStatus === "pending"
        ).length;
        if (pendingCount > 0) {
          console.log(`📢 ${pendingCount} pending payments to review`);
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await fetch(`http://localhost:5000/ads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "active",
          approvedAt: new Date().toISOString(),
          approvedBy: "admin",
        }),
      });
      await fetchAll();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Error approving ad:", error);
    }
  };

  const handleReject = async (id: string) => {
    const reason = prompt("Arsyeja e refuzimit (opsionale):");
    try {
      await fetch(`http://localhost:5000/ads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "rejected",
          rejectedReason: reason || "Nuk përmbush kriteret",
        }),
      });
      await fetchAll();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Error rejecting ad:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("A jeni të sigurt që dëshironi ta fshini këtë reklamë?"))
      return;

    try {
      // Delete ad
      await fetch(`http://localhost:5000/ads/${id}`, { method: "DELETE" });

      // Delete analytics
      const adAnalytics = analytics.find((a) => a.adId === id);
      if (adAnalytics) {
        await fetch(`http://localhost:5000/adAnalytics/${adAnalytics.id}`, {
          method: "DELETE",
        });
      }

      await fetchAll();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Error deleting ad:", error);
    }
  };

  const handleConfirmPayment = async (subscriptionId: string) => {
    if (!confirm("Konfirmo që pagesa është bërë me sukses?")) return;

    try {
      // Update subscription
      await fetch(`http://localhost:5000/adSubscriptions/${subscriptionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentStatus: "confirmed",
          status: "active",
          approvedAt: new Date().toISOString(),
          approvedBy: "admin",
        }),
      });

      // Activate all ads for this subscription
      const subsAds = ads.filter((ad) => ad.subscriptionId === subscriptionId);
      await Promise.all(
        subsAds.map((ad) =>
          fetch(`http://localhost:5000/ads/${ad.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              status: "active",
              approvedAt: new Date().toISOString(),
              approvedBy: "admin",
            }),
          })
        )
      );

      alert("Pagesa u konfirmua! Reklamat janë aktivizuar.");
      setViewingPayment(null);
      await fetchAll();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Error confirming payment:", error);
      alert("Gabim gjatë konfirmimit!");
    }
  };
  const handleRejectPayment = async (subscriptionId: string) => {
    try {
      // 1. Anullo subscription-in
      await fetch(`http://localhost:5000/adSubscriptions/${subscriptionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "cancelled",
          paymentStatus: "rejected",
          rejectedAt: new Date().toISOString(),
          rejectedBy: "admin",
        }),
      });

      // 2. Refuzo të gjitha reklamat e lidhura
      const relatedAds = ads.filter(
        (ad) => ad.subscriptionId === subscriptionId
      );
      await Promise.all(
        relatedAds.map((ad) =>
          fetch(`http://localhost:5000/ads/${ad.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              status: "rejected",
              rejectedReason: "Pagesa u refuzua nga admin",
            }),
          })
        )
      );

      toast.success("Pagesa u refuzua dhe subscription-i u anulua.");
      setViewingPayment(null);
      await fetchAll();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Error rejecting payment:", error);
      toast.error("Gabim gjatë refuzimit të pagesës!");
    }
  };

  const getAdAnalytics = (adId: string) => {
    return analytics.find((a) => a.adId === adId);
  };

  const getAdSubscription = (subscriptionId: string) => {
    return subscriptions.find((s) => s.id === subscriptionId);
  };

  const stats = {
    total: ads.length,
    active: ads.filter((a) => a.status === "active").length,
    pending: ads.filter((a) => a.status === "pending").length,
    rejected: ads.filter((a) => a.status === "rejected").length,
    totalImpressions: analytics.reduce((sum, a) => sum + a.impressions, 0),
    totalClicks: analytics.reduce((sum, a) => sum + a.clicks, 0),
    pendingPayments: subscriptions.filter((s) => s.paymentStatus === "pending")
      .length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-xl shadow-2xl p-6 border border-white/10">
      {/* PENDING PAYMENTS ALERT */}
      {subscriptions.filter((s) => s.paymentStatus === "pending").length >
        0 && (
        <div className="mb-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-400/30 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">
                ⚠️ Pagesa në Pritje për Konfirmim
              </h3>
              <p className="text-yellow-300 text-sm mb-3">
                Ka{" "}
                {
                  subscriptions.filter((s) => s.paymentStatus === "pending")
                    .length
                }{" "}
                subscription(e) që presin konfirmimin tuaj të pagesës.
              </p>
              <div className="space-y-2">
                {subscriptions
                  .filter((s) => s.paymentStatus === "pending")
                  .slice(0, 3)
                  .map((sub) => {
                    const plan = plans.find((p) => p.id === sub.planId);
                    return (
                      <div
                        key={sub.id}
                        className="bg-white/5 border border-white/10 rounded-lg p-3 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-white font-medium">
                            {plan?.name || sub.planId} - €{sub.amount}
                          </p>
                          <p className="text-xs text-gray-400">
                            Ref: {sub.bankReference || "N/A"}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            const foundSub = subscriptions.find(
                              (s) => s.id === sub.id
                            );
                            if (foundSub) setViewingPayment(foundSub);
                          }}
                          className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-lg text-sm hover:bg-yellow-500/30 transition"
                        >
                          Shqyrto
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header with Stats */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            📢 Menaxhimi i Reklamave
          </h2>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
          <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/30 rounded-lg p-4">
            <p className="text-blue-300 text-sm">Total</p>
            <p className="text-2xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/30 rounded-lg p-4">
            <p className="text-green-300 text-sm">Aktive</p>
            <p className="text-2xl font-bold text-white">{stats.active}</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-400/30 rounded-lg p-4">
            <p className="text-yellow-300 text-sm">Në pritje</p>
            <p className="text-2xl font-bold text-white">{stats.pending}</p>
          </div>
          <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-400/30 rounded-lg p-4">
            <p className="text-red-300 text-sm">Refuzuar</p>
            <p className="text-2xl font-bold text-white">{stats.rejected}</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-400/30 rounded-lg p-4">
            <p className="text-cyan-300 text-sm flex items-center gap-1">
              <Eye className="w-3 h-3" /> Views
            </p>
            <p className="text-2xl font-bold text-white">
              {stats.totalImpressions.toLocaleString()}
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-400/30 rounded-lg p-4">
            <p className="text-purple-300 text-sm flex items-center gap-1">
              <MousePointer className="w-3 h-3" /> Clicks
            </p>
            <p className="text-2xl font-bold text-white">
              {stats.totalClicks.toLocaleString()}
            </p>
          </div>
          <div className="bg-gradient-to-br from-pink-500/20 to-pink-600/20 border border-pink-400/30 rounded-lg p-4">
            <p className="text-pink-300 text-sm flex items-center gap-1">
              <DollarSign className="w-3 h-3" /> Pagesa
            </p>
            <p className="text-2xl font-bold text-white">
              {stats.pendingPayments}
            </p>
            <p className="text-xs text-pink-300">në pritje</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="p-3 text-left text-gray-300 font-semibold">
                Preview
              </th>
              <th className="p-3 text-left text-gray-300 font-semibold">
                Titulli
              </th>
              <th className="p-3 text-left text-gray-300 font-semibold">
                Kompania
              </th>
              <th className="p-3 text-left text-gray-300 font-semibold">
                Statistika
              </th>
              <th className="p-3 text-left text-gray-300 font-semibold">
                Pagesa
              </th>
              <th className="p-3 text-left text-gray-300 font-semibold">
                Statusi
              </th>
              <th className="p-3 text-center text-gray-300 font-semibold">
                Veprime
              </th>
            </tr>
          </thead>
          <tbody>
            {ads.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-400">
                  Nuk ka reklama akoma.
                </td>
              </tr>
            ) : (
              ads.map((ad) => {
                const adAnalytics = getAdAnalytics(ad.id);
                const subscription = getAdSubscription(ad.subscriptionId);

                return (
                  <tr
                    key={ad.id}
                    className="border-b border-white/5 hover:bg-white/5 transition"
                  >
                    <td className="p-3">
                      {ad.imageUrl ? (
                        <img
                          src={ad.imageUrl}
                          alt={ad.title}
                          className="w-16 h-16 object-cover rounded-lg border border-white/10"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center text-xs text-gray-400">
                          No Image
                        </div>
                      )}
                    </td>
                    <td className="p-3">
                      <p className="text-white font-medium">{ad.title}</p>
                      {ad.linkUrl && (
                        <a
                          href={ad.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 text-xs mt-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Link
                        </a>
                      )}
                    </td>
                    <td className="p-3 text-gray-300">{ad.company}</td>
                    <td className="p-3">
                      <div className="text-xs space-y-1">
                        <div className="flex items-center gap-1 text-cyan-400">
                          <Eye className="w-3 h-3" />
                          {adAnalytics?.impressions.toLocaleString() || 0}
                        </div>
                        <div className="flex items-center gap-1 text-purple-400">
                          <MousePointer className="w-3 h-3" />
                          {adAnalytics?.clicks || 0}
                        </div>
                        <div className="flex items-center gap-1 text-green-400">
                          <TrendingUp className="w-3 h-3" />
                          {adAnalytics?.ctr.toFixed(2) || 0}% CTR
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      {subscription && (
                        <div className="text-xs">
                          <p className="text-gray-400">
                            €{subscription.amount}
                          </p>
                          <button
                            onClick={() => setViewingPayment(subscription)}
                            className={`px-2 py-1 rounded text-xs mt-1 ${
                              subscription.paymentStatus === "confirmed"
                                ? "bg-green-500/20 text-green-300"
                                : "bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30"
                            }`}
                          >
                            {subscription.paymentStatus === "confirmed"
                              ? "✓ Konfirmuar"
                              : "Shiko"}
                          </button>
                        </div>
                      )}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          ad.status === "active"
                            ? "bg-green-500/20 text-green-300 border border-green-400/30"
                            : ad.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-300 border border-yellow-400/30"
                            : "bg-red-500/20 text-red-300 border border-red-400/30"
                        }`}
                      >
                        {ad.status === "active"
                          ? "Aktive"
                          : ad.status === "pending"
                          ? "Në pritje"
                          : "Refuzuar"}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex justify-center gap-2">
                        {ad.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleApprove(ad.id)}
                              className="text-green-400 hover:text-green-300 transition"
                              title="Aprovo"
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleReject(ad.id)}
                              className="text-red-400 hover:text-red-300 transition"
                              title="Refuzo"
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleDelete(ad.id)}
                          className="text-gray-400 hover:text-red-400 transition"
                          title="Fshi"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Payment Proof Modal */}
      {viewingPayment && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold mb-4 text-white">
              Detajet e Pagesës
            </h3>

            <div className="space-y-3 mb-6">
              <div>
                <p className="text-sm text-gray-400">Shuma:</p>
                <p className="text-lg font-bold text-white">
                  €{viewingPayment.amount} {viewingPayment.currency}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Metoda:</p>
                <p className="text-white">{viewingPayment.paymentMethod}</p>
              </div>
              {viewingPayment.bankReference && (
                <div>
                  <p className="text-sm text-gray-400">Referenca:</p>
                  <p className="text-white font-mono text-sm">
                    {viewingPayment.bankReference}
                  </p>
                </div>
              )}
              {viewingPayment.paymentProof && (
                <div>
                  <p className="text-sm text-gray-400 mb-2">
                    Proof of Payment:
                  </p>
                  <img
                    src={viewingPayment.paymentProof}
                    alt="Payment Proof"
                    className="w-full rounded-lg border border-white/10"
                  />
                </div>
              )}
            </div>

            {/* Butonat në fund të modalit – TANI ME REFUZIM DHE KONFIRMIM */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setViewingPayment(null)}
                className="px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg transition font-medium"
              >
                Mbyll
              </button>

              {viewingPayment.paymentStatus === "pending" && (
                <>
                  {/* BUTONI REFUZO – I KUQ, ME KONFIRMIM DHE IKONË */}
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Je i sigurt që do ta REFUZOSH këtë pagesë?\n\nKjo do të anulojë subscription-in dhe reklamat e lidhura me të.\n\nKjo veprim nuk mund të zhbëhet!"
                        )
                      ) {
                        handleRejectPayment(viewingPayment.id);
                      }
                    }}
                    className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-lg font-medium transition shadow-lg flex items-center gap-2"
                  >
                    <XCircle className="w-5 h-5" />
                    Refuzo Pagesën
                  </button>

                  {/* BUTONI KONFIRMO – I GJELBËR (siç e ke tani) */}
                  <button
                    onClick={() => handleConfirmPayment(viewingPayment.id)}
                    className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg font-medium transition shadow-lg flex items-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Konfirmo Pagesën
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
