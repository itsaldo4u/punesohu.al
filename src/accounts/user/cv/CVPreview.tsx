// src/components/cv/CVPreview.tsx
import React, { useRef } from "react";
import type { CV } from "../../../types";
import {
  ChevronLeft,
  Download,
  Edit2,
  Mail,
  Phone,
  MapPin,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";

interface CVPreviewProps {
  cv: CV;
  onBack: () => void;
  onEdit: () => void;
}

const CVPreview: React.FC<CVPreviewProps> = ({ cv, onBack, onEdit }) => {
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    alert("Funksioni i shkarkimit do të implementohet së shpejti! 📥");
    // Future: Implement PDF export using html2pdf or similar
  };

  // Render based on template
  const renderTemplate = () => {
    switch (cv.template) {
      case "modern":
        return <ModernTemplate cv={cv} />;
      case "professional":
        return <ProfessionalTemplate cv={cv} />;
      case "creative":
        return <CreativeTemplate cv={cv} />;
      case "minimal":
        return <MinimalTemplate cv={cv} />;
      default:
        return <ModernTemplate cv={cv} />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-white/5 text-gray-300 rounded-lg hover:bg-white/10 transition flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Kthehu
        </button>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition flex items-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            Ndrysho
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Shkarko PDF
          </button>
        </div>
      </div>

      {/* Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-2xl overflow-hidden"
        ref={previewRef}
      >
        {renderTemplate()}
      </motion.div>
    </div>
  );
};

// =============== MODERN TEMPLATE ===============
const ModernTemplate: React.FC<{ cv: CV }> = ({ cv }) => {
  return (
    <div className="bg-white text-gray-900 min-h-[1100px]">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-r from-cyan-600 to-purple-600 text-white p-8">
        <h1 className="text-4xl font-bold mb-2">{cv.personalInfo.fullName}</h1>
        <p className="text-xl opacity-90 mb-4">{cv.personalInfo.title}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-1">
            <Mail className="w-4 h-4" /> {cv.personalInfo.email}
          </span>
          <span className="flex items-center gap-1">
            <Phone className="w-4 h-4" /> {cv.personalInfo.phone}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" /> {cv.personalInfo.location}
          </span>
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {cv.personalInfo.summary && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b-2 border-cyan-500 pb-2">
              Rreth Meje
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {cv.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {cv.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-cyan-500 pb-2">
              Eksperienca e Punës
            </h2>
            {cv.experience.map((exp) => (
              <div key={exp.id} className="mb-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {exp.position}
                    </h3>
                    <p className="text-cyan-600 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-sm text-gray-500 mb-2">{exp.location}</p>
                )}
                <p className="text-gray-700 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {cv.education.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-cyan-500 pb-2">
              Arsimi
            </h2>
            {cv.education.map((edu) => (
              <div key={edu.id} className="mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {edu.degree} - {edu.field}
                    </h3>
                    <p className="text-cyan-600">{edu.institution}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                  </span>
                </div>
                {edu.gpa && (
                  <p className="text-sm text-gray-600 mt-1">GPA: {edu.gpa}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {cv.skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-cyan-500 pb-2">
              Aftësitë
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {cv.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between"
                >
                  <span className="text-gray-800 font-medium">
                    {skill.name}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < skill.level
                            ? "fill-cyan-500 text-cyan-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {cv.languages.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-cyan-500 pb-2">
              Gjuhët
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {cv.languages.map((lang, idx) => (
                <div key={idx} className="flex justify-between">
                  <span className="text-gray-800 font-medium">{lang.name}</span>
                  <span className="text-cyan-600">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// =============== PROFESSIONAL TEMPLATE ===============
const ProfessionalTemplate: React.FC<{ cv: CV }> = ({ cv }) => {
  return (
    <div className="bg-white text-gray-900 min-h-[1100px] flex">
      {/* Sidebar */}
      <div className="w-1/3 bg-slate-800 text-white p-6">
        <div className="mb-8">
          <div className="w-32 h-32 bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold">
            {cv.personalInfo.fullName.charAt(0)}
          </div>
          <h1 className="text-2xl font-bold text-center mb-1">
            {cv.personalInfo.fullName}
          </h1>
          <p className="text-center text-slate-300 text-sm">
            {cv.personalInfo.title}
          </p>
        </div>

        <div className="space-y-6 text-sm">
          <div>
            <h3 className="font-bold mb-2 text-slate-300">KONTAKT</h3>
            <div className="space-y-2">
              <p className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="break-all">{cv.personalInfo.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                {cv.personalInfo.phone}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {cv.personalInfo.location}
              </p>
            </div>
          </div>

          {cv.skills.length > 0 && (
            <div>
              <h3 className="font-bold mb-2 text-slate-300">AFTËSITË</h3>
              <div className="space-y-2">
                {cv.skills.map((skill) => (
                  <div key={skill.id}>
                    <p className="mb-1">{skill.name}</p>
                    <div className="w-full bg-slate-700 h-2 rounded-full">
                      <div
                        className="bg-slate-400 h-2 rounded-full"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cv.languages.length > 0 && (
            <div>
              <h3 className="font-bold mb-2 text-slate-300">GJUHËT</h3>
              <div className="space-y-1">
                {cv.languages.map((lang, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{lang.name}</span>
                    <span className="text-slate-400">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8">
        {cv.personalInfo.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-3 uppercase tracking-wide">
              Profili
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {cv.personalInfo.summary}
            </p>
          </div>
        )}

        {cv.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-4 uppercase tracking-wide">
              Eksperienca
            </h2>
            {cv.experience.map((exp) => (
              <div key={exp.id} className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {exp.position}
                </h3>
                <p className="text-slate-600 font-medium">{exp.company}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {cv.education.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4 uppercase tracking-wide">
              Arsimi
            </h2>
            {cv.education.map((edu) => (
              <div key={edu.id} className="mb-4">
                <h3 className="font-semibold text-gray-900">
                  {edu.degree} - {edu.field}
                </h3>
                <p className="text-slate-600">{edu.institution}</p>
                <p className="text-sm text-gray-500">
                  {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// =============== CREATIVE TEMPLATE ===============
const CreativeTemplate: React.FC<{ cv: CV }> = ({ cv }) => {
  return (
    <div className="bg-gradient-to-br from-orange-50 to-rose-50 text-gray-900 min-h-[1100px] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Artistic Header */}
        <div className="relative mb-12">
          <div className="absolute -left-4 -top-4 w-24 h-24 bg-gradient-to-br from-orange-400 to-rose-500 rounded-full opacity-20" />
          <div className="absolute -right-4 top-8 w-32 h-32 bg-gradient-to-br from-rose-400 to-orange-500 rounded-full opacity-20" />
          <div className="relative">
            <h1 className="text-5xl font-black mb-2 bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
              {cv.personalInfo.fullName}
            </h1>
            <p className="text-2xl text-gray-700 font-light italic">
              {cv.personalInfo.title}
            </p>
            <div className="flex gap-4 mt-4 text-sm text-gray-600">
              <span>{cv.personalInfo.email}</span>
              <span>•</span>
              <span>{cv.personalInfo.phone}</span>
              <span>•</span>
              <span>{cv.personalInfo.location}</span>
            </div>
          </div>
        </div>

        {cv.personalInfo.summary && (
          <div className="mb-10 bg-white/60 rounded-2xl p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed italic">
              " {cv.personalInfo.summary} "
            </p>
          </div>
        )}

        {cv.experience.length > 0 && (
          <div className="mb-10">
            <h2 className="text-3xl font-black mb-6 text-orange-600">
              Experience
            </h2>
            {cv.experience.map((exp) => (
              <div key={exp.id} className="mb-6 relative pl-6">
                <div className="absolute left-0 top-2 w-3 h-3 bg-gradient-to-br from-orange-500 to-rose-500 rounded-full" />
                <h3 className="text-xl font-bold text-gray-900">
                  {exp.position}
                </h3>
                <p className="text-rose-600 font-semibold">{exp.company}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-8">
          {cv.education.length > 0 && (
            <div>
              <h2 className="text-2xl font-black mb-4 text-orange-600">
                Education
              </h2>
              {cv.education.map((edu) => (
                <div key={edu.id} className="mb-4">
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-rose-600">{edu.institution}</p>
                  <p className="text-sm text-gray-500">
                    {edu.startDate} - {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          )}

          {cv.skills.length > 0 && (
            <div>
              <h2 className="text-2xl font-black mb-4 text-orange-600">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {cv.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="px-3 py-1 bg-gradient-to-r from-orange-100 to-rose-100 text-gray-800 rounded-full text-sm font-medium"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =============== MINIMAL TEMPLATE ===============
const MinimalTemplate: React.FC<{ cv: CV }> = ({ cv }) => {
  return (
    <div className="bg-white text-gray-900 min-h-[1100px] p-12">
      <div className="max-w-3xl mx-auto">
        {/* Minimal Header */}
        <div className="mb-12 pb-6 border-b border-gray-200">
          <h1 className="text-4xl font-light mb-1 tracking-tight">
            {cv.personalInfo.fullName}
          </h1>
          <p className="text-lg text-gray-600 mb-4">{cv.personalInfo.title}</p>
          <div className="text-sm text-gray-500 space-x-4">
            <span>{cv.personalInfo.email}</span>
            <span>•</span>
            <span>{cv.personalInfo.phone}</span>
            <span>•</span>
            <span>{cv.personalInfo.location}</span>
          </div>
        </div>

        {cv.personalInfo.summary && (
          <div className="mb-10">
            <p className="text-gray-700 leading-relaxed">
              {cv.personalInfo.summary}
            </p>
          </div>
        )}

        {cv.experience.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Experience
            </h2>
            {cv.experience.map((exp) => (
              <div key={exp.id} className="mb-6">
                <div className="flex justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">
                    {exp.position}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{exp.company}</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {cv.education.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Education
            </h2>
            {cv.education.map((edu) => (
              <div key={edu.id} className="mb-4">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {edu.degree}, {edu.field}
                    </h3>
                    <p className="text-gray-600">{edu.institution}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {cv.skills.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Skills
            </h2>
            <p className="text-gray-700">
              {cv.skills.map((s) => s.name).join(" • ")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CVPreview;
