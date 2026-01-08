// src/components/cv/steps/SkillsStep.tsx
import React, { useState } from "react";
import type { CVSkill, CVCertification, CVProject } from "../../../types";
import { Plus, Trash2, Award, Code, Languages, Folder } from "lucide-react";
import { motion } from "framer-motion";

interface SkillsStepProps {
  skills: CVSkill[];
  languages: { name: string; level: string }[];
  certifications: CVCertification[];
  projects: CVProject[];
  onSkillsChange: (data: CVSkill[]) => void;
  onLanguagesChange: (data: { name: string; level: string }[]) => void;
  onCertificationsChange: (data: CVCertification[]) => void;
  onProjectsChange: (data: CVProject[]) => void;
}

const SkillsStep: React.FC<SkillsStepProps> = ({
  skills,
  languages,
  certifications,
  projects,
  onSkillsChange,
  onLanguagesChange,
  onCertificationsChange,
  onProjectsChange,
}) => {
  const [activeTab, setActiveTab] = useState<
    "skills" | "languages" | "certs" | "projects"
  >("skills");

  // Skills
  const addSkill = () => {
    onSkillsChange([
      ...skills,
      {
        id: Date.now().toString(),
        name: "",
        level: 3,
        category: "technical",
      },
    ]);
  };

  const updateSkill = (id: string, field: keyof CVSkill, value: any) => {
    onSkillsChange(
      skills.map((skill) =>
        skill.id === id ? { ...skill, [field]: value } : skill
      )
    );
  };

  const deleteSkill = (id: string) => {
    onSkillsChange(skills.filter((s) => s.id !== id));
  };

  // Languages
  const addLanguage = () => {
    onLanguagesChange([...languages, { name: "", level: "" }]);
  };

  const updateLanguage = (
    idx: number,
    field: "name" | "level",
    value: string
  ) => {
    const updated = [...languages];
    updated[idx][field] = value;
    onLanguagesChange(updated);
  };

  const deleteLanguage = (idx: number) => {
    onLanguagesChange(languages.filter((_, i) => i !== idx));
  };

  // Certifications
  const addCertification = () => {
    onCertificationsChange([
      ...certifications,
      {
        id: Date.now().toString(),
        name: "",
        issuer: "",
        date: "",
        url: "",
      },
    ]);
  };

  const updateCertification = (
    id: string,
    field: keyof CVCertification,
    value: string
  ) => {
    onCertificationsChange(
      certifications.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      )
    );
  };

  const deleteCertification = (id: string) => {
    onCertificationsChange(certifications.filter((c) => c.id !== id));
  };

  // Projects
  const addProject = () => {
    onProjectsChange([
      ...projects,
      {
        id: Date.now().toString(),
        name: "",
        description: "",
        technologies: [],
        url: "",
        date: "",
      },
    ]);
  };

  const updateProject = (id: string, field: keyof CVProject, value: any) => {
    onProjectsChange(
      projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    );
  };

  const deleteProject = (id: string) => {
    onProjectsChange(projects.filter((p) => p.id !== id));
  };

  const tabs = [
    { id: "skills", label: "Aftësitë", icon: Code, count: skills.length },
    {
      id: "languages",
      label: "Gjuhët",
      icon: Languages,
      count: languages.length,
    },
    {
      id: "certs",
      label: "Certifikatat",
      icon: Award,
      count: certifications.length,
    },
    {
      id: "projects",
      label: "Projektet",
      icon: Folder,
      count: projects.length,
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-white mb-1">
          Aftësitë & Arritjet
        </h3>
        <p className="text-sm text-gray-400">
          Shto aftësitë, gjuhët, certifikatat dhe projektet e tua
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 text-sm font-medium flex items-center gap-2 border-b-2 transition ${
                activeTab === tab.id
                  ? "border-cyan-500 text-cyan-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              <span className="text-xs bg-white/10 px-1.5 py-0.5 rounded">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {activeTab === "skills" && (
          <>
            <div className="flex justify-end">
              <button
                onClick={addSkill}
                className="px-3 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/30 transition flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Shto Aftësi
              </button>
            </div>
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Aftësia
                    </label>
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) =>
                        updateSkill(skill.id, "name", e.target.value)
                      }
                      placeholder="React, Python, Marketing..."
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Niveli ({skill.level}/5)
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={skill.level}
                      onChange={(e) =>
                        updateSkill(skill.id, "level", Number(e.target.value))
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Kategoria
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={skill.category}
                        onChange={(e) =>
                          updateSkill(skill.id, "category", e.target.value)
                        }
                        className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-cyan-500 outline-none transition"
                      >
                        <option value="technical">Teknike</option>
                        <option value="soft">Soft Skills</option>
                        <option value="language">Gjuhë</option>
                      </select>
                      <button
                        onClick={() => deleteSkill(skill.id)}
                        className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {activeTab === "languages" && (
          <>
            <div className="flex justify-end">
              <button
                onClick={addLanguage}
                className="px-3 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/30 transition flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Shto Gjuhë
              </button>
            </div>
            {languages.map((lang, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-end">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Gjuha
                    </label>
                    <input
                      type="text"
                      value={lang.name}
                      onChange={(e) =>
                        updateLanguage(idx, "name", e.target.value)
                      }
                      placeholder="Shqip, Anglisht..."
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Niveli
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={lang.level}
                        onChange={(e) =>
                          updateLanguage(idx, "level", e.target.value)
                        }
                        className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-cyan-500 outline-none transition"
                      >
                        <option value="">Zgjidh nivelin</option>
                        <option value="A1">A1 - Fillestar</option>
                        <option value="A2">A2 - Bazë</option>
                        <option value="B1">B1 - Mesatar</option>
                        <option value="B2">B2 - I Avancuar</option>
                        <option value="C1">C1 - I Lartë</option>
                        <option value="C2">C2 - Fluent/Amtar</option>
                      </select>
                      <button
                        onClick={() => deleteLanguage(idx)}
                        className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {activeTab === "certs" && (
          <>
            <div className="flex justify-end">
              <button
                onClick={addCertification}
                className="px-3 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/30 transition flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Shto Certifikatë
              </button>
            </div>
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <div className="flex justify-end mb-2">
                  <button
                    onClick={() => deleteCertification(cert.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Emri i Certifikatës
                    </label>
                    <input
                      type="text"
                      value={cert.name}
                      onChange={(e) =>
                        updateCertification(cert.id, "name", e.target.value)
                      }
                      placeholder="AWS Certified..."
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Lëshuar nga
                    </label>
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) =>
                        updateCertification(cert.id, "issuer", e.target.value)
                      }
                      placeholder="Amazon Web Services"
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Data
                    </label>
                    <input
                      type="month"
                      value={cert.date}
                      onChange={(e) =>
                        updateCertification(cert.id, "date", e.target.value)
                      }
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      URL (Opsionale)
                    </label>
                    <input
                      type="url"
                      value={cert.url || ""}
                      onChange={(e) =>
                        updateCertification(cert.id, "url", e.target.value)
                      }
                      placeholder="https://..."
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {activeTab === "projects" && (
          <>
            <div className="flex justify-end">
              <button
                onClick={addProject}
                className="px-3 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/30 transition flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Shto Projekt
              </button>
            </div>
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <div className="flex justify-end mb-2">
                  <button
                    onClick={() => deleteProject(proj.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-1.5">
                        Emri i Projektit
                      </label>
                      <input
                        type="text"
                        value={proj.name}
                        onChange={(e) =>
                          updateProject(proj.id, "name", e.target.value)
                        }
                        placeholder="E-Commerce Platform"
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-1.5">
                        Data
                      </label>
                      <input
                        type="month"
                        value={proj.date}
                        onChange={(e) =>
                          updateProject(proj.id, "date", e.target.value)
                        }
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-cyan-500 outline-none transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Përshkrimi
                    </label>
                    <textarea
                      value={proj.description}
                      onChange={(e) =>
                        updateProject(proj.id, "description", e.target.value)
                      }
                      rows={2}
                      placeholder="Përshkruaj projektin..."
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      Teknologjitë (ndarë me presje)
                    </label>
                    <input
                      type="text"
                      value={proj.technologies.join(", ")}
                      onChange={(e) =>
                        updateProject(
                          proj.id,
                          "technologies",
                          e.target.value.split(",").map((t) => t.trim())
                        )
                      }
                      placeholder="React, Node.js, MongoDB"
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">
                      URL (Opsionale)
                    </label>
                    <input
                      type="url"
                      value={proj.url || ""}
                      onChange={(e) =>
                        updateProject(proj.id, "url", e.target.value)
                      }
                      placeholder="https://github.com/..."
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:border-cyan-500 outline-none transition"
                    />
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </motion.div>
    </div>
  );
};

export default SkillsStep;
