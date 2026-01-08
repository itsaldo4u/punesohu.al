// src/types/index.ts

// ===================================
// TË GJITHA TIPET E APLIKACIONIT
// ===================================

// ------------------- AUTH & USER -------------------
export interface User {
  id: string;
  fullName: string;
  email: string;
  userType: "jobseeker" | "employer" | "admin" | "advertiser";
  avatar?: string;
  skills?: string[];
  documents?: Document[];
  blocked?: boolean;
}

// ------------------- VIP PACKAGES (për JobsTab.tsx dhe VipPackagesManagement) -------------------
export interface VipPackage {
  id: string;
  name: string;
  price: number;
  duration: number;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
  icon: "Zap" | "Crown" | "Rocket";
  popular: boolean;
}

// ------------------- JOB OFFERS -------------------
export interface JobOffer {
  id: number | string;

  // Të dhënat bazë
  title: string;
  company: string;
  phone?: number;
  location: string;
  type: "Full-time" | "Part-time" | "Remote" | "Hybrid" | "Internship" | "Contract";
  salary?: string;
  description: string;
  requirements?: string[];
  category?: string;

  // Imazhet
  logo?: string;
  coverImage?: string;

  // Data & statistika
  postedDate: string;
  updatedDate?: string;
  views?: number;
  applicationsCount?: number;

  // Lidhja me punëdhënës
  employerId: string;
  employerEmail: string;

  // Moderimi
  status: "pending" | "approved" | "rejected";

  // VIP / Sponsored (për VIP sistemin në admin)
  isSponsored: boolean;
  vipPackage?: "basic" | "premium" | "enterprise"; // id e paketës
  sponsoredRequestedAt?: string;
  sponsoredPaid: boolean;
  sponsoredUntil?: string | null;

  // Backward compatibility (hiqet më vonë)
  sponsored?: boolean;
}

// ------------------- JOB APPLICATIONS -------------------
export type ApplicationStatus = "pending" | "reviewed" | "interview" | "approved" | "rejected";

export interface Application {
  id: string | number;
  jobId: string | number;
  jobTitle?: string;
  userId?: string;
  candidate?: string;
  candidateEmail?: string;
  coverLetter?: string;
  cvId?: string;
  status: ApplicationStatus;
  appliedDate: string;
}

export interface StatusConfig {
  label: string;
  color: string;
  icon: React.ReactNode;
  description: string;
}

export type StatusConfigRecord = Record<ApplicationStatus, StatusConfig>;

export const statusWorkflow: ApplicationStatus[] = ["pending", "reviewed", "interview", "approved"];

// ------------------- FILTER & SEARCH DATA -------------------
export interface Category {
  id: number;
  name: string;
  count?: number;
}

export interface City {
  id: number;
  name: string;
  count?: number;
}

export interface Company {
  id: number;
  name: string;
  logo?: string;
  count?: number;
}

export interface SearchData {
  position?: string;
  city?: string;
  keywords?: string;
}

// ------------------- DOCUMENTS & CV -------------------
export interface Document {
  id: string;
  name: string;
  url: string;
  type: string;
}

// =================== CV BUILDER ===================
export interface CVPersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  summary: string;
  linkedIn?: string;
  portfolio?: string;
  photo?: string;
}

export interface CVExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface CVEducation {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa?: string;
}

export interface CVSkill {
  id: string;
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  category: "technical" | "soft" | "language";
}

export interface CVCertification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface CVProject {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  date: string;
}

export type CVTemplate = "modern" | "professional" | "creative" | "minimal";

export interface CV {
  id: string;
  userId: string | number;
  name: string;
  template: CVTemplate;
  personalInfo: CVPersonalInfo;
  experience: CVExperience[];
  education: CVEducation[];
  skills: CVSkill[];
  certifications: CVCertification[];
  projects: CVProject[];
  languages: { name: string; level: string }[];
  createdAt: string;
  updatedAt: string;
  isDefault: boolean;
}

