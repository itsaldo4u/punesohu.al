// src/api/jobApi.ts ← VERSIONI I PLOTË ME TË GJITHA FUSHAT
const API_BASE = "http://localhost:5000";
import type { JobOffer } from "../types";
// ==================== FUNKSIONET ====================

export const getAllJobs = async (): Promise<JobOffer[]> => {
  const res = await fetch(`${API_BASE}/jobOffers`);
  if (!res.ok) throw new Error("Gabim gjatë ngarkimit të ofertave");
  return res.json();
};

export const getCategories = async (): Promise<string[]> => {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) return [];
  return res.json();
};

export const getCities = async (): Promise<string[]> => {
  const res = await fetch(`${API_BASE}/cities`);
  if (!res.ok) return [];
  return res.json();
};

export const getCompanies = async (): Promise<string[]> => {
  const res = await fetch(`${API_BASE}/companies`);
  if (!res.ok) return [];
  return res.json();
};