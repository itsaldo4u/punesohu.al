// src/components/cv/steps/PersonalInfoStep.tsx
import React from "react";
import type { CVPersonalInfo } from "../../../types";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  User,
  Link as LinkIcon,
} from "lucide-react";

interface PersonalInfoStepProps {
  data: Partial<CVPersonalInfo>;
  onChange: (data: Partial<CVPersonalInfo>) => void;
}

const PersonalInfoStep: React.FC<PersonalInfoStepProps> = ({
  data,
  onChange,
}) => {
  const updateField = (field: keyof CVPersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-white mb-1">
          Informacion Personal
        </h3>
        <p className="text-sm text-gray-400">
          Plotëso të dhënat e tua bazë që do të shfaqen në CV
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <User className="w-4 h-4 inline mr-1" />
            Emri i Plotë *
          </label>
          <input
            type="text"
            value={data.fullName || ""}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Aldo Bardhi"
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
          />
        </div>

        {/* Title/Position */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Briefcase className="w-4 h-4 inline mr-1" />
            Pozicioni *
          </label>
          <input
            type="text"
            value={data.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="Full Stack Developer"
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Mail className="w-4 h-4 inline mr-1" />
            Email *
          </label>
          <input
            type="email"
            value={data.email || ""}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="aldo@example.com"
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Phone className="w-4 h-4 inline mr-1" />
            Telefon *
          </label>
          <input
            type="tel"
            value={data.phone || ""}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+355 69 123 4567"
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Vendndodhja *
          </label>
          <input
            type="text"
            value={data.location || ""}
            onChange={(e) => updateField("location", e.target.value)}
            placeholder="Tiranë, Shqipëri"
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
          />
        </div>

        {/* LinkedIn */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <LinkIcon className="w-4 h-4 inline mr-1" />
            LinkedIn (Opsionale)
          </label>
          <input
            type="url"
            value={data.linkedIn || ""}
            onChange={(e) => updateField("linkedIn", e.target.value)}
            placeholder="linkedin.com/in/aldobardhi"
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
          />
        </div>

        {/* Portfolio */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <LinkIcon className="w-4 h-4 inline mr-1" />
            Portfolio/Website (Opsionale)
          </label>
          <input
            type="url"
            value={data.portfolio || ""}
            onChange={(e) => updateField("portfolio", e.target.value)}
            placeholder="aldobardhi.dev"
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
          />
        </div>
      </div>

      {/* Summary */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Përshkrimi Profesional *
        </label>
        <textarea
          value={data.summary || ""}
          onChange={(e) => updateField("summary", e.target.value)}
          rows={4}
          placeholder="Shkruaj një përmbledhje të shkurtër profesionale që përshkruan përvojën dhe objektivat e tua..."
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          2-3 fjali që përshkruajnë ekspertizën dhe objektivat tuaja
        </p>
      </div>

      <div className="pt-4 border-t border-white/10">
        <p className="text-xs text-gray-500">* Fushat e detyrueshme</p>
      </div>
    </div>
  );
};

export default PersonalInfoStep;
