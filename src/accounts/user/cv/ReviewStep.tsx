// src/components/cv/steps/ReviewStep.tsx
import React from "react";
import type { CV } from "../../../types";
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface ReviewStepProps {
  cv: Partial<CV>;
}

const ReviewStep: React.FC<ReviewStepProps> = ({ cv }) => {
  const checks = [
    {
      label: "Informacion Personal",
      icon: User,
      complete: !!(
        cv.personalInfo?.fullName &&
        cv.personalInfo?.email &&
        cv.personalInfo?.phone
      ),
    },
    {
      label: "Eksperienca",
      icon: Briefcase,
      complete: (cv.experience?.length || 0) > 0,
    },
    {
      label: "Arsimi",
      icon: GraduationCap,
      complete: (cv.education?.length || 0) > 0,
    },
    {
      label: "Aftësitë",
      icon: Award,
      complete: (cv.skills?.length || 0) > 0,
    },
  ];

  const allComplete = checks.every((c) => c.complete);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-1">
          Shqyrtimi Final
        </h3>
        <p className="text-sm text-gray-400">
          Kontrollo të dhënat para se të ruash CV-në
        </p>
      </div>

      {/* Completion Checklist */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-5">
        <h4 className="font-medium text-white mb-4 flex items-center gap-2">
          {allComplete ? (
            <CheckCircle className="w-5 h-5 text-green-400" />
          ) : (
            <AlertCircle className="w-5 h-5 text-yellow-400" />
          )}
          Statusi i CV-së
        </h4>
        <div className="space-y-3">
          {checks.map((check) => {
            const Icon = check.icon;
            return (
              <div
                key={check.label}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  check.complete
                    ? "bg-green-500/10 border border-green-500/30"
                    : "bg-yellow-500/10 border border-yellow-500/30"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    check.complete
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {check.complete ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>
                <span
                  className={`font-medium ${
                    check.complete ? "text-green-300" : "text-yellow-300"
                  }`}
                >
                  {check.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <Briefcase className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">
            {cv.experience?.length || 0}
          </p>
          <p className="text-xs text-gray-400 mt-1">Eksperienca</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <GraduationCap className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">
            {cv.education?.length || 0}
          </p>
          <p className="text-xs text-gray-400 mt-1">Arsim</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <Award className="w-6 h-6 text-green-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">
            {cv.skills?.length || 0}
          </p>
          <p className="text-xs text-gray-400 mt-1">Aftësi</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <Languages className="w-6 h-6 text-orange-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">
            {cv.languages?.length || 0}
          </p>
          <p className="text-xs text-gray-400 mt-1">Gjuhë</p>
        </div>
      </div>

      {/* Personal Info Preview */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-5">
        <h4 className="font-medium text-white mb-4">Informacion Personal</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Emri:</span>
            <span className="text-white font-medium">
              {cv.personalInfo?.fullName || "-"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Pozicioni:</span>
            <span className="text-white font-medium">
              {cv.personalInfo?.title || "-"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Email:</span>
            <span className="text-white font-medium">
              {cv.personalInfo?.email || "-"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Telefon:</span>
            <span className="text-white font-medium">
              {cv.personalInfo?.phone || "-"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Vendndodhja:</span>
            <span className="text-white font-medium">
              {cv.personalInfo?.location || "-"}
            </span>
          </div>
        </div>
      </div>

      {/* Template Info */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-xl p-5">
        <h4 className="font-medium text-cyan-300 mb-2">
          Template: {cv.template || "modern"}
        </h4>
        <p className="text-sm text-gray-300">
          CV-ja jote do të ruhet me këtë dizajn. Mund ta ndryshosh më vonë nëse
          dëshiron.
        </p>
      </div>

      {/* Warning if incomplete */}
      {!allComplete && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <p className="text-sm text-yellow-300">
            ⚠️ <strong>Njoftim:</strong> Disa seksione nuk janë plotësuar ende.
            Mund ta ruash CV-në edhe kështu, por rekomandojmë të plotësosh të
            gjitha seksionet për një CV më të plotë.
          </p>
        </div>
      )}
    </div>
  );
};

export default ReviewStep;
