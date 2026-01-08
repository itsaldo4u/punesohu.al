// src/accounts/user/tabs/CVBuilderTab.tsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Plus, Edit2, Trash2, Eye, Upload, Star } from "lucide-react";
import type { CV } from "../../../types";
import CVWizard from "./CvWizard";
import CVPreview from "./CVPreview";
import CVUploadOption from "./CVUploadOption";

const CVBuilderTab: React.FC = () => {
  const { user } = useAuth();
  const [cvList, setCvList] = useState<CV[]>([]);
  const [selectedCV, setSelectedCV] = useState<CV | null>(null);
  const [mode, setMode] = useState<
    "list" | "choose" | "wizard" | "upload" | "preview"
  >("list");
  const [loading, setLoading] = useState(true);

  const API_URL = "http://localhost:5000/cvs";

  // Load CVs
  useEffect(() => {
    if (!user?.id) return;
    loadCVs();
  }, [user?.id]);

  const loadCVs = async () => {
    try {
      const res = await fetch(`${API_URL}?userId=${user?.id}`);
      const data = await res.json();
      setCvList(data);
    } catch (err) {
      console.error("Failed to load CVs:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("A je i sigurt që dëshiron ta fshish këtë CV?")) return;

    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setCvList((prev) => prev.filter((cv) => cv.id !== id));
    } catch (err) {
      console.error("Failed to delete CV:", err);
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      // Remove default from all others
      await Promise.all(
        cvList
          .filter((cv) => cv.isDefault)
          .map((cv) =>
            fetch(`${API_URL}/${cv.id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ isDefault: false }),
            })
          )
      );

      // Set new default
      await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isDefault: true }),
      });

      await loadCVs();
    } catch (err) {
      console.error("Failed to set default:", err);
    }
  };

  const handleSaveCV = async (cvData: CV) => {
    try {
      if (selectedCV) {
        // Update existing
        await fetch(`${API_URL}/${selectedCV.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...cvData,
            updatedAt: new Date().toISOString(),
          }),
        });
      } else {
        // Create new
        const newCV = {
          ...cvData,
          id: Date.now().toString(),
          userId: user?.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newCV),
        });
      }

      await loadCVs();
      setMode("list");
      setSelectedCV(null);
    } catch (err) {
      console.error("Failed to save CV:", err);
    }
  };

  const handleStartWizard = () => {
    setSelectedCV(null);
    setMode("choose");
  };

  const handleUploadCV = async (file: File) => {
    // For now, just create a document entry
    // Future: Parse PDF/DOC and extract data
    const newDoc: CV = {
      id: Date.now().toString(),
      userId: user?.id || "",
      name: file.name,
      template: "modern",
      personalInfo: {
        fullName: "Plotëso më vonë",
        email: "",
        phone: "",
        location: "",
        title: "",
        summary: "",
      },
      experience: [],
      education: [],
      skills: [],
      certifications: [],
      projects: [],
      languages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDefault: false,
    };

    await handleSaveCV(newDoc);
    alert("CV u ngarkua! Mund ta modifikosh tani.");
    setMode("list");
  };

  const handleEditCV = (cv: CV) => {
    setSelectedCV(cv);
    setMode("wizard");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {mode === "list" && (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  CV Builder
                </h1>
                <p className="text-sm text-gray-400 mt-1">
                  Krijo dhe menaxho CV-të e tua profesionale
                </p>
              </div>
              <button
                onClick={handleStartWizard}
                className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-medium flex items-center gap-2 hover:opacity-90 transition"
              >
                <Plus className="w-4 h-4" />
                Krijo CV të ri
              </button>
            </div>

            {/* CV List */}
            {cvList.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <FileText className="w-16 h-16 mx-auto text-gray-600 mb-4" />
                <p className="text-lg text-gray-400 mb-6">
                  Nuk ke krijuar asnjë CV ende
                </p>
                <button
                  onClick={handleStartWizard}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-medium inline-flex items-center gap-2 hover:opacity-90 transition"
                >
                  <Plus className="w-5 h-5" />
                  Krijo CV-në e parë
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cvList.map((cv) => (
                  <motion.div
                    key={cv.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative group bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:bg-white/8 transition"
                  >
                    {/* Default Badge */}
                    {cv.isDefault && (
                      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <Star className="w-3 h-3 fill-current" />
                        Default
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-white truncate">
                            {cv.name}
                          </h3>
                          <p className="text-xs text-cyan-400 mt-1">
                            {cv.personalInfo.title || "Pozicioni"}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Template: {cv.template}
                          </p>
                        </div>
                      </div>

                      <div className="text-xs text-gray-500 space-y-1">
                        <div>✓ {cv.experience.length} eksperienca pune</div>
                        <div>✓ {cv.education.length} arsim</div>
                        <div>✓ {cv.skills.length} aftësi</div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                        <button
                          onClick={() => {
                            setSelectedCV(cv);
                            setMode("preview");
                          }}
                          className="flex-1 px-3 py-1.5 bg-cyan-500/10 text-cyan-400 rounded-lg text-xs font-medium hover:bg-cyan-500/20 transition flex items-center justify-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Shiko
                        </button>
                        <button
                          onClick={() => handleEditCV(cv)}
                          className="flex-1 px-3 py-1.5 bg-purple-500/10 text-purple-400 rounded-lg text-xs font-medium hover:bg-purple-500/20 transition flex items-center justify-center gap-1"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          Ndrysho
                        </button>
                        {!cv.isDefault && (
                          <button
                            onClick={() => handleSetDefault(cv.id)}
                            className="px-2 py-1.5 bg-yellow-500/10 text-yellow-400 rounded-lg hover:bg-yellow-500/20 transition"
                            title="Vendos si default"
                          >
                            <Star className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(cv.id)}
                          className="px-2 py-1.5 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {mode === "choose" && (
          <CVUploadOption
            onChooseBuilder={() => setMode("wizard")}
            onChooseUpload={() => setMode("upload")}
          />
        )}

        {mode === "upload" && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-4">
                Ngarko CV-në Tënde
              </h3>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-cyan-500/30 rounded-xl p-12 cursor-pointer hover:border-cyan-400 transition-all bg-white/5">
                <Upload className="w-16 h-16 text-cyan-400 mb-4" />
                <span className="text-lg text-gray-300 font-medium mb-2">
                  Kliko ose tërhiq CV-në këtu
                </span>
                <span className="text-sm text-gray-500">
                  PDF, DOC, DOCX - max 10MB
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUploadCV(file);
                  }}
                />
              </label>
              <button
                onClick={() => setMode("choose")}
                className="mt-4 w-full px-4 py-2 bg-white/5 text-gray-400 rounded-lg hover:bg-white/10 transition"
              >
                Kthehu mbrapa
              </button>
            </div>
          </motion.div>
        )}

        {mode === "wizard" && (
          <CVWizard
            existingCV={selectedCV}
            onSave={handleSaveCV}
            onCancel={() => {
              setMode("list");
              setSelectedCV(null);
            }}
          />
        )}

        {mode === "preview" && selectedCV && (
          <CVPreview
            cv={selectedCV}
            onBack={() => {
              setMode("list");
              setSelectedCV(null);
            }}
            onEdit={() => {
              setMode("wizard");
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default CVBuilderTab;
