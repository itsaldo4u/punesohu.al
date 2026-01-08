// src/components/admin/JobsTab.tsx
import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  XCircle,
  Edit2,
  Trash2,
  AlertCircle,
  Crown,
  Download,
  Euro,
  Ban,
  Loader2,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import type { JobOffer, VipPackage } from "../../types";
const MAX_VIP_SLOTS = 30;

interface JobsTabProps {
  onModalOpen: (
    type: "approve" | "reject" | "delete" | "edit",
    id: string
  ) => void;
  onRefresh?: () => void;
}

const JobsTab: React.FC<JobsTabProps> = ({ onModalOpen, onRefresh }) => {
  const [jobs, setJobs] = useState<JobOffer[]>([]);
  const [vipPackages, setVipPackages] = useState<Record<string, VipPackage>>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [loadingPackages, setLoadingPackages] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Fetch ofertat e punës
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/jobOffers");
      const data = await response.json();
      setJobs(data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      alert("Gabim gjatë ngarkimit të ofertave.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch paketat VIP (të njëjta që përdor PostJobForm dhe VipPackagesManagement)
  const fetchVipPackages = async () => {
    try {
      const res = await fetch("http://localhost:5000/vipPackages");
      const data: VipPackage[] = await res.json();

      // Konverto në objekt për qasje të shpejtë me id
      const packagesMap: Record<string, VipPackage> = {};
      data.forEach((pkg) => {
        packagesMap[pkg.id] = pkg;
      });
      setVipPackages(packagesMap);
    } catch (error) {
      console.error("Error fetching VIP packages:", error);
      alert("Gabim gjatë ngarkimit të pakove VIP.");
    } finally {
      setLoadingPackages(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchVipPackages();
  }, []);

  // Konfirmo pagesën VIP
  const confirmVipPayment = async (jobId: string) => {
    const activeVipCount = jobs.filter(
      (j) => j.sponsoredPaid && j.status === "approved"
    ).length;

    if (activeVipCount >= MAX_VIP_SLOTS) {
      alert(`Ka ${MAX_VIP_SLOTS} VIP aktive. Prisni të lirohet një vend!`);
      return;
    }

    const job = jobs.find((j) => String(j.id) === jobId);
    if (!job || !job.vipPackage) return;

    const packageInfo = vipPackages[job.vipPackage];
    if (!packageInfo) {
      alert("Paketa VIP nuk u gjet. Provo të rifreskosh faqen.");
      return;
    }

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + packageInfo.duration);

    setActionLoading(jobId);

    try {
      const res = await fetch(`http://localhost:5000/jobOffers/${jobId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sponsoredPaid: true,
          sponsoredUntil: expiryDate.toISOString(),
          status: "approved",
        }),
      });

      if (!res.ok) throw new Error("Failed to confirm payment");

      await fetchJobs();
      onRefresh?.();
    } catch (err) {
      console.error("Error confirming VIP payment:", err);
      alert("Gabim! Pagesa nuk u konfirmua.");
    } finally {
      setActionLoading(null);
    }
  };

  // Anulo VIP
  const cancelVip = async (jobId: string) => {
    if (!confirm("Je i sigurt që dëshiron të anulosh VIP për këtë ofertë?"))
      return;

    setActionLoading(jobId);

    try {
      const res = await fetch(`http://localhost:5000/jobOffers/${jobId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isSponsored: false,
          vipPackage: null,
          sponsoredPaid: false,
          sponsoredUntil: null,
          sponsoredRequestedAt: null,
        }),
      });

      if (!res.ok) throw new Error("Failed to cancel VIP");

      await fetchJobs();
      onRefresh?.();
    } catch (err) {
      console.error("Error canceling VIP:", err);
      alert("Gabim! VIP nuk u anulua.");
    } finally {
      setActionLoading(null);
    }
  };

  // Export CSV
  const exportToCSV = () => {
    const headers = [
      "ID",
      "Titulli",
      "Kompania",
      "Lokacioni",
      "Tipi",
      "Statusi",
      "Data",
      "VIP",
      "VIP Paguar",
      "Paketa VIP",
    ];
    const csv = [
      headers.join(","),
      ...jobs.map((job) =>
        [
          job.id,
          `"${(job.title || "").replace(/"/g, '""')}"`,
          `"${(job.company || "").replace(/"/g, '""')}"`,
          job.location || "",
          job.type || "",
          job.status || "",
          job.postedDate || "",
          job.isSponsored ? "PO" : "JO",
          job.sponsoredPaid ? "PO" : "JO",
          job.vipPackage
            ? vipPackages[job.vipPackage]?.name || job.vipPackage
            : "",
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `ofertat_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  // Statistikat
  const pendingCount = jobs.filter((j) => j.status === "pending").length;
  const activeVipCount = jobs.filter(
    (j) => j.sponsoredPaid && j.status === "approved"
  ).length;
  const pendingVipPayments = jobs.filter(
    (j) => j.isSponsored && !j.sponsoredPaid && j.status !== "rejected"
  ).length;

  if (loading || loadingPackages) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-cyan-400" />
        <p className="text-xl text-gray-400">
          Duke ngarkuar ofertat dhe paketat VIP...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-2xl shadow-2xl text-white">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <h3 className="text-2xl font-bold">Menaxhimi i Ofertave të Punës</h3>
          <div className="flex flex-wrap gap-4">
            {pendingCount > 0 && (
              <div className="bg-yellow-500/20 backdrop-blur px-6 py-3 rounded-xl border border-yellow-400/50 flex items-center gap-3 animate-pulse">
                <AlertCircle className="w-6 h-6" />
                <span className="font-bold text-lg">
                  {pendingCount} në pritje
                </span>
              </div>
            )}
            {pendingVipPayments > 0 && (
              <div className="bg-amber-500/20 backdrop-blur px-6 py-3 rounded-xl border border-amber-400/50 flex items-center gap-3 animate-pulse">
                <Crown className="w-6 h-6" />
                <span className="font-bold text-lg">
                  {pendingVipPayments} VIP pagesa
                </span>
              </div>
            )}
            <div className="bg-emerald-500/20 backdrop-blur px-6 py-3 rounded-xl border border-emerald-400/50 flex items-center gap-3">
              <Crown className="w-6 h-6" />
              <span className="font-bold text-lg">
                {activeVipCount}/{MAX_VIP_SLOTS} VIP aktive
              </span>
            </div>
            <button
              onClick={exportToCSV}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl flex items-center gap-3 transition backdrop-blur"
            >
              <Download className="w-5 h-5" />
              <span className="font-bold">Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Alert kur VIP slots janë të mbushura */}
      {activeVipCount >= MAX_VIP_SLOTS && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-red-400 font-semibold">VIP Slots të plota!</p>
            <p className="text-gray-300 text-sm mt-1">
              Nuk mund të konfirmosh pagesa të reja VIP derisa të lirohet një
              vend.
            </p>
          </div>
        </div>
      )}

      {/* Tabela */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <tr>
                <th className="px-6 py-4 text-left font-bold">Titulli</th>
                <th className="px-6 py-4 text-left font-bold">Kompania</th>
                <th className="px-6 py-4 text-left font-bold">Lokacioni</th>
                <th className="px-6 py-4 text-left font-bold">Statusi</th>
                <th className="px-6 py-4 text-left font-bold">Data</th>
                <th className="px-6 py-4 text-center font-bold">Veprime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {jobs.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-20 text-gray-400 text-xl"
                  >
                    Nuk ka oferta pune ende
                  </td>
                </tr>
              ) : (
                jobs.map((job) => {
                  const packageInfo = job.vipPackage
                    ? vipPackages[job.vipPackage]
                    : null;
                  const isLoading = actionLoading === String(job.id);

                  return (
                    <tr key={job.id} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4">
                        <div className="font-bold text-purple-300">
                          {job.title}
                        </div>
                        <div className="text-sm text-gray-400">{job.type}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-300">{job.company}</td>
                      <td className="px-6 py-4 text-gray-300">
                        {job.location}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3 flex-wrap">
                          <StatusBadge status={job.status} />
                          {job.isSponsored && (
                            <span
                              className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg ${
                                job.sponsoredPaid
                                  ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black"
                                  : "bg-gray-600 text-gray-300"
                              }`}
                            >
                              <Crown className="w-4 h-4" />
                              {job.sponsoredPaid
                                ? "VIP AKTIVE"
                                : "VIP (në pritje)"}
                              {packageInfo && !job.sponsoredPaid && (
                                <span className="ml-1">
                                  ({packageInfo.price}€)
                                </span>
                              )}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-400">
                        {job.postedDate
                          ? new Date(job.postedDate).toLocaleDateString("sq-AL")
                          : "N/A"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-3 flex-wrap">
                          {/* Aprovo / Refuzo (vetëm për pending) */}
                          {job.status === "pending" && (
                            <>
                              <button
                                onClick={() =>
                                  onModalOpen("approve", String(job.id))
                                }
                                className="text-green-400 hover:text-green-300 transform hover:scale-125 transition"
                                title="Aprovo ofertën"
                              >
                                <CheckCircle className="w-6 h-6" />
                              </button>
                              <button
                                onClick={() =>
                                  onModalOpen("reject", String(job.id))
                                }
                                className="text-red-400 hover:text-red-300 transform hover:scale-125 transition"
                                title="Refuzo ofertën"
                              >
                                <XCircle className="w-6 h-6" />
                              </button>
                            </>
                          )}

                          {/* Konfirmo pagesën VIP */}
                          {job.isSponsored && !job.sponsoredPaid && (
                            <button
                              onClick={() => confirmVipPayment(String(job.id))}
                              disabled={
                                activeVipCount >= MAX_VIP_SLOTS || isLoading
                              }
                              className="text-green-400 hover:text-green-300 transform hover:scale-125 transition disabled:opacity-50 disabled:cursor-not-allowed"
                              title={`Konfirmo pagesën ${
                                packageInfo?.price || "?"
                              }€`}
                            >
                              {isLoading ? (
                                <Loader2 className="w-6 h-6 animate-spin" />
                              ) : (
                                <Euro className="w-6 h-6" />
                              )}
                            </button>
                          )}

                          {/* Anulo VIP */}
                          {job.isSponsored && job.sponsoredPaid && (
                            <button
                              onClick={() => cancelVip(String(job.id))}
                              disabled={isLoading}
                              className="text-amber-400 hover:text-amber-300 transform hover:scale-125 transition"
                              title="Anulo VIP"
                            >
                              {isLoading ? (
                                <Loader2 className="w-6 h-6 animate-spin" />
                              ) : (
                                <Ban className="w-6 h-6" />
                              )}
                            </button>
                          )}

                          {/* Edito dhe Fshi */}
                          <button
                            onClick={() => onModalOpen("edit", String(job.id))}
                            className="text-blue-400 hover:text-blue-300 transform hover:scale-125 transition"
                            title="Edito"
                          >
                            <Edit2 className="w-6 h-6" />
                          </button>
                          <button
                            onClick={() =>
                              onModalOpen("delete", String(job.id))
                            }
                            className="text-red-400 hover:text-red-300 transform hover:scale-125 transition"
                            title="Fshi"
                          >
                            <Trash2 className="w-6 h-6" />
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
      </div>
    </div>
  );
};

export default JobsTab;
