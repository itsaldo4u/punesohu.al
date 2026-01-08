// src/accounts/user/tabs/ProfileTab.tsx
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Shield,
  Briefcase,
  Edit2,
  Save,
  CheckCircle,
  Camera,
  Loader2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";

const API_URL_USERS = "http://localhost:5000/users";

const ProfileTab: React.FC = () => {
  const { user, updateUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const [editForm, setEditForm] = useState({
    fullName: "",
    avatar: "" as string | undefined, // Base64 string ose undefined
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
      setEditForm({
        fullName: user.fullName || "",
        avatar: user.avatar,
      });
    }
  }, [user]);

  // Konverto file në Base64
  const handlePhotoUpload = (file: File) => {
    if (!file) return;

    // Kontrollo madhësinë (maks 2MB për siguri)
    if (file.size > 2 * 1024 * 1024) {
      alert("Fotoja është shumë e madhe. Zgjidh një foto nën 2MB.");
      return;
    }

    setUploadingPhoto(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setEditForm((prev) => ({ ...prev, avatar: base64String }));
      setUploadingPhoto(false);
    };
    reader.onerror = () => {
      alert("Gabim gjatë leximit të fotos.");
      setUploadingPhoto(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!user || !updateUser) return;

    setIsSaving(true);
    try {
      const updatedUser = {
        ...user,
        fullName: editForm.fullName.trim() || user.fullName,
        avatar: editForm.avatar || undefined, // ruaj Base64 ose undefined
      };

      await axios.put(`${API_URL_USERS}/${user.id}`, updatedUser);
      updateUser(updatedUser);

      setIsEditing(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error("Error saving profile:", err);
      alert("Gabim gjatë ruajtjes. Provo përsëri.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">Nuk je i identifikuar.</p>
      </div>
    );
  }

  const userTypeLabel: Record<string, string> = {
    jobseeker: "Kërkues Pune",
    employer: "Punëdhënës",
    admin: "Administrator",
    advertiser: "Shpallës",
  };

  const userTypeColor: Record<string, string> = {
    jobseeker: "text-cyan-400",
    employer: "text-purple-400",
    admin: "text-red-400",
    advertiser: "text-pink-400",
  };

  const currentUserType =
    user.userType === "user" ? "jobseeker" : user.userType;
  const label = userTypeLabel[currentUserType] || "Përdorues";
  const color = userTypeColor[currentUserType] || "text-gray-400";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Profili Im
          </h1>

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
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition disabled:opacity-70"
            >
              {isSaving ? (
                <>Duke ruajtur...</>
              ) : isEditing ? (
                <>
                  <Save className="w-4 h-4" />
                  Ruaj Ndryshimet
                </>
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  Edito Profilin
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Foto e Profilit + Upload Lokal */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                  {(isEditing ? editForm.avatar : user.avatar) ? (
                    <img
                      src={isEditing ? editForm.avatar : user.avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                      <User className="w-20 h-20 text-white/80" />
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="mt-6 space-y-3">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingPhoto}
                      className="flex items-center gap-2 mx-auto px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-xl hover:shadow-lg transition disabled:opacity-70"
                    >
                      {uploadingPhoto ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Duke përpunuar...
                        </>
                      ) : (
                        <>
                          <Camera className="w-5 h-5" />
                          Zgjidh Foto nga Kompjuteri
                        </>
                      )}
                    </button>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handlePhotoUpload(file);
                      }}
                      className="hidden"
                    />

                    {(isEditing ? editForm.avatar : user.avatar) && (
                      <button
                        onClick={() =>
                          setEditForm({ ...editForm, avatar: undefined })
                        }
                        className="text-red-400 hover:text-red-300 text-sm font-medium"
                      >
                        Hiq foton aktuale
                      </button>
                    )}

                    <p className="text-xs text-gray-500 max-w-xs mx-auto">
                      Fotoja ruhet lokalisht. Maksimum 2MB. Formate: JPG, PNG,
                      GIF.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Emri */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <User className="w-5 h-5 text-cyan-400" />
                <p className="text-sm text-gray-400">Emri i Plotë</p>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.fullName}
                  onChange={(e) =>
                    setEditForm({ ...editForm, fullName: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white font-medium focus:outline-none focus:border-cyan-400"
                  placeholder="Emri juaj i plotë"
                />
              ) : (
                <p className="text-xl font-bold text-white">
                  {user.fullName || "Pa emër"}
                </p>
              )}
            </div>
          </div>

          {/* Informacione Bazë */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-5 h-5 text-cyan-400" />
                <p className="text-sm text-gray-400">Email</p>
              </div>
              <p className="text-base text-gray-200 font-medium">
                {user.email}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Email-i nuk mund të ndryshohet
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-cyan-400" />
                <p className="text-sm text-gray-400">Lloji i Llogarisë</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-bold text-lg ${color}`}>{label}</span>
                {user.userType === "admin" && (
                  <span className="px-3 py-1 bg-red-500/20 text-red-300 text-xs font-bold rounded-full border border-red-500/50">
                    ADMIN
                  </span>
                )}
              </div>
            </div>

            {(user.userType === "employer" ||
              user.userType === "advertiser") && (
              <div className="pt-4 border-t border-white/10">
                <p className="text-sm text-gray-400 mb-3">
                  {user.userType === "employer"
                    ? "Menaxho profilin e kompanisë"
                    : "Menaxho profilin e shpallësit"}
                </p>
                <a
                  href={
                    user.userType === "employer"
                      ? "/employer/profile"
                      : "/advertiser/profile"
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium rounded-lg hover:shadow-lg transition"
                >
                  <Briefcase className="w-4 h-4" />
                  Shko te Profili i Plotë
                </a>
              </div>
            )}
          </div>

          {/* Statistika */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-medium text-gray-200 mb-5">
              Statistika
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Aplikime të dërguara</span>
                <span className="text-cyan-400 font-bold">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Punë të ruajtura</span>
                <span className="text-purple-400 font-bold">8</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileTab;
