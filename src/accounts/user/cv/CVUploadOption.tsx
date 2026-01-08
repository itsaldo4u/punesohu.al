// src/components/cv/CVUploadOption.tsx
import React from "react";
import { Upload, Wand2 } from "lucide-react";
import { motion } from "framer-motion";

interface CVUploadOptionProps {
  onChooseBuilder: () => void;
  onChooseUpload: () => void;
}

const CVUploadOption: React.FC<CVUploadOptionProps> = ({
  onChooseBuilder,
  onChooseUpload,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-3">
          Si dëshiron të krijosh CV-në?
        </h2>
        <p className="text-gray-400">Zgjidh një nga opsionet për të filluar</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Build from Scratch */}
        <motion.button
          onClick={onChooseBuilder}
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-2 border-cyan-500/30 rounded-2xl p-8 text-left hover:border-cyan-400 transition-all"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Wand2 className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              Krijo nga Fillimi
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Përdor wizard-in tonë të lehtë për të krijuar një CV profesionale
              hap pas hapi. Plotëso informacionin, zgjidh template dhe je gati!
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                Wizard i thjeshtë me 6 hapa
              </div>
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />4
                template profesionale
              </div>
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                Live preview ndërsa shkruan
              </div>
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                Ruaj dhe ndrysho kur të duash
              </div>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-cyan-400 font-medium group-hover:gap-3 transition-all">
              Fillo tani
              <span className="text-xl">→</span>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-2xl" />
        </motion.button>

        {/* Upload Existing */}
        <motion.button
          onClick={onChooseUpload}
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-2 border-purple-500/30 rounded-2xl p-8 text-left hover:border-purple-400 transition-all"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              Ngarko CV Ekzistuese
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Ke një CV gati? Ngarkoje këtu dhe ne do ta ruajmë për ty. Mund ta
              modifikosh më vonë ose ta përdorësh drejtpërdrejt.
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-purple-400">
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                Mbështet PDF, DOC, DOCX
              </div>
              <div className="flex items-center gap-2 text-purple-400">
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                Ruhet automatikisht
              </div>
              <div className="flex items-center gap-2 text-purple-400">
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                Menaxho disa CV njëkohësisht
              </div>
              <div className="flex items-center gap-2 text-purple-400">
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />I
                gatshëm për aplikim të shpejtë
              </div>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-purple-400 font-medium group-hover:gap-3 transition-all">
              Ngarko tani
              <span className="text-xl">→</span>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl" />
        </motion.button>
      </div>

      {/* Helper text */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          💡 Tip: Mund të krijosh disa CV dhe të zgjedhësh cilën të përdorësh
          për çdo aplikim
        </p>
      </div>
    </motion.div>
  );
};

export default CVUploadOption;
