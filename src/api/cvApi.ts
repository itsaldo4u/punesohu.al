// src/api/cvApi.ts
import type { CV } from "../types";

const API_BASE = "http://localhost:5000";

export const fetchCVs = async (userId: string | number): Promise<CV[]> => {
  const res = await fetch(`${API_BASE}/cvs?userId=${userId}`);
  if (!res.ok) throw new Error("Failed to load CVs");
  return res.json();
};

export const createCV = async (cv: Omit<CV, "id">): Promise<CV> => {
  const res = await fetch(`${API_BASE}/cvs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...cv,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error("Failed to create CV");
  return res.json();
};

export const updateCV = async (id: string, updates: Partial<CV>): Promise<CV> => {
  const res = await fetch(`${API_BASE}/cvs/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...updates,
      updatedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error("Failed to update CV");
  return res.json();
};

export const deleteCV = async (id: string): Promise<void> => {
  const res = await fetch(`${API_BASE}/cvs/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete CV");
};

export const getDefaultCV = async (userId: string | number): Promise<CV | null> => {
  const res = await fetch(`${API_BASE}/cvs?userId=${userId}&isDefault=true`);
  if (!res.ok) return null;
  const cvs = await res.json();
  return cvs.length > 0 ? cvs[0] : null;
};