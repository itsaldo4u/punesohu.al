// src/components/TermsModal.tsx
import React from "react";
import { X, FileText, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "terms" | "privacy";
}

const TermsModal: React.FC<TermsModalProps> = ({
  isOpen,
  onClose,
  initialTab = "terms",
}) => {
  const [activeTab, setActiveTab] = React.useState<"terms" | "privacy">(
    initialTab
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl h-[90vh] bg-gradient-to-br from-slate-900/95 to-indigo-950/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg">
                  {activeTab === "terms" ? (
                    <FileText className="w-6 h-6 text-white" />
                  ) : (
                    <Shield className="w-6 h-6 text-white" />
                  )}
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {activeTab === "terms"
                    ? "Termat dhe Kushtet"
                    : "Politika e Privatësisë"}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/10">
              <button
                onClick={() => setActiveTab("terms")}
                className={`flex-1 py-4 text-sm font-medium transition-all ${
                  activeTab === "terms"
                    ? "text-cyan-400 border-b-2 border-cyan-400 bg-cyan-500/10"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Termat dhe Kushtet
              </button>
              <button
                onClick={() => setActiveTab("privacy")}
                className={`flex-1 py-4 text-sm font-medium transition-all ${
                  activeTab === "privacy"
                    ? "text-purple-400 border-b-2 border-purple-400 bg-purple-500/10"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Politika e Privatësisë
              </button>
            </div>

            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 text-gray-300 text-sm leading-relaxed space-y-5">
              {activeTab === "terms" ? (
                <>
                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      1. Pranimi i Termave
                    </h3>
                    <p>
                      Duke përdorur platformën Punësohu.al, ju pranoni të
                      respektosh këto Terma dhe Kushte. Nëse nuk pajtoheni, ju
                      lutemi mos e përdorni shërbimin.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      2. Përdorimi i Platformës
                    </h3>
                    <p>
                      Ju mund të krijoni llogari si Kërkues Pune, Punëdhënës ose
                      Reklamues. Çdo llogari duhet të ketë informacione të sakta
                      dhe të vërteta.
                    </p>
                    <p className="mt-2">
                      Ndalohet postimi i përmbajtjeve të paligjshme,
                      diskriminuese, mashtruese ose që shkel të drejtat e të
                      tjerëve.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      3. Përgjegjësia
                    </h3>
                    <p>
                      Punësohu.al vepron si ndërmjetës dhe nuk mban përgjegjësi
                      për marrëveshjet mes punëkërkuesve dhe punëdhënësve.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      4. Reklamat
                    </h3>
                    <p>
                      Reklamuesit paguajnë për shërbimet sipas planeve të
                      zgjedhura. Pagesat janë të pakthyeshme, përveç rasteve të
                      parashikuara.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      5. Ndryshimet
                    </h3>
                    <p>
                      Ne rezervojmë të drejtën të ndryshojmë këto terma në çdo
                      kohë. Përdorimi i vazhdueshëm nënkupton pranimin e
                      ndryshimeve.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      1. Të Dhënat që Mbledhim
                    </h3>
                    <p>
                      Mbledhim informacione që ju jepni vullnetarisht: emër,
                      email, CV, oferta pune, etj. Gjithashtu mbledhim të dhëna
                      përdorimi (IP, browser, koha e qëndrimit).
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      2. Si i Përdorim të Dhënat
                    </h3>
                    <p>
                      Për të ofruar shërbimin, për të përmirësuar platformën,
                      për komunikim me ju dhe për qëllime marketingu (vetëm me
                      pëlqimin tuaj).
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      3. Ndaja me Palë të Treta
                    </h3>
                    <p>
                      Nuk i shesim të dhënat tuaja. Ndajmë vetëm me ofrues
                      shërbimesh (p.sh. hosting, analytics) që respektojnë GDPR.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      4. Të Drejtat Tuaja
                    </h3>
                    <p>
                      Keni të drejtë të kërkoni qasje, korrigjim, fshirje ose
                      kufizim të të dhënave tuaja personale sipas GDPR.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      5. Cookies
                    </h3>
                    <p>
                      Përdorim cookies për funksionalitet dhe analizë. Mund t’i
                      çaktivizoni nga shfletuesi juaj.
                    </p>
                  </section>
                </>
              )}

              <div className="pt-6 text-center text-gray-500 text-xs">
                Përditësuar më 24 Dhjetor 2025
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TermsModal;
