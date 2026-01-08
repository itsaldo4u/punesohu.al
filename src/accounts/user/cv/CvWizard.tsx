// src/components/cv/CVWizard.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Palette,
  FileText,
} from "lucide-react";
import type { CV } from "../../../types";
import PersonalInfoStep from "./PersonalInfoStep";
import ExperienceStep from "./ExperienceStep";
import EducationStep from "./EducationStep";
import SkillsStep from "./SkillsStep";
import TemplateStep from "./TemplateStep";
import ReviewStep from "./ReviewStep";

interface CVWizardProps {
  existingCV: CV | null;
  onSave: (cv: CV) => void;
  onCancel: () => void;
}

const steps = [
  { id: 1, name: "Informacion Personal", icon: User },
  { id: 2, name: "Eksperienca", icon: Briefcase },
  { id: 3, name: "Arsimi", icon: GraduationCap },
  { id: 4, name: "Aftësitë", icon: Award },
  { id: 5, name: "Template", icon: Palette },
  { id: 6, name: "Shqyrtim", icon: FileText },
];

const CVWizard: React.FC<CVWizardProps> = ({
  existingCV,
  onSave,
  onCancel,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<CV>>(
    existingCV || {
      name: "CV i Ri",
      template: "modern",
      personalInfo: {
        fullName: "",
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
      isDefault: false,
    }
  );

  const updateFormData = (field: keyof CV, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const handleFinish = () => {
    onSave(formData as CV);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            data={formData.personalInfo || {}}
            onChange={(data) => updateFormData("personalInfo", data)}
          />
        );
      case 2:
        return (
          <ExperienceStep
            data={formData.experience || []}
            onChange={(data) => updateFormData("experience", data)}
          />
        );
      case 3:
        return (
          <EducationStep
            data={formData.education || []}
            onChange={(data) => updateFormData("education", data)}
          />
        );
      case 4:
        return (
          <SkillsStep
            skills={formData.skills || []}
            languages={formData.languages || []}
            certifications={formData.certifications || []}
            projects={formData.projects || []}
            onSkillsChange={(data) => updateFormData("skills", data)}
            onLanguagesChange={(data) => updateFormData("languages", data)}
            onCertificationsChange={(data) =>
              updateFormData("certifications", data)
            }
            onProjectsChange={(data) => updateFormData("projects", data)}
          />
        );
      case 5:
        return (
          <TemplateStep
            selected={formData.template || "modern"}
            cvName={formData.name || "CV i Ri"}
            onTemplateChange={(template) =>
              updateFormData("template", template)
            }
            onNameChange={(name) => updateFormData("name", name)}
          />
        );
      case 6:
        return <ReviewStep cv={formData as CV} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">
            {existingCV ? "Ndrysho CV" : "Krijo CV të Ri"}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Hapi {currentStep} nga {steps.length}
          </p>
        </div>
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-white/5 text-gray-400 rounded-lg hover:bg-white/10 transition"
        >
          Anulo
        </button>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center gap-2">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;

          return (
            <React.Fragment key={step.id}>
              <button
                onClick={() => setCurrentStep(step.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg"
                    : isCompleted
                    ? "bg-green-500/20 text-green-400"
                    : "bg-white/5 text-gray-500"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
                <span className="hidden md:inline">{step.name}</span>
              </button>
              {idx < steps.length - 1 && (
                <div className="flex-1 h-0.5 bg-white/10 rounded-full" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step Content */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6"
      >
        {renderStep()}
      </motion.div>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-white/10">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="px-4 py-2 bg-white/5 text-gray-400 rounded-lg hover:bg-white/10 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Mbrapa
        </button>

        {currentStep === steps.length ? (
          <button
            onClick={handleFinish}
            className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium hover:opacity-90 transition flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Ruaj CV
          </button>
        ) : (
          <button
            onClick={nextStep}
            className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-medium hover:opacity-90 transition flex items-center gap-2"
          >
            Vazhdo
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default CVWizard;
