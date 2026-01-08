// src/components/admin/AdminDashboard.tsx
import React, { useState, useEffect } from "react";
import {
  BarChart3,
  Users,
  Briefcase,
  Settings,
  Megaphone,
  Mail,
  Crown,
  TrendingUp, // shtuar për planet e reklamave
} from "lucide-react";

import type { Statistics} from "../../types";

import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import OverviewTab from "./OverviewTab";
import { UsersTab } from "./UsersTab";
import JobsTab from "./JobsTab";
import { SettingsTab } from "./SettingsTab";
import AdsTab from "./AdsTab";
import { ContactMessagesTab } from "./ContactMessagesTab";
import ConfirmModal from "./ConfirmModal";
import VipPackagesManagement from "./VipPackagesManagement";

// Komponentët kryesorë për menaxhim
import AdPlansManagement from "./AdPlansManagement"; // Menaxhimi i planeve të reklamave (49€, 99€, 199€/muaj)

export type TabId =
  | "overview"
  | "users"
  | "jobs"
  | "vip-packages" // i ri: menaxhimi i çmimeve VIP
  | "ads" // moderimi i reklamave individuale
  | "ad-plans" // menaxhimi i çmimeve të planeve të reklamave
  | "contact"
  | "settings";

export interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}



const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [notifications, setNotifications] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<
    "approve" | "reject" | "delete" | "edit"
  >("approve");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const [stats, setStats] = useState<Statistics>({
    totalUsers: 0,
    activeUsers: 0,
    totalJobs: 0,
    pendingJobs: 0,
    sponsoredJobs: 0,
    pendingVipPayments: 0,
    totalApplications: 0,
    newApplications: 0,
    revenue: 0,
    totalAds: 0,
    activeAds: 0,
    pendingAds: 0,
  });

  // Lista e tab-eve në sidebar – më e qartë dhe profesionale
  const tabs: Tab[] = [
    {
      id: "overview",
      label: "Përmbledhje",
      icon: <BarChart3 className="h-5 w-5" />,
    },
    { id: "users", label: "Përdoruesit", icon: <Users className="h-5 w-5" /> },
    {
      id: "jobs",
      label: "Ofertat e Punës",
      icon: <Briefcase className="h-5 w-5" />,
    },
    {
      id: "vip-packages",
      label: "Pakot VIP",
      icon: <Crown className="h-5 w-5 text-yellow-400" />,
    },
    {
      id: "ads",
      label: "Reklamat",
      icon: <Megaphone className="h-5 w-5 text-pink-400" />,
    },
    {
      id: "ad-plans",
      label: "Planet e Reklamave",
      icon: <TrendingUp className="h-5 w-5 text-cyan-400" />,
    },
    {
      id: "contact",
      label: "Mesazhet",
      icon: <Mail className="h-5 w-5 text-cyan-400" />,
    },
    {
      id: "settings",
      label: "Cilësimet",
      icon: <Settings className="h-5 w-5" />,
    },
  ];

  const refreshAll = async () => {
    try {
      const [jobsRes, usersRes, appsRes, adsRes] = await Promise.all([
        fetch("http://localhost:5000/jobOffers"),
        fetch("http://localhost:5000/users"),
        fetch("http://localhost:5000/applications"),
        fetch("http://localhost:5000/ads"),
      ]);

      const jobs = await jobsRes.json();
      const users = await usersRes.json();
      const applications = await appsRes.json();
      const ads = await adsRes.json();

      const pendingJobs = jobs.filter(
        (j: any) => j.status === "pending"
      ).length;

      const sponsoredJobs = jobs.filter((j: any) => j.isSponsored === true);
      const activeSponsored = sponsoredJobs.filter(
        (j: any) => j.sponsoredPaid && j.status === "approved"
      ).length;
      const pendingVipPayments = sponsoredJobs.filter(
        (j: any) => j.isSponsored && !j.sponsoredPaid
      ).length;

      const pendingAds = ads.filter((a: any) => a.status === "pending").length;

      setStats({
        totalUsers: users.length || 0,
        activeUsers: users.filter((u: any) => !u.blocked).length || 0,
        totalJobs: jobs.length || 0,
        pendingJobs,
        sponsoredJobs: activeSponsored,
        pendingVipPayments,
        totalApplications: applications.length || 0,
        newApplications:
          applications.filter((a: any) => a.status === "new").length || 0,
        revenue: activeSponsored * 29, // mund ta përmirësosh më vonë
        totalAds: ads.length || 0,
        activeAds: ads.filter((a: any) => a.status === "active").length || 0,
        pendingAds,
      });

      const notifs: string[] = [];
      if (pendingJobs > 0)
        notifs.push(`${pendingJobs} oferta në pritje për aprovim`);
      if (pendingVipPayments > 0)
        notifs.push(`${pendingVipPayments} pagesa VIP në pritje`);
      if (pendingAds > 0)
        notifs.push(`${pendingAds} reklama në pritje për aprovim`);
      setNotifications(notifs);
    } catch (error) {
      console.error("Error refreshing dashboard data:", error);
    }
  };

  useEffect(() => {
    refreshAll();
    const interval = setInterval(refreshAll, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleModalOpen = (
    type: "approve" | "reject" | "delete" | "edit",
    id: string
  ) => {
    setModalType(type);
    setSelectedItemId(id);
    setShowModal(true);
  };

  const handleModalConfirm = async () => {
    if (!selectedItemId) return;

    try {
      if (modalType === "delete") {
        let endpoint = "jobOffers";
        if (activeTab === "users") endpoint = "users";
        if (activeTab === "ads") endpoint = "ads";

        await fetch(`http://localhost:5000/${endpoint}/${selectedItemId}`, {
          method: "DELETE",
        });
      }

      if (modalType === "approve" || modalType === "reject") {
        let endpoint = "jobOffers";
        let body: any = {
          status: modalType === "approve" ? "approved" : "rejected",
        };

        if (activeTab === "ads") {
          endpoint = "ads";
          body = { status: modalType === "approve" ? "active" : "rejected" };
        }

        // Logjikë speciale për pagesat VIP (vetëm kur ishin në tab-in e vjetër "sponsored")
        // Tani që e kemi ndarë, kjo nuk përdoret më direkt këtu, por e lë për siguri
        if (activeTab === "vip-packages" && modalType === "approve") {
          // Nëse do moderim pagesash VIP këtu në të ardhmen
        }

        await fetch(`http://localhost:5000/${endpoint}/${selectedItemId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }

      await refreshAll();
      setShowModal(false);
      setSelectedItemId(null);
      setModalType("approve");
    } catch (error) {
      console.error("Gabim gjatë veprimit:", error);
      alert("Ndodhi një gabim. Provo përsëri.");
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab stats={stats} />;

      case "users":
        return <UsersTab onModalOpen={handleModalOpen} />;

      case "jobs":
        return <JobsTab onModalOpen={handleModalOpen} onRefresh={refreshAll} />;

      case "vip-packages":
        return <VipPackagesManagement onRefresh={refreshAll} />;

      case "ads":
        return <AdsTab onModalOpen={handleModalOpen} onRefresh={refreshAll} />;
      // Moderimi i reklamave të krijuara nga advertiser

      case "ad-plans":
        return <AdPlansManagement onRefresh={refreshAll} />;
      // Menaxhimi i planeve të reklamave (çmimet, veçoritë, ngjyrat)

      case "contact":
        return <ContactMessagesTab />;

      case "settings":
        return <SettingsTab />;

      default:
        return <OverviewTab stats={stats} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/50 to-violet-900 text-white">
      <Sidebar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 flex flex-col">
        <TopBar
          activeTabLabel={
            tabs.find((t) => t.id === activeTab)?.label || "Admin"
          }
          notifications={notifications}
        />

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </main>
      </div>

      {showModal && (
        <ConfirmModal
          type={modalType}
          title={
            modalType === "delete"
              ? "Konfirmo Fshirjen"
              : modalType === "approve"
              ? "Aprovo?"
              : "Refuzo?"
          }
          message=""
          onConfirm={handleModalConfirm}
          onCancel={() => {
            setShowModal(false);
            setSelectedItemId(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
