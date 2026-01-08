// src/components/employer/EmployerProfile.tsx
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Edit2,
  Save,
  CheckCircle,
  Camera,
  Loader2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";

const API_URL = "http://localhost:5000/employerProfiles";

const EmployerProfile: React.FC = () => {
  const { user } = useAuth();

  const [profile, setProfile] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${API_URL}?userId=${user.id}`);
        if (res.data.length > 0) {
          setProfile(res.data[0]);
        } else {
          // Krijo profil të ri nëse nuk ekziston
          const newProfile = {
            userId: user.id.toString(),
            companyName: "",
            email: user.email,
            phone: "",
            website: "",
            location: "",
            description: "",
            logo: "",
          };
          const createRes = await axios.post(API_URL, newProfile);
          setProfile(createRes.data);
        }
      } catch (err) {
        console.error("Error loading employer profile:", err);
      }
    };

    fetchProfile();
  }, [user]);

  // Upload logo nga kompjuteri → Base64
  const handleLogoUpload = (file: File) => {
    if (!file) return;

    // Kontroll madhësie (maks 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("Logoja është shumë e madhe. Zgjidh një foto nën 2MB.");
      return;
    }

    setUploadingLogo(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setProfile({ ...profile, logo: base64String });
      setUploadingLogo(false);
    };
    reader.onerror = () => {
      alert("Gabim gjatë leximit të logos.");
      setUploadingLogo(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!profile) return;

    setIsSaving(true);
    try {
      await axios.put(`${API_URL}/${profile.id}`, profile);
      setIsSaving(false);
      setIsEditing(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch (err) {
      console.error("Error saving employer profile:", err);
      alert("Gabim gjatë ruajtjes. Provo përsëri.");
      setIsSaving(false);
    }
  };

  if (!profile) {
    return (
      <div className="max-w-5xl mx-auto p-8 text-center">
        <Loader2 className="w-10 h-10 animate-spin mx-auto text-cyan-400" />
        <p className="text-xl text-gray-400 mt-4">
          Duke ngarkuar profilin e kompanisë...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 md:p-6 shadow-2xl"
      >
        {/* Header me buton Edito/Ruaj */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Profili i Kompanisë</h2>

          <div className="flex items-center gap-4">
            {savedSuccess && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-emerald-400 text-sm font-medium"
              >
                <CheckCircle className="w-5 h-5" />U ruajt me sukses!
              </motion.div>
            )}

            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              disabled={isSaving}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition disabled:opacity-70"
            >
              {isSaving ? (
                <>Duke ruajtur...</>
              ) : isEditing ? (
                <>
                  <Save className="w-5 h-5" />
                  Ruaj Ndryshimet
                </>
              ) : (
                <>
                  <Edit2 className="w-5 h-5" />
                  Edito Profilin
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Kolona e Majtë – Logo + Fushat */}
          <div className="space-y-6">
            {/* Logo Upload */}
            <div className="pb-6 border-b border-white/10">
              <label className="flex items-center gap-2 text-cyan-300 text-sm font-medium mb-4">
                <Building2 className="w-5 h-5" />
                Logo e Kompanisë
              </label>

              <div className="flex flex-col items-center">
                <div className="relative w-40 h-40 mb-6 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl">
                  {profile.logo ? (
                    <img
                      src={profile.logo}
                      alt="Company logo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                      <Building2 className="w-20 h-20 text-gray-500" />
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="space-y-4 w-full max-w-sm">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingLogo}
                      className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-xl hover:shadow-lg transition disabled:opacity-70"
                    >
                      {uploadingLogo ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Duke ngarkuar...
                        </>
                      ) : (
                        <>
                          <Camera className="w-5 h-5" />
                          Zgjidh Logo nga Kompjuteri
                        </>
                      )}
                    </button>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleLogoUpload(file);
                      }}
                      className="hidden"
                    />

                    {profile.logo && (
                      <button
                        onClick={() => setProfile({ ...profile, logo: "" })}
                        className="w-full text-red-400 hover:text-red-300 text-sm font-medium py-2 border border-red-500/30 rounded-lg transition"
                      >
                        Hiq logon aktuale
                      </button>
                    )}

                    <p className="text-xs text-gray-500 text-center">
                      Fotoja ruhet lokalisht. Maksimum 2MB. Rekomandohet
                      512x512px ose katror.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Fushat e tjera */}
            {[
              {
                icon: Building2,
                label: "Emri i Kompanisë",
                key: "companyName",
              },
              { icon: Mail, label: "Email", key: "email" },
              { icon: Phone, label: "Telefon", key: "phone" },
              { icon: Globe, label: "Website", key: "website" },
              { icon: MapPin, label: "Lokacioni", key: "location" },
            ].map((field) => (
              <div key={field.key}>
                <div className="flex items-center gap-2 mb-2">
                  <field.icon className="w-5 h-5 text-cyan-400" />
                  <p className="text-sm text-gray-400">{field.label}</p>
                </div>

                {isEditing ? (
                  <input
                    type="text"
                    value={profile[field.key] || ""}
                    onChange={(e) =>
                      setProfile({ ...profile, [field.key]: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                    placeholder={`Shto ${field.label.toLowerCase()}`}
                  />
                ) : (
                  <p className="text-base text-gray-200 font-medium">
                    {profile[field.key] || (
                      <span className="text-gray-500 italic">
                        Nuk është plotësuar
                      </span>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Kolona e Djathtë – Përshkrimi */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Përshkrimi i Kompanisë
            </h3>

            {isEditing ? (
              <textarea
                value={profile.description || ""}
                onChange={(e) =>
                  setProfile({ ...profile, description: e.target.value })
                }
                rows={16}
                className="w-full px-5 py-4 bg-white/5 border border-white/20 rounded-lg text-white text-sm resize-none focus:outline-none focus:border-purple-400"
                placeholder="Shkruani një përshkrim të detajuar të kompanisë suaj, kulturës, vlerave dhe çfarë e bën atë vendin ideal për të punuar..."
              />
            ) : (
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed text-base whitespace-pre-wrap">
                  {profile.description || (
                    <span className="text-gray-500 italic">
                      Shto një përshkrim të kompanisë suaj...
                    </span>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EmployerProfile;
