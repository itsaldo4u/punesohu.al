// src/components/admin/ConfirmModal.tsx

import React from "react";
import { AlertCircle, Check, X, Edit } from "lucide-react";

interface ConfirmModalProps {
  type: "approve" | "reject" | "delete" | "edit";
  title?: string; 
  message?: string; 
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  type,
  title,
  message,
  onConfirm,
  onCancel,
}) => {
  const config = {
    approve: {
      icon: <Check className="w-6 h-6" />,
      color: "emerald" as const,
      defaultTitle: "Aprovo Veprimin",
      defaultMessage: "Je i sigurt që dëshiron të aprovosh këtë veprim?",
    },
    reject: {
      icon: <X className="w-6 h-6" />,
      color: "red" as const,
      defaultTitle: "Refuzo Veprimin",
      defaultMessage: "Je i sigurt që dëshiron të refuzosh këtë veprim?",
    },
    delete: {
      icon: <AlertCircle className="w-6 h-6" />,
      color: "red" as const,
      defaultTitle: "Fshi Elementin",
      defaultMessage:
        "Ky veprim është i pakthyeshëm. Je i sigurt që dëshiron të vazhdosh?",
    },
    edit: {
      icon: <Edit className="w-5 h-5" />,
      color: "blue" as const,
      defaultTitle: "Ruaj Ndryshimet",
      defaultMessage: "Je i sigurt që dëshiron të ruash ndryshimet?",
    },
  };

  const { icon, color, defaultTitle, defaultMessage } = config[type];

  const displayTitle = title || defaultTitle;
  const displayMessage = message || defaultMessage;

  // ZGJIDHJA KËTU – Record me literal types
  const colorClasses: Record<"emerald" | "red" | "blue", string> = {
    emerald: "bg-emerald-500 hover:bg-emerald-600 text-white",
    red: "bg-red-500 hover:bg-red-600 text-white",
    blue: "bg-blue-500 hover:bg-blue-600 text-white",
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl">
        <div className="flex items-start gap-4 mb-5">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-${color}-500/20 text-${color}-400`}
          >
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{displayTitle}</h3>
          </div>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-8">
          {displayMessage}
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium transition backdrop-blur-sm"
          >
            Anulo
          </button>

          <button
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-lg font-bold transition shadow-lg ${colorClasses[color]}`}
          >
            {type === "approve"
              ? "Aprovo"
              : type === "reject"
              ? "Refuzo"
              : type === "delete"
              ? "Fshi"
              : "Ruaj"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
