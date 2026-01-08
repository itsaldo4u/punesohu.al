// src/api/applicationApi.ts

import type { Application } from "../types"; 

const API_BASE = "http://localhost:5000";

export const fetchApplications = async (userId?: string): Promise<Application[]> => {
  if (!userId) return [];

  const res = await fetch(`${API_BASE}/applications?userId=${userId}`);
  if (!res.ok) throw new Error("Failed to load applications");

  const data = await res.json();

  // Kthejmë si Application[] nga types/index.ts
  // (nëse backend-i kthen fusha të ndryshme, do të duhet t'i maposh – shih poshtë)
  return data as Application[];
};