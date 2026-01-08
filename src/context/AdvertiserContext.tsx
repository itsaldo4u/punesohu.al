// src/context/AdvertiserContext.tsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import type {
  Ad,
  AdSubscription,
  AdAnalytics,
  AdvertiserProfile,
  PaymentHistory,
  AdPlan,
} from "../types";

interface AdvertiserContextType {
  profile: AdvertiserProfile | null;
  ads: Ad[];
  subscription: AdSubscription | null;
  analytics: AdAnalytics[];
  paymentHistory: PaymentHistory[];
  plans: AdPlan[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;

  createAd: (
    adData: Omit<Ad, "id" | "userId" | "createdAt" | "status">
  ) => Promise<void>;
  updateAd: (id: string, adData: Partial<Ad>) => Promise<void>;
  deleteAd: (id: string) => Promise<void>;
  createSubscription: (
    planId: string,
    duration: number,
    paymentData: {
      method: string;
      bankReference?: string;
      paymentProof?: string;
    }
  ) => Promise<void>;
}

const AdvertiserContext = createContext<AdvertiserContextType | undefined>(
  undefined
);
const API_BASE = "http://localhost:5000";

export const AdvertiserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();

  const [profile, setProfile] = useState<AdvertiserProfile | null>(null);
  const [ads, setAds] = useState<Ad[]>([]);
  const [subscription, setSubscription] = useState<AdSubscription | null>(null);
  const [analytics, setAnalytics] = useState<AdAnalytics[]>([]);
  const [paymentHistory, setPaymentHistory] = useState<PaymentHistory[]>([]);
  const [plans, setPlans] = useState<AdPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = async () => {
    // Nëse nuk është advertiser → pastro çdo gjë dhe dil
    if (!user || user.userType !== "advertiser") {
      setProfile(null);
      setAds([]);
      setSubscription(null);
      setAnalytics([]);
      setPaymentHistory([]);
      setPlans([]);
      setLoading(false);
      return;
    }

    const userIdStr = String(user.id);

    try {
      setLoading(true);
      setError(null);

      // 1. PASTRO TË GJITHA STATE PARA FETCH (shumë e rëndësishme!)
      setProfile(null);
      setAds([]);
      setSubscription(null);
      setAnalytics([]);
      setPaymentHistory([]);
      setPlans([]);

      // 2. FETCH ME FILTER TË SAKTË (përdor encodeURIComponent për siguri)
      const [
        profileRes,
        adsRes,
        subscriptionsRes,
        analyticsRes,
        paymentsRes,
        plansRes,
      ] = await Promise.all([
        fetch(`${API_BASE}/advertiserProfiles?userId=${userIdStr}`),
        fetch(`${API_BASE}/ads?userId=${userIdStr}`),
        fetch(`${API_BASE}/adSubscriptions?userId=${userIdStr}`),
        fetch(`${API_BASE}/adAnalytics`),
        fetch(`${API_BASE}/paymentHistory?userId=${userIdStr}`),
        fetch(`${API_BASE}/adPlans`),
      ]);

      const profileData = await profileRes.json();
      const adsData = await adsRes.json();
      const subscriptionsData = await subscriptionsRes.json();
      const analyticsData = await analyticsRes.json();
      const paymentsData = await paymentsRes.json();
      const plansData = await plansRes.json();

      // 3. FILTRIM DOPIO – edhe në backend, edhe në frontend (mbrojtje maksimale!)
      setProfile(
        (profileData[0]?.userId === userIdStr ? profileData[0] : null) || null
      );
      setAds(adsData.filter((ad: any) => String(ad.userId) === userIdStr));

      const mySubs = subscriptionsData.filter(
        (sub: any) => String(sub.userId) === userIdStr
      );
      const activeSub = mySubs.find(
        (sub: AdSubscription) => sub.status === "active"
      );
      setSubscription(activeSub || null);

      const myAdIds = adsData
        .filter((ad: any) => String(ad.userId) === userIdStr)
        .map((ad: Ad) => ad.id);
      setAnalytics(
        analyticsData.filter((a: AdAnalytics) => myAdIds.includes(a.adId))
      );

      // FILTRIM DOPIO PËR PAYMENT HISTORY (kjo e rregullon historikun!)
      const myPayments = paymentsData.filter(
        (p: any) => String(p.userId) === userIdStr
      );
      setPaymentHistory(myPayments);

      setPlans(plansData || []);
    } catch (err) {
      console.error("Error loading advertiser data:", err);
      setError("Gabim gjatë ngarkimit të të dhënave");
    } finally {
      setLoading(false);
    }
  };

