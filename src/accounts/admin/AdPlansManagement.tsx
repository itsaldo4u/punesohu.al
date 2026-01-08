import React, { useEffect, useState } from "react";
import { Edit2, Save, X, TrendingUp, Loader2 } from "lucide-react";
import type { AdPlan } from "../../types";

interface Props {
  onRefresh?: () => void;
}

const AdPlansManagement: React.FC<Props> = ({ onRefresh }) => {
  const [plans, setPlans] = useState<AdPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false); // ← SHTUAR: për loading në save
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<AdPlan | null>(null);

  /* ================= FETCH ================= */
  const fetchPlans = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/adPlans");
      if (!res.ok) throw new Error("Failed to fetch");
      const data: AdPlan[] = await res.json();
      setPlans(data);
    } catch (error) {
      console.error(error);
      alert("Gabim gjatë ngarkimit të planeve të reklamave");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  /* ================= SORTIM ================= */
  const sortedPlans = [...plans].sort((a, b) => {
    if (a.order !== undefined && b.order !== undefined) {
      return a.order - b.order;
    }
    if (a.order !== undefined) return -1;
    if (b.order !== undefined) return 1;
    return a.price - b.price; // fallback: më i lirë së pari
  });

  /* ================= EDIT ================= */
  const startEdit = (plan: AdPlan) => {
    setEditingId(plan.id);
    setEditForm({ ...plan });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const saveEdit = async () => {
    if (!editingId || !editForm) return;

    try {
      setSaving(true);
      const res = await fetch(`http://localhost:5000/adPlans/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });

      if (!res.ok) throw new Error("Failed to save");

      await fetchPlans();
      onRefresh?.();
      cancelEdit();
    } catch (error) {
      console.error(error);
      alert("Gabim gjatë ruajtjes së ndryshimeve!");
    } finally {
      setSaving(false);
    }
  };

  /* ================= HANDLE FEATURES ================= */
  const handleFeaturesChange = (value: string) => {
    if (!editForm) return;
    const features = value
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);
    setEditForm({ ...editForm, features });
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-400">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
        <p>Duke ngarkuar planet e reklamave...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 mt-16">
      <div>
        <h2 className="text-3xl font-bold flex items-center gap-4 text-white mb-3">
          <TrendingUp className="w-10 h-10 text-pink-400" />
          Menaxhimi i Planeve të Reklamave Sponsored
        </h2>
        <p className="text-gray-400 max-w-3xl">
          Këtu mund të ndryshosh çmimet, veçoritë, ngjyrat, renditjen dhe
          badge-in "Më e Zgjedhur" për planet që shfaqen në faqen publike.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {sortedPlans.map((plan) => {
          const isEditing = editingId === plan.id;

          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 border-2 transition-all bg-white/5 backdrop-blur-sm ${
                plan.popular
                  ? "border-purple-500/60 shadow-2xl shadow-purple-500/30"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {/* Badge "Më e Zgjedhur" */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
                  MË E ZGJEDHUR
                </div>
              )}

              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-pink-400" />
                </div>

                {!isEditing && (
                  <button
                    onClick={() => startEdit(plan)}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition group"
                  >
                    <Edit2 className="w-5 h-5 text-gray-300 group-hover:text-white" />
                  </button>
                )}
              </div>

              {/* =============== EDIT MODE =============== */}
              {isEditing && editForm ? (
                <div className="space-y-5">
                  {/* Emri */}
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/10 rounded-xl text-white text-2xl font-bold border border-white/20 focus:border-purple-400 outline-none"
                    placeholder="Emri i planit"
                  />

                  {/* Çmimi + Periodi */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 block mb-1">
                        Çmimi (vetëm numri)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={editForm.price}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value === "" || /^\d+$/.test(value)) {
                            setEditForm({
                              ...editForm,
                              price: value === "" ? 0 : Number(value),
                            });
                          }
                        }}
                        className="w-full px-4 py-3 bg-white/10 rounded-xl text-white text-xl font-bold"
                        placeholder="99"
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-400 block mb-1">
                        Periodi
                      </label>
                      <input
                        type="text"
                        value={editForm.period}
                        onChange={(e) =>
                          setEditForm({ ...editForm, period: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white/10 rounded-xl text-white text-xl font-bold"
                        placeholder="/muaj"
                      />
                    </div>
                  </div>

                  {/* Gradient */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 block mb-1">
                        Gradient From
                      </label>
                      <input
                        type="text"
                        value={editForm.gradientFrom}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            gradientFrom: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-white/10 rounded-xl text-white"
                        placeholder="from-purple-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 block mb-1">
                        Gradient To
                      </label>
                      <input
                        type="text"
                        value={editForm.gradientTo}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            gradientTo: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-white/10 rounded-xl text-white"
                        placeholder="to-pink-500"
                      />
                    </div>
                  </div>

                  {/* Veçoritë */}
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">
                      Veçoritë (një në çdo rresht)
                    </label>
                    <textarea
                      value={editForm.features.join("\n")}
                      onChange={(e) => handleFeaturesChange(e.target.value)}
                      rows={6}
                      className="w-full px-4 py-3 bg-white/10 rounded-xl text-white text-sm border border-white/20 focus:border-purple-400 outline-none resize-none"
                      placeholder="3 reklama aktive\nPozicion i lartë\nSuport prioritar\n..."
                    />
                  </div>

                  {/* Renditja */}
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">
                      Renditja në faqe (numër më i vogël = më lart)
                    </label>
                    <input
                      type="number"
                      value={editForm.order ?? ""}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          order: e.target.value
                            ? Number(e.target.value)
                            : undefined,
                        })
                      }
                      className="w-full px-4 py-3 bg-white/10 rounded-xl text-white"
                      placeholder="p.sh. 1, 2, 3..."
                    />
                  </div>

                  {/* Popular */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={editForm.popular || false}
                      onChange={(e) =>
                        setEditForm({ ...editForm, popular: e.target.checked })
                      }
                      className="w-5 h-5 rounded accent-purple-500"
                    />
                    <span className="text-white font-medium">
                      Shëno si "Më e Zgjedhur"
                    </span>
                  </div>

                  {/* Butonat */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={saveEdit}
                      disabled={saving}
                      className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 disabled:cursor-not-allowed rounded-xl text-white font-bold flex items-center justify-center gap-2 transition"
                    >
                      {saving ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Save className="w-5 h-5" />
                      )}
                      {saving ? "Duke ruajtur..." : "Ruaj"}
                    </button>
                    <button
                      onClick={cancelEdit}
                      disabled={saving}
                      className="flex-1 py-3 bg-white/10 hover:bg-white/20 disabled:opacity-70 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition"
                    >
                      <X className="w-5 h-5" />
                      Anulo
                    </button>
                  </div>
                </div>
              ) : (
                /* =============== VIEW MODE =============== */
                <>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {plan.name}
                  </h3>

                  <div className="text-5xl font-bold text-white mb-2">
                    {plan.price}€
                  </div>
                  <p className="text-gray-300 text-lg mb-6">{plan.period}</p>

                  <ul className="space-y-3 text-sm text-gray-300 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${plan.gradientFrom} ${plan.gradientTo}`}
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

export default AdPlansManagement;
