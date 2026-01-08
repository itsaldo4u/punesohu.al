// src/components/cv/steps/ExperienceStep.tsx
import React, { useState } from "react";
import type { CVExperience } from "../../../types";
import { Plus, Trash2, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

interface ExperienceStepProps {
  data: CVExperience[];
  onChange: (data: CVExperience[]) => void;
}

const ExperienceStep: React.FC<ExperienceStepProps> = ({ data, onChange }) => {
  const [, setEditingId] = useState<string | null>(null);

  const addExperience = () => {
    const newExp: CVExperience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    onChange([...data, newExp]);
    setEditingId(newExp.id);
  };

  const updateExperience = (
    id: string,
    field: keyof CVExperience,
    value: any
  ) => {
    onChange(
      data.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const deleteExperience = (id: string) => {
    onChange(data.filter((exp) => exp.id !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">
            Eksperienca e Punës
          </h3>
          <p className="text-sm text-gray-400">
            Shto eksperiencat e tua profesionale (filloje nga më e fundit)
          </p>
        </div>
        <button
          onClick={addExperience}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Shto Eksperiencë
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-xl border border-dashed border-white/20">
          <Briefcase className="w-12 h-12 mx-auto text-gray-600 mb-3" />
          <p className="text-gray-400 mb-4">Nuk ke shtuar eksperienca ende</p>
          <button
            onClick={addExperience}
            className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/30 transition"
          >
            Shto eksperiencën e parë
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {data.map((exp, idx) => (
            <motion.div
              key={exp.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-4">
                <h4 className="font-medium text-cyan-400">
                  Eksperienca #{idx + 1}
                </h4>
                <button
                  onClick={() => deleteExperience(exp.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Pozicioni *
                  </label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) =>
                      updateExperience(exp.id, "position", e.target.value)
                    }
                    placeholder="Senior Developer"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Kompania *
                  </label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) =>
                      updateExperience(exp.id, "company", e.target.value)
                    }
                    placeholder="Tech Corp"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Vendndodhja
                  </label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) =>
                      updateExperience(exp.id, "location", e.target.value)
                    }
                    placeholder="Tiranë, Shqipëri"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Data Fillimit *
                  </label>
                  <input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) =>
                      updateExperience(exp.id, "startDate", e.target.value)
                    }
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-cyan-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">
                    Data Mbarimit
                  </label>
                  <input
                    type="month"
                    value={exp.endDate}
                    onChange={(e) =>
                      updateExperience(exp.id, "endDate", e.target.value)
                    }
                    disabled={exp.current}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-cyan-500 outline-none transition disabled:opacity-50"
                  />
                </div>

                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) => {
                        updateExperience(exp.id, "current", e.target.checked);
                        if (e.target.checked) {
                          updateExperience(exp.id, "endDate", "");
                        }
                      }}
                      className="w-4 h-4 rounded bg-white/5 border-white/10 text-cyan-500 focus:ring-cyan-500"
                    />
                    <span className="text-sm text-gray-300">
                      Aktualisht punoj këtu
                    </span>
                  </label>
                </div>
              </div>

              <div className="mt-3">
                <label className="block text-xs font-medium text-gray-400 mb-1.5">
                  Përshkrimi i Punës
                </label>
                <textarea
                  value={exp.description}
                  onChange={(e) =>
                    updateExperience(exp.id, "description", e.target.value)
                  }
                  rows={3}
                  placeholder="Përshkruaj përgjegjësitë dhe arritjet kryesore..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition resize-none"
                />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExperienceStep;
