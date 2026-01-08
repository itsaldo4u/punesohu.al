// src/components/cv/steps/TemplateStep.tsx
import React from "react";
import type { CVTemplate } from "../../../types";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface TemplateStepProps {
  selected: CVTemplate;
  cvName: string;
  onTemplateChange: (template: CVTemplate) => void;
  onNameChange: (name: string) => void;
}

const templates: Array<{
  id: CVTemplate;
  name: string;
  description: string;
  preview: string;
}> = [
  {
    id: "modern",
    name: "Modern",
    description:
      "Dizajn i freskët me elemente vizuale moderne dhe ngjyra të gjalla",
    preview: "bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Dizajn klasik dhe elegant për pozicione korporative",
    preview: "bg-gradient-to-br from-slate-700 via-slate-600 to-slate-500",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Dizajn krijues me tipografi dhe layout të veçantë",
    preview: "bg-gradient-to-br from-orange-500 via-red-500 to-rose-500",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Dizajn i thjeshtë dhe i pastër që fokusohet në përmbajtje",
    preview: "bg-gradient-to-br from-gray-800 via-gray-700 to-gray-600",
  },
];

const TemplateStep: React.FC<TemplateStepProps> = ({
  selected,
  cvName,
  onTemplateChange,
  onNameChange,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-1">
          Zgjidh Template & Emrin
        </h3>
        <p className="text-sm text-gray-400">
          Përzgjidh stilin e CV-së tënde dhe jepi një emër për ta gjetur lehtë
        </p>
      </div>

      {/* CV Name */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Emri i CV-së
        </label>
        <input
          type="text"
          value={cvName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="p.sh., CV për Senior Developer, CV Marketing..."
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
        />
        <p className="text-xs text-gray-500 mt-1">
          Ky emër do të shfaqet vetëm te ti dhe të ndihmon të organizosh CV-të
        </p>
      </div>

      {/* Template Selection */}
      <div>
        <h4 className="text-sm font-medium text-gray-300 mb-3">
          Zgjidh stilin e CV-së
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((template) => (
            <motion.button
              key={template.id}
              onClick={() => onTemplateChange(template.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                selected === template.id
                  ? "border-cyan-500 bg-cyan-500/10 shadow-lg shadow-cyan-500/20"
                  : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            >
              {/* Preview Box */}
              <div
                className={`h-32 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden ${template.preview}`}
              >
                {selected === template.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-lg"
                  >
                    <Check className="w-4 h-4 text-cyan-600" />
                  </motion.div>
                )}
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-16 h-16 mx-auto mb-2 border-4 border-white/50 rounded-full" />
                    <div className="space-y-1">
                      <div className="h-2 w-24 bg-white/60 rounded mx-auto" />
                      <div className="h-2 w-32 bg-white/40 rounded mx-auto" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Template Info */}
              <div>
                <h5 className="font-semibold text-white mb-1">
                  {template.name}
                </h5>
                <p className="text-xs text-gray-400">{template.description}</p>
              </div>

              {/* Selected Badge */}
              {selected === template.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg"
                >
                  Zgjedhur
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Preview Note */}
      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
        <p className="text-sm text-cyan-300">
          💡 <strong>Tip:</strong> Mund ta ndryshosh template-in edhe më vonë
          nga opsioni "Ndrysho CV". Çdo template është optimizuar për printim
          dhe eksport në PDF.
        </p>
      </div>
    </div>
  );
};

export default TemplateStep;
