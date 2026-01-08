import React, { useState, useRef } from "react";
import { useUser } from "../../context/UserContext";
import { motion } from "framer-motion";
import {
  UploadCloud,
  Edit2,
  Trash2,
  Check,
  X,
  FileText,
  Download,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const DocumentsTab: React.FC = () => {
  const { user } = useAuth();
  const { documents, addDocument, renameDocument, deleteDocument } = useUser();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_URL = "http://localhost:5000/documents";

  const showToast = (
    message: string,
    type: "success" | "error" = "success"
  ) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // DËRGO NJË DOKUMENT NË HERË
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !user) return;

    setUploading(true);
    let successCount = 0;

    for (const file of Array.from(files)) {
      const payload = {
        name: file.name,
        type: file.type || "application/octet-stream",
        userId: user.id, 
        uploadedAt: new Date().toISOString(),
      };

      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload), 
        });

        if (res.ok) {
          const savedDoc = await res.json();
          addDocument(savedDoc);
          successCount++;
        }
      } catch (err) {
        console.error("Upload failed for:", file.name);
      }
    }

    if (successCount > 0) {
      showToast(`U ngarkuan ${successCount} dokument(e)!`, "success");
    } else {
      showToast("Ngarkimi dështoi.", "error");
    }

    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const startEdit = (id: string, current: string) => {
    setEditingId(id);
    const nameWithoutExt = current.includes(".")
      ? current.split(".").slice(0, -1).join(".")
      : current;
    setEditName(nameWithoutExt);
  };

  const saveEdit = async () => {
    if (!editingId || !editName.trim()) return;

    const doc = documents.find((d) => d.id === editingId);
    if (!doc) return;

    const ext = doc.name.split(".").pop();
    const newName = `${editName.trim()}.${ext}`;

    try {
      await fetch(`${API_URL}/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
      });

      renameDocument(editingId, newName);
      showToast("Emri u ndryshua!", "success");
    } catch {
      showToast("Gabim gjatë ndryshimit.", "error");
    } finally {
      setEditingId(null);
      setEditName("");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Je i sigurt që do ta fshish këtë dokument?")) return;

    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      deleteDocument(id);
      showToast("Dokumenti u fshi.", "success");
    } catch {
      showToast("Gabim gjatë fshirjes.", "error");
    }
  };

  const handleDownload = (doc: any) => {
    const blob = new Blob([`Ky është një CV fake për ${doc.name}`], {
      type: doc.type,
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = doc.name;
    a.click();
    window.URL.revokeObjectURL(url);
    showToast(`Shkarkohet: ${doc.name}`, "success");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
        Dokumentet e Mia
      </h1>

      {/* Upload Zone */}
      <label
        className={`
          relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-10 cursor-pointer transition-all
          ${
            uploading
              ? "border-cyan-400/50 bg-cyan-500/5"
              : "border-cyan-500/30 hover:border-cyan-400"
          }
        `}
      >
        <UploadCloud
          className={`w-14 h-14 mb-4 ${
            uploading ? "text-cyan-300" : "text-cyan-400"
          }`}
        />
        <span className="text-lg text-gray-300 font-medium">
          {uploading
            ? "Po ngarkohet..."
            : "Tërhiq & hidh ose kliko për të ngarkuar"}
        </span>
        <span className="text-sm text-gray-500 mt-1">
          PDF, DOC, DOCX – max 10MB
        </span>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={handleUpload}
          disabled={uploading}
        />
      </label>

      {/* Documents List */}
      <div className="space-y-3">
        {documents.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-gray-500"
          >
            <FileText className="w-16 h-16 mx-auto mb-3 text-gray-600" />
            <p>Nuk ke ngarkuar ndonjë dokument ende.</p>
          </motion.div>
        ) : (
          documents.map((doc) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="group flex items-center justify-between bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:bg-white/10 transition"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <FileText className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                {editingId === doc.id ? (
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      autoFocus
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      className="flex-1 bg-transparent text-gray-200 outline-none border-b border-cyan-400 pb-1"
                      placeholder="Emri i ri"
                    />
                    <span className="text-xs text-gray-500">
                      .{doc.name.split(".").pop()}
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-300 truncate pr-2">
                    {doc.name}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                {editingId === doc.id ? (
                  <>
                    <button
                      onClick={saveEdit}
                      className="text-green-400 hover:text-green-300"
                    >
                      <Check className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setEditName("");
                      }}
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleDownload(doc)}
                      className="text-cyan-400 hover:text-cyan-300"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => startEdit(doc.id, doc.name)}
                      className="text-yellow-400 hover:text-yellow-300"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={`fixed bottom-6 right-6 px-5 py-3 rounded-lg font-medium text-white shadow-xl z-50 ${
            toast.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {toast.message}
        </motion.div>
      )}
    </div>
  );
};

export default DocumentsTab;
