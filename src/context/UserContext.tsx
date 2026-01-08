// src/context/UserContext.tsx - FINAL OPTIMIZED VERSION
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { useAuth } from "./AuthContext";
import type { JobOffer, Application, Document, CV } from "../types"; // Gjithçka nga index.ts
import { fetchApplications } from "../api/applicationApi";
import { fetchCVs } from "../api/cvApi";

interface UserContextType {
  jobs: JobOffer[];
  applications: Application[];
  savedJobs: string[];
  toggleSavedJob: (id: string) => Promise<void>;
  documents: Document[];
  addDocument: (doc: Omit<Document, "id">) => Promise<void>;
  renameDocument: (id: string, name: string) => Promise<void>;
  deleteDocument: (id: string) => Promise<void>;
  cvs: CV[];
  loadCVs: () => Promise<void>;
  getDefaultCV: () => CV | null;
}

const UserContext = createContext<UserContextType | undefined>(undefined);
const API_URL_DOCS = "http://localhost:5000/documents";
const API_URL_SAVED = "http://localhost:5000/savedJobs";

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();

  const [jobs] = useState<JobOffer[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [cvs, setCvs] = useState<CV[]>([]);

  // ❌ COMMENTED OUT - This was causing infinite remounts
  // Load only applications, NOT jobs 
  useEffect(() => {
    if (!user?.id) {
      setApplications([]);
      return;
    }

    let cancelled = false;

    fetchApplications(String(user.id))
      .then((appData) => {
        if (!cancelled) {
          setApplications(appData);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("Failed to load applications:", err);
          setApplications([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  // Load user personal data with cleanup
  useEffect(() => {
    if (!user?.id) {
      setSavedJobs([]);
      setDocuments([]);
      setCvs([]);
      return;
    }

    let cancelled = false;
    const userIdStr = String(user.id);

    const loadUserData = async () => {
      try {
        const [savedRes, docRes, cvData] = await Promise.all([
          fetch(`${API_URL_SAVED}?userId=${userIdStr}`),
          fetch(`${API_URL_DOCS}?userId=${userIdStr}`),
          fetchCVs(user.id),
        ]);

        const savedData = await savedRes.json();
        const docData = await docRes.json();

        if (!cancelled) {
          setSavedJobs(
            Array.isArray(savedData) && savedData.length > 0
              ? savedData[0].jobIds || []
              : []
          );
          setDocuments(Array.isArray(docData) ? docData : []);
          setCvs(cvData);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to load user data:", err);
          setSavedJobs([]);
          setDocuments([]);
          setCvs([]);
        }
      }
    };

    loadUserData();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  // useCallback to prevent function recreation
  const toggleSavedJob = useCallback(
    async (id: string) => {
      if (!user) return;

      const userIdStr = String(user.id);

      setSavedJobs((prev) => {
        const newSaved = prev.includes(id)
          ? prev.filter((i) => i !== id)
          : [...prev, id];

        // Save to backend asynchronously (fire and forget)
        (async () => {
          try {
            const existing = await fetch(
              `${API_URL_SAVED}?userId=${userIdStr}`
            ).then((r) => r.json());
            if (existing.length > 0) {
              await fetch(`${API_URL_SAVED}/${existing[0].id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ jobIds: newSaved }),
              });
            } else {
              await fetch(API_URL_SAVED, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: userIdStr, jobIds: newSaved }),
              });
            }
          } catch (err) {
            console.error("Failed to save savedJobs", err);
          }
        })();

        return newSaved;
      });
    },
    [user]
  );

  const addDocument = useCallback(async (doc: Omit<Document, "id">) => {
    const res = await fetch(API_URL_DOCS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doc),
    });
    if (res.ok) {
      const saved = await res.json();
      setDocuments((prev) => [...prev, saved]);
    }
  }, []);

  const renameDocument = useCallback(async (id: string, name: string) => {
    const res = await fetch(`${API_URL_DOCS}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      setDocuments((prev) =>
        prev.map((d) => (d.id === id ? { ...d, name } : d))
      );
    }
  }, []);

  const deleteDocument = useCallback(async (id: string) => {
    const res = await fetch(`${API_URL_DOCS}/${id}`, { method: "DELETE" });
    if (res.ok) {
      setDocuments((prev) => prev.filter((d) => d.id !== id));
    }
  }, []);

  const loadCVs = useCallback(async () => {
    if (!user?.id) return;
    try {
      const cvData = await fetchCVs(user.id);
      setCvs(cvData);
    } catch (err) {
      console.error("Failed to load CVs:", err);
    }
  }, [user?.id]);

  const getDefaultCV = useCallback((): CV | null => {
    return cvs.find((cv) => cv.isDefault) || null;
  }, [cvs]);

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      jobs,
      applications,
      savedJobs,
      toggleSavedJob,
      documents,
      addDocument,
      renameDocument,
      deleteDocument,
      cvs,
      loadCVs,
      getDefaultCV,
    }),
    [
      jobs,
      applications,
      savedJobs,
      toggleSavedJob,
      documents,
      addDocument,
      renameDocument,
      deleteDocument,
      cvs,
      loadCVs,
      getDefaultCV,
    ]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
};
