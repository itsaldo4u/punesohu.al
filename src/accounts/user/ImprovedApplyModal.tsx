// src/components/ImprovedApplyModal.tsx (ose ku e ke)
import React, { useState, useEffect } from "react";
import {
  X,
  FileText,
  Send,
  CheckCircle,
  AlertCircle,
  Star,
  Eye,
  Plus,
} from "lucide-react";
import type { JobOffer, CV } from "../../types"; // ← OSE "../types" nëse nuk ke alias – vetëm këto dy!

interface ImprovedApplyModalProps {
  job: JobOffer;
  onClose: () => void;
  userId: string;
  userEmail: string;
  onSuccess?: () => void;
}

const ImprovedApplyModal: React.FC<ImprovedApplyModalProps> = ({
  job,
  onClose,
  userId,
  userEmail,
  onSuccess,
}) => {
  const [cvs, setCvs] = useState<CV[]>([]);
  const [selectedCVId, setSelectedCVId] = useState<string>("");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingCVs, setLoadingCVs] = useState(true);
  const [step, setStep] = useState<"select" | "preview" | "success">("select");
  const [previewCV, setPreviewCV] = useState<CV | null>(null);

  const API_URL = "http://localhost:5000";

  useEffect(() => {
    const loadCVs = async () => {
      try {
        const res = await fetch(`${API_URL}/cvs?userId=${userId}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        setCvs(data);

        const defaultCV = data.find((cv: CV) => cv.isDefault);
        if (defaultCV) setSelectedCVId(defaultCV.id);
      } catch {
        setCvs([]);
      } finally {
        setLoadingCVs(false);
      }
    };

    loadCVs();
  }, [userId]);

  const selectedCV = cvs.find((cv) => cv.id === selectedCVId);

  const handlePreview = () => {
    if (!selectedCV) return;
    setPreviewCV(selectedCV);
    setStep("preview");
  };

  const handleSubmit = async () => {
    if (!selectedCVId) {
      alert("Zgjidh një CV!");
      return;
    }

    setLoading(true);
    try {
      const application = {
        jobId: String(job.id),
        jobTitle: job.title,
        userId,
        candidate: selectedCV?.personalInfo.fullName || "Kandidat",
        candidateEmail: userEmail,
        coverLetter: coverLetter.trim() || "Aplikim pa letër motivimi",
        cvId: selectedCVId,
        cvName: selectedCV?.name || "CV",
        status: "pending",
        appliedDate: new Date().toISOString(),
      };

      const res = await fetch(`${API_URL}/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(application),
      });

      if (!res.ok) throw new Error();

      setStep("success");

      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 2500);
    } catch {
      alert("Gabim gjatë dërgimit të aplikimit.");
    } finally {
      setLoading(false);
    }
  };

  if (loadingCVs) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3">
        <div className="bg-slate-900 border border-white/10 rounded-xl p-4 flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
          <p className="text-sm text-gray-300">Duke ngarkuar CV-të...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3">
      <div className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 border border-white/10 rounded-2xl max-w-lg w-full max-h-[600px] flex flex-col">
        {step === "select" && (
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="p-3 border-b border-white/10 flex-shrink-0">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-0.5">
                    Apliko për Punë
                  </h3>
                  <p className="text-sm text-cyan-300">{job.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {job.company} • {job.location}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0">
              {/* CV Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Zgjidh CV-në që dëshiron të dërgosh
                </label>

                {cvs.length === 0 ? (
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-center">
                    <AlertCircle className="w-9 h-9 text-amber-400 mx-auto mb-2" />
                    <p className="text-sm text-amber-200 font-medium mb-1">
                      Nuk ke asnjë CV
                    </p>
                    <p className="text-xs text-amber-300/80 mb-3">
                      Krijo një CV përpara se të aplikosh
                    </p>
                    <button
                      onClick={() => {
                        onClose();
                        window.location.hash = "#cv-builder";
                      }}
                      className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-sm text-white rounded-lg inline-flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Krijo CV
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                    {cvs.map((cv) => (
                      <div
                        key={cv.id}
                        onClick={() => setSelectedCVId(cv.id)}
                        className={`relative p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedCVId === cv.id
                            ? "border-cyan-400 bg-cyan-500/10"
                            : "border-white/10 bg-white/5 hover:border-white/20"
                        }`}
                      >
                        {cv.isDefault && (
                          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            Default
                          </div>
                        )}

                        <div className="flex items-start gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              selectedCVId === cv.id
                                ? "bg-cyan-500/20"
                                : "bg-white/5"
                            }`}
                          >
                            <FileText
                              className={`w-4 h-4 ${
                                selectedCVId === cv.id
                                  ? "text-cyan-400"
                                  : "text-gray-400"
                              }`}
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm text-white truncate">
                              {cv.name}
                            </h4>
                            <p className="text-xs text-gray-400 mt-0.5 truncate">
                              {cv.personalInfo.title || "Pa titull"}
                            </p>
                          </div>

                          {selectedCVId === cv.id && (
                            <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {selectedCV && (
                  <button
                    onClick={handlePreview}
                    className="mt-2 w-full px-3 py-1.5 bg-white/5 border border-white/10 text-xs text-gray-300 rounded-lg hover:bg-white/10 transition flex items-center justify-center gap-2"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Shiko CV-në
                  </button>
                )}
              </div>

              {/* Cover Letter */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">
                  Letër Motivimi (Opsionale)
                </label>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={3}
                  placeholder="Përshëndetje, jam i interesuar..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {coverLetter.length} karaktere
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-white/10 flex gap-2 flex-shrink-0">
              <button
                onClick={onClose}
                className="flex-1 px-3 py-2 bg-white/5 text-sm text-gray-300 rounded-xl hover:bg-white/10 transition"
              >
                Anulo
              </button>
              <button
                onClick={handleSubmit}
                disabled={!selectedCVId || loading || cvs.length === 0}
                className="flex-1 px-3 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-sm text-white rounded-xl font-medium hover:opacity-90 disabled:opacity-50 transition flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Duke dërguar...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Dërgo
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              Aplikimi u Dërgua!
            </h3>
            <p className="text-sm text-gray-300">
              Aplikimi për "{job.title}" u dërgua me sukses.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImprovedApplyModal;