  // Refetch kur ndryshon user-i (login/logout/switch)
  useEffect(() => {
    refetch();
  }, [user]);

  // ================== ACTIONS ==================

  const createAd = async (
    adData: Omit<Ad, "id" | "userId" | "createdAt" | "status">
  ) => {
    if (!user) throw new Error("Duhet të jesh i loguar");
    if (!subscription) throw new Error("Nuk ke subscription aktive");

    const currentPlan = plans.find((p) => p.id === subscription.planId);
    if (currentPlan && ads.length >= currentPlan.maxAds) {
      throw new Error(
        `Ke arritur limitin e ${currentPlan.maxAds} reklamave për planin ${currentPlan.name}`
      );
    }

    const newAd = {
      ...adData,
      userId: userIdStr,
      subscriptionId: subscription.id,
      status: "pending" as const,
      createdAt: new Date().toISOString().split("T")[0],
    };

    const res = await fetch(`${API_BASE}/ads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAd),
    });

    if (!res.ok) throw new Error("Dështoi krijimi i reklamës");

    const savedAd = await res.json();

    // Krijo analytics
    await fetch(`${API_BASE}/adAnalytics`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        adId: savedAd.id,
        impressions: 0,
        clicks: 0,
        ctr: 0,
        lastUpdated: new Date().toISOString(),
      }),
    });

    await refetch();
  };

  const updateAd = async (id: string, adData: Partial<Ad>) => {
    const res = await fetch(`${API_BASE}/ads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...adData, updatedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error("Dështoi përditësimi");
    await refetch();
  };

  const deleteAd = async (id: string) => {
    await fetch(`${API_BASE}/ads/${id}`, { method: "DELETE" });
    const analytic = analytics.find((a) => a.adId === id);
    if (analytic) {
      await fetch(`${API_BASE}/adAnalytics/${analytic.id}`, {
        method: "DELETE",
      });
    }
    await refetch();
  };

  const createSubscription = async (
    planId: string,
    duration: number,
    paymentData: {
      method: string;
      bankReference?: string;
      paymentProof?: string;
    }
  ) => {
    if (!user) throw new Error("User not found");

    const plan = plans.find((p) => p.id === planId);
    if (!plan) throw new Error("Plani nuk u gjet");

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + duration);

    const newSub = {
      userId: userIdStr,
      planId: planId as "basic" | "premium" | "enterprise",
      status: "pending" as const,
      startDate: startDate.toISOString().split("T")[0],
      endDate: endDate.toISOString().split("T")[0],
      autoRenew: false,
      paymentStatus: "pending" as const,
      paymentMethod: paymentData.method,
      bankReference: paymentData.bankReference,
      paymentProof: paymentData.paymentProof,
      amount: plan.price * duration,
      currency: plan.currency,
    };

    const subRes = await fetch(`${API_BASE}/adSubscriptions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSub),
    });

    if (!subRes.ok) throw new Error("Dështoi krijimi i subscription");

    const savedSub = await subRes.json();

    // Krijo payment history
    await fetch(`${API_BASE}/paymentHistory`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: userIdStr,
        subscriptionId: savedSub.id,
        amount: plan.price * duration,
        currency: plan.currency,
        method: paymentData.method,
        status: "pending",
        bankReference: paymentData.bankReference,
        paymentProof: paymentData.paymentProof,
        createdAt: new Date().toISOString(),
      }),
    });

    await refetch();
  };

  // Helper për userId si string
  const userIdStr = user ? String(user.id) : "";

  return (
    <AdvertiserContext.Provider
      value={{
        profile,
        ads,
        subscription,
        analytics,
        paymentHistory,
        plans,
        loading,
        error,
        refetch,
        createAd,
        updateAd,
        deleteAd,
        createSubscription,
      }}
    >
      {children}
    </AdvertiserContext.Provider>
  );
};

export const useAdvertiser = (): AdvertiserContextType => {
  const context = useContext(AdvertiserContext);
  if (!context) {
    throw new Error("useAdvertiser must be used within AdvertiserProvider");
  }
  return context;
};
