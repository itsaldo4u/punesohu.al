import React, { useEffect, useState } from "react";
import { Crown, Zap, Rocket, Edit2, Save, X } from "lucide-react";
import type { VipPackage } from "../../types";

interface Props {
  onRefresh?: () => void;
}

/* ================= ICON MAP ================= */

const iconMap: Record<VipPackage["icon"], React.ElementType> = {
  Zap,
  Crown,
  Rocket,
};

/* ================= COMPONENT ================= */

const SponsoredJobsPage: React.FC<Props> = ({ onRefresh }) => {
  const [packages, setPackages] = useState<VipPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<VipPackage | null>(null);

  /* ================= FETCH ================= */

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/vipPackages");
      const data: VipPackage[] = await res.json();
      setPackages(data);
    } catch (error) {
      console.error(error);
      alert("Gabim gjatë ngarkimit të pakove VIP");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  /* ================= EDIT ================= */

  const startEdit = (pkg: VipPackage) => {
    setEditingId(pkg.id);
    setEditForm({ ...pkg });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const saveEdit = async () => {
    if (!editingId || !editForm) return;

    try {
      await fetch(`http://localhost:5000/vipPackages/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });

      await fetchPackages();
      onRefresh?.();
      cancelEdit();
    } catch (error) {
      console.error(error);
      alert("Gabim gjatë ruajtjes së ndryshimeve!");
    }
  };

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-400">
        Duke ngarkuar paketat VIP...
      </div>
    );
  }

  /* ================= RENDER ================= */

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold flex items-center gap-4 text-white mb-3">
          <Crown className="w-10 h-10 text-yellow-400" />
          Menaxhimi i Pakove VIP për Ofertat e Punës
        </h2>
        <p className="text-gray-400 max-w-3xl">
          Këtu mund të ndryshosh çmimet, kohëzgjatjen, ngjyrat dhe badge-in
          "populare" për paketat VIP që shfaqen te punëdhënësit kur postojnë
          ofertë.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {packages.map((pkg) => {
          const Icon = iconMap[pkg.icon];
          const isEditing = editingId === pkg.id;

          return (
            <div
              key={pkg.id}
              className={`relative rounded-2xl p-8 border-2 transition-all ${
                pkg.popular
                  ? "border-purple-500/60 shadow-2xl shadow-purple-500/30"
                  : "border-white/10"
              } bg-white/5 backdrop-blur-sm`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
                  MË E ZGJEDHUR
                </div>
              )}

              <div className="flex justify-between items-start mb-6">
                <div
                  className={`w-16 h-16 rounded-2xl ${pkg.bgColor} flex items-center justify-center`}
                >
                  <Icon className={`w-8 h-8 ${pkg.textColor}`} />
                </div>

                {!isEditing && (
                  <button
                    onClick={() => startEdit(pkg)}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition"
                  >
                    <Edit2 className="w-5 h-5 text-gray-300" />
                  </button>
                )}
              </div>

              {isEditing && editForm ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/10 rounded-xl text-white text-2xl font-bold border border-white/20 focus:border-purple-400 outline-none"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 block mb-1">
                        Çmimi (€)
                      </label>
                      <input
                        type="number"
                        value={editForm.price}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            price: Number(e.target.value),
                          })
                        }
                        className="w-full px-4 py-3 bg-white/10 rounded-xl text-white text-xl font-bold"
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-400 block mb-1">
                        Ditë në krye
                      </label>
                      <input
                        type="number"
                        value={editForm.duration}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            duration: Number(e.target.value),
                          })
                        }
                        className="w-full px-4 py-3 bg-white/10 rounded-xl text-white text-xl font-bold"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={editForm.popular}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          popular: e.target.checked,
                        })
                      }
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-white font-medium">
                      Shëno si "Më e Zgjedhur"
                    </span>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={saveEdit}
                      className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition"
                    >
                      <Save className="w-5 h-5" />
                      Ruaj Ndryshimet
                    </button>

                    <button
                      onClick={cancelEdit}
                      className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition"
                    >
                      <X className="w-5 h-5" />
                      Anulo
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {pkg.name}
                  </h3>
                  <div className="text-5xl font-bold text-white mb-2">
                    €{pkg.price}
                  </div>
                  <p className="text-gray-300 text-lg mb-8">
                    {pkg.duration} ditë në krye të listës
                  </p>

                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${pkg.gradientFrom} ${pkg.gradientTo}`}
                  />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SponsoredJobsPage;