export interface CVFormData {
  personalInfo: Partial<CVPersonalInfo>;
  experience: CVExperience[];
  education: CVEducation[];
  skills: CVSkill[];
  certifications: CVCertification[];
  projects: CVProject[];
  languages: { name: string; level: string }[];
}

// ------------------- EMPLOYER TYPES -------------------
export interface EmployerProfileData {
  id: string;
  companyName: string;
  email: string;
  phone?: string;
  website?: string;
  location?: string;
  description?: string;
}

export interface JobInsight {
  jobTitle: string;
  views: number;
  applications: number;
  status: "Active" | "Closed";
}

export interface EmployerApplication {
  id: number | string;
  jobId: number | string;
  jobTitle: string;
  userId: string;
  candidate: string;
  candidateEmail: string;
  employer: string;
  status: ApplicationStatus;
  appliedDate: string;
  coverLetter?: string;
}

export interface JobPost {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
  description: string;
  category?: string;
}

export interface JobFormData {
  title: string;
  company: string;
  location?: string;
  type: string;
  salary?: string;
  description: string;
  category?: string;
}

// ------------------- ANALYTICS -------------------
export interface JobAnalytics {
  id: string;
  jobId: string;
  views: number;
  clicks: number;
  applicationsCount: number;
  dailyStats?: {
    date: string;
    views: number;
    clicks: number;
  }[];
  lastUpdated: string;
}

// =================== AD SYSTEM TYPES ===================
export interface AdPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  duration: number;
  currency: string;
  maxAds: number;
  gradientFrom: string;
  gradientTo: string;
  icon: "Zap" | "Crown" | "Rocket";
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
  popular?: boolean;
  features: string[];
  order?: number;
}

export interface AdSubscription {
  id: string;
  userId: string;
  planId: "basic" | "premium" | "enterprise";
  status: "pending" | "active" | "expired" | "cancelled";
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  paymentStatus: "pending" | "confirmed" | "failed";
  paymentMethod: "bank_transfer" | "stripe" | "paypal";
  paymentProof?: string;
  bankReference?: string;
  amount: number;
  currency: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectedReason?: string;
}

export interface Ad {
  id: string;
  title: string;
  company: string;
  imageUrl?: string;
  linkUrl?: string;
  userId: string;
  subscriptionId: string;
  status: "pending" | "active" | "rejected" | "expired" | "paused";
  createdAt: string;
  updatedAt?: string;
  expiresAt: string;
  rejectedReason?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface AdAnalytics {
  id: string;
  adId: string;
  impressions: number;
  clicks: number;
  ctr: number;
  dailyStats?: {
    date: string;
    impressions: number;
    clicks: number;
  }[];
  lastUpdated: string;
}

export interface AdClickEvent {
  id: string;
  adId: string;
  timestamp: string;
  userAgent?: string;
  referrer?: string;
}

export interface AdvertiserProfile {
  id: string;
  userId: string;
  companyName: string;
  email: string;
  phone?: string;
  website?: string;
  address?: string;
  city?: string;
  country?: string;
  taxId?: string;
  currentSubscription?: AdSubscription;
  totalAdsCreated: number;
  activeAds: number;
}

export interface PaymentHistory {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  method: "bank_transfer" | "stripe" | "paypal";
  status: "pending" | "completed" | "failed" | "refunded";
  bankReference?: string;
  paymentProof?: string;
  createdAt: string;
  completedAt?: string;
  invoiceUrl?: string;
}

export interface AdFormData {
  title: string;
  company: string;
  imageUrl: string;
  linkUrl: string;
}

export interface SubscriptionFormData {
  planId: "basic" | "premium" | "enterprise";
  duration: number;
  autoRenew: boolean;
  paymentMethod: "bank_transfer" | "stripe" | "paypal";
}

// ------------------- CONTACT & MISC -------------------
export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read?: boolean; // opsionale, për admin panel
}

export interface Statistics {
  totalUsers: number;
  activeUsers: number;
  totalJobs: number;
  pendingJobs: number;
  sponsoredJobs: number;
  pendingVipPayments: number;
  totalApplications: number;
  newApplications: number;
  revenue: number;
  totalAds: number;
  activeAds: number;
  pendingAds: number;
}